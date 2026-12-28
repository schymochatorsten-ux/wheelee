import { deflateRawSync } from "node:zlib";

/**
 * Ein ZIP-Archiv schreiben, ohne Abhängigkeit (ToDo 22.3).
 *
 * Gebraucht für die Pakete und für XLSX, das nichts anderes ist als ein ZIP mit
 * ein paar XML-Dateien. Eine Bibliothek dafür wäre die einzige neue
 * Abhängigkeit des ganzen Exports gewesen – und jede neue Abhängigkeit ist in
 * diesem Projekt eine, deren Installationsskripte geprüft werden müssen
 * (`esbuild`, `unrs-resolver`). Das Format ist klein genug, es selbst zu
 * schreiben: lokale Köpfe, Daten, Verzeichnis, Ende.
 *
 * Nicht unterstützt, weil nicht gebraucht: ZIP64 (Archive über 4 GiB oder mit
 * über 65.535 Einträgen), Verschlüsselung, Mehrteiligkeit.
 */

export interface ZipEntry {
  /** Pfad im Archiv, mit `/`, ohne führenden Schrägstrich. */
  name: string;
  data: Buffer;
}

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();

/** CRC-32 wie im ZIP-Format (gleiche Prüfsumme wie `zlib.crc32`). */
export function crc32(data: Uint8Array): number {
  let crc = 0xffffffff;
  for (const byte of data) crc = CRC_TABLE[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

/** Datum und Uhrzeit im DOS-Format, das ZIP verlangt (Auflösung zwei Sekunden, ab 1980). */
function dosDateTime(date: Date): { time: number; date: number } {
  const year = Math.max(1980, date.getUTCFullYear());
  return {
    time: (date.getUTCHours() << 11) | (date.getUTCMinutes() << 5) | (date.getUTCSeconds() >> 1),
    date: ((year - 1980) << 9) | ((date.getUTCMonth() + 1) << 5) | date.getUTCDate(),
  };
}

export function zip(entries: readonly ZipEntry[], when: Date = new Date()): Buffer {
  if (entries.length > 0xffff) throw new Error("Zu viele Einträge für ein ZIP ohne ZIP64.");
  const stamp = dosDateTime(when);
  const parts: Buffer[] = [];
  const directory: Buffer[] = [];
  let offset = 0;

  for (const entry of entries) {
    const name = Buffer.from(entry.name, "utf8");
    const packed = deflateRawSync(entry.data, { level: 6 });
    const crc = crc32(entry.data);

    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4); // Version, die zum Lesen genügt
    local.writeUInt16LE(0x0800, 6); // Bit 11: Dateinamen sind UTF-8
    local.writeUInt16LE(8, 8); // Verfahren: Deflate
    local.writeUInt16LE(stamp.time, 10);
    local.writeUInt16LE(stamp.date, 12);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(packed.length, 18);
    local.writeUInt32LE(entry.data.length, 22);
    local.writeUInt16LE(name.length, 26);
    local.writeUInt16LE(0, 28);
    parts.push(local, name, packed);

    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(20, 4); // Version, mit der erstellt wurde
    central.writeUInt16LE(20, 6);
    central.writeUInt16LE(0x0800, 8);
    central.writeUInt16LE(8, 10);
    central.writeUInt16LE(stamp.time, 12);
    central.writeUInt16LE(stamp.date, 14);
    central.writeUInt32LE(crc, 16);
    central.writeUInt32LE(packed.length, 20);
    central.writeUInt32LE(entry.data.length, 24);
    central.writeUInt16LE(name.length, 28);
    central.writeUInt32LE(offset, 42);
    directory.push(central, name);

    offset += local.length + name.length + packed.length;
  }

  const directorySize = directory.reduce((sum, part) => sum + part.length, 0);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(entries.length, 8);
  end.writeUInt16LE(entries.length, 10);
  end.writeUInt32LE(directorySize, 12);
  end.writeUInt32LE(offset, 16);

  return Buffer.concat([...parts, ...directory, end]);
}

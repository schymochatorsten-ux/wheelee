import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { DatabaseSync } from "node:sqlite";
import type { ExportMeta } from "./build";
import { COLUMNS, type ExportRecord } from "./fields";
import { noticeLines } from "./notices";

/**
 * **GeoPackage** (OGC 12-128r19, Version 1.3) für QGIS, ArcGIS und alles, was
 * `ogr2ogr` kann (ToDo 22.3).
 *
 * Ein GeoPackage ist eine SQLite-Datei mit festgelegten Tabellen. `node:sqlite`
 * kann sie schreiben, also braucht es keine Bibliothek. Geschrieben wird in eine
 * Datei im Temp-Ordner (`node:sqlite` kann keinen Speicherabzug liefern), gelesen
 * und sofort gelöscht.
 *
 * Enthalten: die Ebene `standorte` (Punkte, WGS 84) und die Tabelle `hinweise` mit
 * Lizenz und Haftungshinweis. Ohne räumlichen Index (R-Tree): Für knapp 40.000
 * Punkte braucht ihn niemand, und er wäre ein weiterer Teil, der stimmen muss.
 */

const APPLICATION_ID = 0x47504b47; // „GPKG“
const USER_VERSION = 10300; // 1.3.0
const SRS_ID = 4326;
const LAYER = "standorte";

/** Die Geometrie eines Punkts im GeoPackage-Format: Kopf („GP“, Version, Flags, SRS) und WKB. */
export function pointBlob(lng: number, lat: number): Buffer {
  const blob = Buffer.alloc(8 + 21);
  blob.write("GP", 0, "ascii");
  blob.writeUInt8(0, 2); // Version 1 (Wert 0)
  blob.writeUInt8(0b0000_0001, 3); // kleine Byte-Reihenfolge, keine Hüllkurve, nicht leer
  blob.writeInt32LE(SRS_ID, 4);
  blob.writeUInt8(1, 8); // WKB: kleine Byte-Reihenfolge
  blob.writeUInt32LE(1, 9); // WKB: Point
  blob.writeDoubleLE(lng, 13);
  blob.writeDoubleLE(lat, 21);
  return blob;
}

const SQL_TYPE = { text: "TEXT", integer: "INTEGER", coordinate: "REAL", boolean: "BOOLEAN" };

export function toGeoPackage(records: readonly ExportRecord[], meta: ExportMeta): Buffer {
  const file = path.join(os.tmpdir(), `wheelee-${randomUUID()}.gpkg`);
  const database = new DatabaseSync(file);
  try {
    database.exec("PRAGMA journal_mode = OFF");
    database.exec("PRAGMA synchronous = OFF");
    database.exec(`PRAGMA application_id = ${APPLICATION_ID}`);
    database.exec(`PRAGMA user_version = ${USER_VERSION}`);

    const attributes = COLUMNS.filter((column) => column.key !== "lat" && column.key !== "lng");
    const west = Math.min(...records.map((record) => record.lng));
    const east = Math.max(...records.map((record) => record.lng));
    const south = Math.min(...records.map((record) => record.lat));
    const north = Math.max(...records.map((record) => record.lat));
    const stamp = new Date().toISOString();

    database.exec(`
      CREATE TABLE gpkg_spatial_ref_sys (
        srs_name TEXT NOT NULL, srs_id INTEGER PRIMARY KEY, organization TEXT NOT NULL,
        organization_coordsys_id INTEGER NOT NULL, definition TEXT NOT NULL, description TEXT);
      CREATE TABLE gpkg_contents (
        table_name TEXT NOT NULL PRIMARY KEY, data_type TEXT NOT NULL, identifier TEXT UNIQUE,
        description TEXT DEFAULT '', last_change DATETIME NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
        min_x DOUBLE, min_y DOUBLE, max_x DOUBLE, max_y DOUBLE, srs_id INTEGER,
        CONSTRAINT fk_gc_r_srs_id FOREIGN KEY (srs_id) REFERENCES gpkg_spatial_ref_sys(srs_id));
      CREATE TABLE gpkg_geometry_columns (
        table_name TEXT NOT NULL, column_name TEXT NOT NULL, geometry_type_name TEXT NOT NULL,
        srs_id INTEGER NOT NULL, z TINYINT NOT NULL, m TINYINT NOT NULL,
        CONSTRAINT pk_geom_cols PRIMARY KEY (table_name, column_name));
    `);

    const insertSrs = database.prepare(
      "INSERT INTO gpkg_spatial_ref_sys VALUES (?, ?, ?, ?, ?, ?)",
    );
    insertSrs.run(
      "Undefined Cartesian SRS",
      -1,
      "NONE",
      -1,
      "undefined",
      "undefined Cartesian coordinate reference system",
    );
    insertSrs.run(
      "Undefined geographic SRS",
      0,
      "NONE",
      0,
      "undefined",
      "undefined geographic coordinate reference system",
    );
    insertSrs.run(
      "WGS 84 geodetic",
      SRS_ID,
      "EPSG",
      SRS_ID,
      'GEOGCS["WGS 84",DATUM["WGS_1984",SPHEROID["WGS 84",6378137,298.257223563,AUTHORITY["EPSG","7030"]],AUTHORITY["EPSG","6326"]],PRIMEM["Greenwich",0,AUTHORITY["EPSG","8901"]],UNIT["degree",0.0174532925199433,AUTHORITY["EPSG","9122"]],AUTHORITY["EPSG","4326"]]',
      "longitude/latitude coordinates in decimal degrees on the WGS 84 spheroid",
    );

    const description = `Behindertenparkplätze ${meta.title}, Stand ${meta.lastChanged}. Lizenz, Quellen und Haftungshinweis: Tabelle „hinweise“.`;
    database
      .prepare(
        "INSERT INTO gpkg_contents (table_name, data_type, identifier, description, last_change, min_x, min_y, max_x, max_y, srs_id) VALUES (?, 'features', ?, ?, ?, ?, ?, ?, ?, ?)",
      )
      .run(LAYER, LAYER, description, stamp, west, south, east, north, SRS_ID);
    database
      .prepare(
        "INSERT INTO gpkg_contents (table_name, data_type, identifier, description, last_change, srs_id) VALUES ('hinweise', 'attributes', 'hinweise', 'Lizenz und Haftungshinweis', ?, 0)",
      )
      .run(stamp);
    database
      .prepare("INSERT INTO gpkg_geometry_columns VALUES (?, 'geom', 'POINT', ?, 0, 0)")
      .run(LAYER, SRS_ID);

    const columns = attributes
      .map((column) => `"${column.key}" ${SQL_TYPE[column.kind]}`)
      .join(", ");
    database.exec(
      `CREATE TABLE ${LAYER} (fid INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL, geom POINT, ${columns})`,
    );
    database.exec(
      "CREATE TABLE hinweise (id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL, text TEXT)",
    );

    const insert = database.prepare(
      `INSERT INTO ${LAYER} (geom, ${attributes.map((column) => `"${column.key}"`).join(", ")}) VALUES (?, ${attributes.map(() => "?").join(", ")})`,
    );
    database.exec("BEGIN");
    for (const record of records) {
      insert.run(
        pointBlob(record.lng, record.lat),
        ...attributes.map((column) => {
          const value = record[column.key];
          if (value === null || value === undefined) return null;
          return typeof value === "boolean" ? (value ? 1 : 0) : value;
        }),
      );
    }
    const note = database.prepare("INSERT INTO hinweise (text) VALUES (?)");
    for (const line of noticeLines(meta)) if (line) note.run(line);
    database.exec("COMMIT");
  } finally {
    database.close();
  }

  try {
    return fs.readFileSync(file);
  } finally {
    fs.rmSync(file, { force: true });
  }
}

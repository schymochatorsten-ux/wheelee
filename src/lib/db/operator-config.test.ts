import { afterEach, beforeEach, describe, expect, it } from "vitest";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { closeDb } from "./sqlite";
import { readOperatorConfig, saveOperatorConfig } from "./operator-config";
import { operator } from "../legal/operator";

/** Name und Anschrift aus der Verwaltung (ToDo 10.2a), gegen eine echte Datei. */

let folder: string;

beforeEach(() => {
  folder = fs.mkdtempSync(path.join(os.tmpdir(), "wheelee-operator-"));
  process.env.WHEELEE_DB_PATH = path.join(folder, "test.sqlite");
  closeDb();
});

afterEach(() => {
  closeDb();
  delete process.env.WHEELEE_DB_PATH;
  delete process.env.WHEELEE_OPERATOR_NAME;
  fs.rmSync(folder, { recursive: true, force: true });
});

describe("operator_config", () => {
  it("gewinnt gegen die Umgebung und lässt sich wieder verwerfen", () => {
    process.env.WHEELEE_OPERATOR_NAME = "Aus der Umgebung";
    saveOperatorConfig({ name: "E. Beispiel", address: "Beispielweg 1\n12345 Ort" }, null);
    expect(operator()?.name).toBe("E. Beispiel");
    expect(operator()?.address).toEqual(["Beispielweg 1", "12345 Ort"]);

    saveOperatorConfig({ name: "", address: "" }, null);
    expect(readOperatorConfig()).toBeNull();
    expect(operator()?.name).toBe("Aus der Umgebung");
  });
});

import { describe, expect, it } from "vitest";
import { CONTOH_PAHLAWAN_BUMI } from "./pahlawan-bumi";

describe("Pahlawan Bumi roster", () => {
  it("provides twelve distinct portrait identities", () => {
    expect(CONTOH_PAHLAWAN_BUMI).toHaveLength(12);
    expect(new Set(CONTOH_PAHLAWAN_BUMI.map((orang) => orang.foto)).size).toBe(12);
  });
});
import { describe, expect, it } from "vitest";
import { normalisasiWa, ggsWaSchema } from "./ggs-wa";

describe("nomor WhatsApp kasir", () => {
  it("menyamakan format lokal dan internasional", () => {
    expect(normalisasiWa("0812-3456-7890")).toBe("6281234567890");
    expect(normalisasiWa("+62 812 3456 7890")).toBe("6281234567890");
  });
  it("nomor kosong opsional dan nomor tidak valid ditolak", () => {
    expect(ggsWaSchema.parse("")).toBe("");
    expect(ggsWaSchema.safeParse("123").success).toBe(false);
    expect(ggsWaSchema.safeParse("abc081234567890").success).toBe(false);
  });
});
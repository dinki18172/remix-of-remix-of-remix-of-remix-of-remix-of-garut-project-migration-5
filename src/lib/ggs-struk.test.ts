import { describe, expect, it } from "vitest";
import { buatStruk, poinStruk } from "./ggs-struk";

describe("struk GGS", () => {
  it("1 rupiah 1 poin", () => { expect(poinStruk(55_000)).toBe(55_000); });
  it("tidak memuat bagi hasil", () => {
    const s = buatStruk({ id: "abcdef123456", createdAt: "2026-12-04T10:00:00Z", studio: "pria", customer: "Budi", staffId: "x",
      items: [{ name: "Potong", price: 35000, qty: 2 }], total: 70000, paid: 100000, payment: "tunai", note: "",
      share: { type: "persen", value: 40, amount: 28000 } }, "Andi");
    expect(s.kembali).toBe(30000);
    expect(s.poin).toBe(70000);
    expect(JSON.stringify(s)).not.toContain("28000");
  });
});

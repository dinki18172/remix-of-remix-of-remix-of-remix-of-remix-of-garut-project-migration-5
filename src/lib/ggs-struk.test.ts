import { describe, expect, it } from "vitest";
import { buatStruk, poinStruk, poinPelanggan } from "./ggs-struk";

describe("struk GGS", () => {
  it("transaksi Rp1 juta mendapat 1000 poin", () => { expect(poinStruk(1_000_000)).toBe(1_000); });
  it("Rp1000 mendapat 1 poin", () => { expect(poinStruk(1_000)).toBe(1); });
  it("sisa transaksi tetap dihitung sebagai pecahan poin", () => { expect(poinStruk(55_999)).toBe(55.999); });
  it("transaksi kecil di bawah Rp1000 tetap mendapat poin", () => { expect(poinStruk(500)).toBe(0.5); });
  it("transaksi Rp35000 mendapat 35 poin tanpa minimum Rp1 juta", () => { expect(poinStruk(35_000)).toBe(35); });
  it("tanpa WA mendapat 0 poin termasuk transaksi besar", () => { expect(poinPelanggan(1_000_000)).toBe(0); });
  it("dengan WA transaksi Rp500 mendapat 0,5 poin", () => { expect(poinPelanggan(500, "081234567890")).toBe(0.5); });
  it("nomor WA tidak valid tidak mendapat poin", () => { expect(poinPelanggan(1_000_000, "abc")).toBe(0); });
  it("tidak memuat bagi hasil", () => {
    const s = buatStruk({ id: "abcdef123456", createdAt: "2026-12-04T10:00:00Z", studio: "pria", customer: "Budi", customerWa: "081234567890", staffId: "x",
      items: [{ name: "Potong", price: 35000, qty: 2 }], total: 70000, paid: 100000, payment: "tunai", note: "",
      share: { type: "persen", value: 40, amount: 28000 } }, "Andi");
    expect(s.kembali).toBe(30000);
    expect(s.poin).toBe(70);
    expect(JSON.stringify(s)).not.toContain("28000");
  });
  it("struk transaksi tanpa nomor WA menampilkan 0 poin", () => {
    const s = buatStruk({ id: "abcdef123456", createdAt: "2026-12-04T10:00:00Z", studio: "pria", customer: "Budi", staffId: "",
      items: [{ name: "Potong", price: 50000, qty: 1 }], total: 50000, paid: 50000, payment: "tunai", note: "" }, "");
    expect(s.poin).toBe(0);
  });
});

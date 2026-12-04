import { describe, expect, it } from "vitest";
import { peringkatPoin } from "./ggs-poin";
import type { GgsSale } from "./ggs-kasir";

const sale = (customer: string, total: number, studio: GgsSale["studio"] = "pria", customerWa = "081234567890"): GgsSale => ({
  id: `${customer}-${total}`, customer, customerWa, total, studio, createdAt: "2026-12-04T10:00:00Z", staffId: "",
  items: [{ name: "Layanan", price: total, qty: 1 }], paid: total, payment: "tunai", note: "",
});

describe("peringkat poin pelanggan GGS", () => {
  it("Rp1 juta mendapat 1000 poin", () => {
    expect(peringkatPoin([sale("Dinki", 1_000_000)]).daftar[0]?.poin).toBe(1000);
  });
  it("transaksi kecil tetap dihitung dan dijumlahkan tanpa pembulatan", () => {
    const r = peringkatPoin([sale("Dinki", 500), sale(" dinki ", 250, "wanita")]);
    expect(r.daftar).toHaveLength(1);
    expect(r.daftar[0]?.poin).toBe(0.75);
    expect(r.daftar[0]?.sales).toHaveLength(2);
  });
  it("peringkat berdasarkan total poin tertinggi dengan peringkat sama untuk poin seri", () => {
    const r = peringkatPoin([sale("A", 500, "pria", "081234567891"), sale("B", 1000, "pria", "081234567892"), sale("C", 1000, "pria", "081234567893")]);
    expect(r.daftar.map((p) => [p.nama, p.rank])).toEqual([["B", 1], ["C", 1], ["A", 3]]);
  });
  it("transaksi tanpa nomor WA tidak mendapat poin atau masuk peringkat", () => {
    const r = peringkatPoin([sale("Dinki", 1000, "pria", ""), sale("Dinki", 500)]);
    expect(r.tanpaWa).toBe(1);
    expect(r.daftar).toHaveLength(1);
    expect(r.totalPoin).toBe(0.5);
  });
  it("nomor 08 dan +62 yang sama digabung meski nama berbeda", () => {
    const r = peringkatPoin([sale("Dinki", 500), sale("D", 500, "wanita", "+62 812-3456-7890")]);
    expect(r.daftar).toHaveLength(1);
    expect(r.daftar[0]?.poin).toBe(1);
  });
  it("nama sama dengan nomor WA berbeda tidak digabung", () => {
    expect(peringkatPoin([sale("Dinki", 500), sale("Dinki", 500, "pria", "081234567891")]).daftar).toHaveLength(2);
  });
  it("bagi hasil karyawan tidak mengurangi poin pelanggan", () => {
    const s = { ...sale("Dinki", 50_000), share: { type: "persen" as const, value: 40, amount: 20_000 } };
    expect(peringkatPoin([s]).daftar[0]?.poin).toBe(50);
  });
});
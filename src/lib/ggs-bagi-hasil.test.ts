import { describe, expect, it } from "vitest";
import { bagiHasil, ggsSaleSchema, hitungUlangBagiHasil, rekapBagiHasil, totalPenjualan, type GgsSale } from "./ggs-kasir";

const sale = (over: Partial<GgsSale>): GgsSale => ({
  id: "1", createdAt: "2026-12-05T03:00:00Z", studio: "pria", customer: "", staffId: "barber-1",
  items: [{ name: "Haircut", price: 50000, qty: 1 }], total: 50000, paid: 50000, payment: "qris", note: "", ...over,
});
const input = { studio: "pria", customer: "", staffId: "barber-1", items: [{ name: "Haircut", price: 50000, qty: 2 }], payment: "qris", paid: 0, note: "" };

describe("GGS bagi hasil karyawan", () => {
  it("works out the employee's part from a percentage or a rupiah amount", () => {
    expect(bagiHasil(100000, { type: "persen", value: 40 })).toBe(40000);
    expect(bagiHasil(100000, { type: "rupiah", value: 25000 })).toBe(25000);
    expect(bagiHasil(100000)).toBe(0);
  });

  it("never adds the share to the customer's bill", () => {
    const parsed = ggsSaleSchema.parse({ ...input, share: { type: "persen", value: 40 } });
    expect(totalPenjualan(parsed.items)).toBe(100000);
  });

  it("needs an employee, and refuses more than 100% or more than the bill", () => {
    expect(ggsSaleSchema.safeParse({ ...input, staffId: "", share: { type: "persen", value: 40 } }).success).toBe(false);
    expect(ggsSaleSchema.safeParse({ ...input, share: { type: "persen", value: 101 } }).success).toBe(false);
    expect(ggsSaleSchema.safeParse({ ...input, share: { type: "rupiah", value: 100001 } }).success).toBe(false);
    expect(ggsSaleSchema.safeParse({ ...input, share: { type: "rupiah", value: 100000 } }).success).toBe(true);
  });

  it("adds up each employee's share and what stays with the studio", () => {
    const r = rekapBagiHasil([
      sale({ id: "1", share: { type: "persen", value: 40, amount: 20000 } }),
      sale({ id: "2", share: { type: "rupiah", value: 10000, amount: 10000 } }),
      sale({ id: "3", staffId: "barber-2" }),
      sale({ id: "4", staffId: "" }),
    ]);
    expect(r.staf.map((s) => [s.staffId, s.jumlah, s.omzet, s.bagian])).toEqual([["barber-1", 2, 100000, 30000], ["barber-2", 1, 50000, 0]]);
    expect({ omzet: r.omzet, bagian: r.bagian, studio: r.studio }).toEqual({ omzet: 200000, bagian: 30000, studio: 170000 });
  });

  it("recomputes the share of a saved sale from its saved bill when the admin changes it", () => {
    expect(hitungUlangBagiHasil(100000, "barber-1", { type: "persen", value: 30 })).toEqual({ ok: true, kolom: { share_type: "persen", share_value: 30, share_amount: 30000 } });
    expect(hitungUlangBagiHasil(100000, "barber-1", { type: "rupiah", value: 15000 })).toEqual({ ok: true, kolom: { share_type: "rupiah", share_value: 15000, share_amount: 15000 } });
    expect(hitungUlangBagiHasil(100000, "barber-1", { type: "persen", value: 0 })).toEqual({ ok: true, kolom: { share_type: "", share_value: 0, share_amount: 0 } });
    expect(hitungUlangBagiHasil(100000, "barber-1", { type: "rupiah", value: 100001 }).ok).toBe(false);
    expect(hitungUlangBagiHasil(100000, "barber-1", { type: "persen", value: 101 }).ok).toBe(false);
    expect(hitungUlangBagiHasil(100000, "", { type: "persen", value: 30 }).ok).toBe(false);
  });
});

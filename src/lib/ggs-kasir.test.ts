import { describe, expect, it } from "vitest";
import { dashboardPenjualan, diskonUntukPenjualan, ggsSaleSchema, kembalian, periodeDashboard, rentangHariJakarta, ringkasanPenjualan, totalPenjualan, type GgsSale } from "./ggs-kasir";
import { gabungWaktuJakarta, ggsSaleEditSchema, transaksiKeCsv, waktuTransaksiJakarta } from "./ggs-transaksi";

const sale = { studio: "pria" as const, customer: "", staffId: "barber-1", note: "", items: [{ name: "Potong", price: 25000, qty: 2 }, { name: "Cuci", price: 10000, qty: 1 }] };

describe("GGS cashier", () => {
  it("adds up price times quantity", () => {
    expect(totalPenjualan(sale.items)).toBe(60000);
  });
  it("gives change only when more than the total was paid", () => {
    expect(kembalian(60000, 100000)).toBe(40000);
    expect(kembalian(60000, 60000)).toBe(0);
    expect(kembalian(60000, 50000)).toBe(0);
  });
  it("refuses cash below the total but accepts QRIS and transfer for the exact bill", () => {
    expect(ggsSaleSchema.safeParse({ ...sale, payment: "tunai", paid: 50000 }).success).toBe(false);
    expect(ggsSaleSchema.safeParse({ ...sale, payment: "tunai", paid: 60000 }).success).toBe(true);
    expect(ggsSaleSchema.safeParse({ ...sale, payment: "qris", paid: 0 }).success).toBe(true);
    expect(ggsSaleSchema.safeParse({ ...sale, payment: "tunai", paid: 60000, items: [] }).success).toBe(false);
  });
  it("sums the day per payment method", () => {
    expect(ringkasanPenjualan([{ total: 60000, payment: "tunai" }, { total: 85000, payment: "qris" }, { total: 15000, payment: "tunai" }]))
      .toEqual({ jumlah: 3, total: 160000, perBayar: { tunai: 75000, qris: 85000, transfer: 0 } });
  });
  it("covers the whole Garut day", () => {
    expect(rentangHariJakarta("2026-12-05")).toEqual({ from: "2026-12-04T17:00:00.000Z", to: "2026-12-05T17:00:00.000Z" });
  });
});

describe("GGS cashier discounts", () => {
  const promo = {
    id: "desember-creambath-reflexy", audience: "wanita" as const, title: "Creambath + Pijat Reflexy Kaki",
    label: "MALAM MINGGU", normalPrice: 175000, promoPrice: 150000, terms: "Setiap Sabtu malam",
    start: "2026-12-04", end: "2026-12-31", weekdays: [6],
  };
  const item = { name: promo.title, price: 150000, qty: 1 };
  it("applies the Rp150.000 Saturday-night package to a matching Beauty sale", () => {
    expect(diskonUntukPenjualan([promo], promo.id, "wanita", [item], "2026-12-05")?.promoPrice).toBe(150000);
  });
  it("refuses the wrong studio, a non-Saturday, or the normal price", () => {
    expect(diskonUntukPenjualan([promo], promo.id, "pria", [item], "2026-12-05")).toBeUndefined();
    expect(diskonUntukPenjualan([promo], promo.id, "wanita", [item], "2026-12-04")).toBeUndefined();
    expect(diskonUntukPenjualan([promo], promo.id, "wanita", [{ ...item, price: 175000 }], "2026-12-05")).toBeUndefined();
  });
  it("allows a higher actual price only for a from-price discount", () => {
    const mulai = { ...promo, id: "desember-creambath", title: "Creambath", promoPrice: 80000, priceFrom: true, weekdays: [] };
    expect(diskonUntukPenjualan([mulai], mulai.id, "wanita", [{ name: "Creambath", price: 100000, qty: 1 }], "2026-12-05")?.id).toBe(mulai.id);
    expect(diskonUntukPenjualan([mulai], mulai.id, "wanita", [{ name: "Creambath", price: 70000, qty: 1 }], "2026-12-05")).toBeUndefined();
  });
});

describe("GGS transaction register", () => {
  const edited: GgsSale = {
    id: "9d08e1ce-f42d-4f6f-a4a9-c8e9398c07a3", createdAt: "2026-12-04T17:30:00.000Z", studio: "wanita",
    customer: "Sinta", staffId: "beauty-1", items: [{ name: "Creambath", price: 80000, qty: 1 }],
    total: 80000, paid: 100000, payment: "tunai", note: "Datang kembali Sabtu", discountId: "desember-creambath",
  };
  it("validates a complete edit, including its timestamp and the existing cash rule", () => {
    const input = { id: edited.id, createdAt: edited.createdAt, sale: { ...edited, note: edited.note } };
    expect(ggsSaleEditSchema.safeParse(input).success).toBe(true);
    expect(ggsSaleEditSchema.safeParse({ ...input, sale: { studio: edited.studio, customer: edited.customer, staffId: edited.staffId, items: edited.items, total: edited.total, paid: 50000, payment: edited.payment, note: edited.note, discountId: edited.discountId } }).success).toBe(false);
    expect(ggsSaleEditSchema.safeParse({ ...input, createdAt: "bukan tanggal" }).success).toBe(false);
  });
  it("keeps Jakarta dates editable and exports all details as spreadsheet-safe CSV", () => {
    expect(waktuTransaksiJakarta(edited.createdAt)).toEqual({ date: "2026-12-05", time: "00:30" });
    expect(gabungWaktuJakarta("2026-12-05", "00:30")).toBe(edited.createdAt);
    const csv = transaksiKeCsv([{ ...edited, customer: "=RUMUS", note: 'Catatan "khusus"' }], () => "Ayu");
    expect(csv).toContain('"2026-12-05";"00:30";"Cewek / GGS Beauty"');
    expect(csv).toContain('"\'=RUMUS";"Ayu";"Creambath";1;80000;"TUNAI";100000;20000');
    expect(csv).toContain('"Catatan ""khusus"""');
  });
});

describe("GGS transaction dashboard", () => {
  const jual = (createdAt: string, studio: GgsSale["studio"], payment: GgsSale["payment"], items: GgsSale["items"], staffId = ""): GgsSale => ({
    id: createdAt, createdAt, studio, customer: "", staffId, items, total: totalPenjualan(items), paid: totalPenjualan(items), payment, note: "",
  });
  const sales = [
    jual("2026-12-04T03:00:00Z", "pria", "tunai", [{ name: "Potong", price: 25000, qty: 2 }], "barber-1"), // 10.00 on 4 Dec in Garut
    jual("2026-12-04T18:30:00Z", "wanita", "qris", [{ name: "Creambath", price: 80000, qty: 1 }, { name: "potong", price: 30000, qty: 1 }]), // 01.30 on 5 Dec in Garut
  ];
  it("adds up takings, average, studios, payment methods and best sellers", () => {
    const d = dashboardPenjualan(sales, "2026-12-04", "2026-12-05");
    expect(d).toMatchObject({ jumlah: 2, total: 160000, rata: 80000, terjual: 4, perBayar: { tunai: 50000, qris: 110000, transfer: 0 } });
    expect(d.perStudio).toEqual({ pria: { jumlah: 1, total: 50000 }, wanita: { jumlah: 1, total: 110000 } });
    expect(d.layanan).toEqual([{ name: "Potong", qty: 3, total: 80000 }, { name: "Creambath", qty: 1, total: 80000 }]);
    expect(d.staf).toEqual([{ staffId: "barber-1", jumlah: 1, total: 50000 }]);
  });
  it("puts each transaction on its Garut day, and on its hour when the period is one day", () => {
    expect(dashboardPenjualan(sales, "2026-12-04", "2026-12-05").grafik).toEqual([
      { key: "2026-12-04", pria: 50000, wanita: 0, jumlah: 1 }, { key: "2026-12-05", pria: 0, wanita: 110000, jumlah: 1 },
    ]);
    const hari = dashboardPenjualan([sales[0]!], "2026-12-04", "2026-12-04").grafik;
    expect(hari.map((g) => g.key)).toEqual(["08", "09", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21"]);
    expect(hari.find((g) => g.key === "10")).toEqual({ key: "10", pria: 50000, wanita: 0, jumlah: 1 });
  });
  it("counts periods back from today, both ends included", () => {
    expect(periodeDashboard("hari", "2026-12-05")).toEqual({ from: "2026-12-05", to: "2026-12-05" });
    expect(periodeDashboard("7", "2026-12-05")).toEqual({ from: "2026-11-29", to: "2026-12-05" });
    expect(periodeDashboard("30", "2026-12-05")).toEqual({ from: "2026-11-06", to: "2026-12-05" });
    expect(periodeDashboard("bulan", "2026-12-05")).toEqual({ from: "2026-12-01", to: "2026-12-05" });
  });
});

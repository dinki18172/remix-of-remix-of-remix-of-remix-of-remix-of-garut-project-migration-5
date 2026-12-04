// Browser-safe shapes and sums for the GGS cashier (admin CMS, menu "Kasir").
import { z } from "zod";
import { ggsWaSchema } from "./ggs-wa";
import { discountDateAllowed, type GgsDiscount } from "../../scripts/ggs-hair-studio/diskon";

export const ggsSaleItemSchema = z.object({
  name: z.string().trim().min(1).max(120),
  price: z.number().int().min(0).max(100_000_000),
  qty: z.number().int().min(1).max(99),
});
export type GgsSaleItem = z.infer<typeof ggsSaleItemSchema>;

/** Employee revenue share the admin types in at the cashier: a percentage of the bill or a rupiah amount. */
export const ggsShareSchema = z.object({
  type: z.enum(["persen", "rupiah"]),
  value: z.number().min(0).max(1_000_000_000),
}).refine((s) => (s.type === "persen" ? s.value <= 100 : Number.isInteger(s.value)), { message: "Persen paling besar 100, rupiah tanpa koma." });
export type GgsShare = z.infer<typeof ggsShareSchema>;

export const ggsSaleSchema = z.object({
  studio: z.enum(["pria", "wanita"]),
  customer: z.string().trim().max(80),
  customerWa: ggsWaSchema.optional(),
  staffId: z.string().max(60),
  items: z.array(ggsSaleItemSchema).min(1).max(50),
  payment: z.enum(["tunai", "qris", "transfer"]),
  paid: z.number().int().min(0).max(1_000_000_000),
  discountId: z.string().trim().min(1).max(60).optional(),
  note: z.string().trim().max(200),
  share: ggsShareSchema.optional(),
}).refine((s) => s.payment !== "tunai" || s.paid >= totalPenjualan(s.items), { message: "Uang diterima kurang dari total." })
  .refine((s) => !s.share || s.share.value === 0 || s.staffId !== "", { message: "Pilih karyawan yang menerima bagi hasil." })
  .refine((s) => !s.share || s.share.type === "persen" || s.share.value <= totalPenjualan(s.items), { message: "Bagi hasil tidak boleh melebihi total tagihan." });
export type GgsSaleInput = z.infer<typeof ggsSaleSchema>;

export type GgsSale = {
  id: string; createdAt: string; studio: "pria" | "wanita"; customer: string; staffId: string;
  customerWa?: string;
  items: GgsSaleItem[]; total: number; paid: number; payment: "tunai" | "qris" | "transfer"; note: string;
  discountId?: string;
  /** Employee share: what the admin typed and the rupiah it came to. Never part of `total`. */
  share?: GgsShare & { amount: number };
};

/** The employee's part in rupiah. It is taken out of the studio's takings, never added to the customer's bill. */
export const bagiHasil = (total: number, share?: GgsShare) =>
  !share ? 0 : share.type === "persen" ? Math.round((total * Math.min(100, share.value)) / 100) : Math.min(total, Math.round(share.value));

/** Changing the share of a sale that is already saved: only the share, nothing else on the sale. */
export const ggsShareEditSchema = z.object({ id: z.string().uuid(), share: ggsShareSchema });

/**
 * Recomputes the share of a saved sale from its saved bill. A value of 0 removes the share.
 * Returns the columns to store, or the reason the admin's entry is refused.
 */
export function hitungUlangBagiHasil(total: number, staffId: string, share: GgsShare) {
  if (share.value <= 0) return { ok: true as const, kolom: { share_type: "", share_value: 0, share_amount: 0 } };
  if (!staffId) return { ok: false as const, pesan: "Transaksi ini belum mencatat karyawan. Pilih karyawannya dulu di menu Transaksi." };
  if (share.type === "persen" && share.value > 100) return { ok: false as const, pesan: "Persen paling besar 100." };
  if (share.type === "rupiah" && share.value > total) return { ok: false as const, pesan: "Bagi hasil tidak boleh melebihi total tagihan." };
  return { ok: true as const, kolom: { share_type: share.type, share_value: share.value, share_amount: bagiHasil(total, share) } };
}

/** Per employee for a period: transactions, takings they worked on, and their share; plus what stays with the studio. */
export function rekapBagiHasil(sales: GgsSale[]) {
  const staf = new Map<string, { staffId: string; jumlah: number; omzet: number; bagian: number; sales: GgsSale[] }>();
  for (const s of sales) {
    if (!s.staffId) continue;
    const cur = staf.get(s.staffId) ?? { staffId: s.staffId, jumlah: 0, omzet: 0, bagian: 0, sales: [] };
    staf.set(s.staffId, { ...cur, jumlah: cur.jumlah + 1, omzet: cur.omzet + s.total, bagian: cur.bagian + (s.share?.amount ?? 0), sales: [...cur.sales, s] });
  }
  const list = [...staf.values()].sort((a, b) => b.bagian - a.bagian || b.omzet - a.omzet);
  const omzet = sales.reduce((sum, s) => sum + s.total, 0);
  const bagian = list.reduce((sum, s) => sum + s.bagian, 0);
  return { staf: list, omzet, bagian, studio: omzet - bagian };
}

/** Price times quantity, added up over the whole cart. */
export const totalPenjualan = (items: { price: number; qty: number }[]) =>
  items.reduce((sum, i) => sum + i.price * i.qty, 0);

/** Change to hand back; never negative. */
export const kembalian = (total: number, paid: number) => Math.max(0, paid - total);

/** A cashier may attach one running discount to its matching promo item. */
export function diskonUntukPenjualan(
  list: GgsDiscount[], id: string, studio: GgsSale["studio"], items: GgsSaleItem[], today: string,
) {
  const d = list.find((item) => item.id === id);
  if (!d || d.audience !== studio || !discountDateAllowed(d, today)) return undefined;
  const cocok = items.some((i) => i.name === d.title && i.qty === 1 &&
    (i.price === d.promoPrice || (d.priceFrom === true && i.price >= d.promoPrice)));
  return cocok ? d : undefined;
}

/** The day's takings: count, total, and total per payment method. */
export function ringkasanPenjualan(sales: { total: number; payment: GgsSale["payment"] }[]) {
  const perBayar = { tunai: 0, qris: 0, transfer: 0 };
  for (const s of sales) perBayar[s.payment] += s.total;
  return { jumlah: sales.length, total: sales.reduce((sum, s) => sum + s.total, 0), perBayar };
}

/** Start and end (exclusive) of a YYYY-MM-DD day in Garut time, as ISO instants. */
export function rentangHariJakarta(date: string) {
  const start = new Date(`${date}T00:00:00+07:00`);
  return { from: start.toISOString(), to: new Date(start.getTime() + 86400000).toISOString() };
}

export const rupiah = (value: number) => `Rp${Math.round(value).toLocaleString("id-ID")}`;

// ---- Transaction dashboard (admin CMS, menu "Dashboard") ----

const tanggalJakarta = (iso: string) => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta" }).format(new Date(iso));
const jamJakarta = (iso: string) => Number(new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Jakarta", hour: "2-digit", hourCycle: "h23" }).format(new Date(iso)));
const geserHari = (date: string, days: number) => new Date(Date.parse(`${date}T00:00:00Z`) + days * 86400000).toISOString().slice(0, 10);

export type PeriodeDashboard = "hari" | "7" | "30" | "bulan";

/** First and last day (both included) of a dashboard period that ends today. */
export function periodeDashboard(id: PeriodeDashboard, today: string) {
  const from = id === "hari" ? today : id === "7" ? geserHari(today, -6) : id === "30" ? geserHari(today, -29) : `${today.slice(0, 8)}01`;
  return { from, to: today };
}

/** Every day from `from` to `to`, both included. */
export function daftarHari(from: string, to: string) {
  const days: string[] = [];
  for (let d = from; d <= to && days.length < 400; d = geserHari(d, 1)) days.push(d);
  return days;
}

/** Start of the first day and end of the last day in Garut time, as ISO instants. */
export const rentangPeriodeJakarta = (from: string, to: string) => ({ from: rentangHariJakarta(from).from, to: rentangHariJakarta(to).to });

/**
 * Everything the dashboard shows for a period: takings, count, average, split per studio and
 * payment method, a chart (per hour for a single day, per day otherwise), best sellers and staff.
 */
export function dashboardPenjualan(sales: GgsSale[], from: string, to: string) {
  const perStudio = { pria: { jumlah: 0, total: 0 }, wanita: { jumlah: 0, total: 0 } };
  const perBayar = { tunai: 0, qris: 0, transfer: 0 };
  const layanan = new Map<string, { name: string; qty: number; total: number }>();
  const staf = new Map<string, { staffId: string; jumlah: number; total: number }>();
  const satuHari = from === to;
  const jamList = sales.map((s) => jamJakarta(s.createdAt));
  const kunci = satuHari
    ? Array.from({ length: Math.max(21, ...jamList) - Math.min(8, ...jamList) + 1 }, (_, i) => String(Math.min(8, ...jamList) + i).padStart(2, "0"))
    : daftarHari(from, to);
  const grafik = new Map(kunci.map((key) => [key, { key, pria: 0, wanita: 0, jumlah: 0 }]));
  let total = 0;
  let terjual = 0;
  for (const s of sales) {
    total += s.total;
    perStudio[s.studio].jumlah += 1;
    perStudio[s.studio].total += s.total;
    perBayar[s.payment] += s.total;
    const titik = grafik.get(satuHari ? String(jamJakarta(s.createdAt)).padStart(2, "0") : tanggalJakarta(s.createdAt));
    if (titik) { titik[s.studio] += s.total; titik.jumlah += 1; }
    for (const i of s.items) {
      terjual += i.qty;
      const id = i.name.trim().toLowerCase();
      const cur = layanan.get(id) ?? { name: i.name.trim(), qty: 0, total: 0 };
      layanan.set(id, { ...cur, qty: cur.qty + i.qty, total: cur.total + i.price * i.qty });
    }
    if (s.staffId) {
      const cur = staf.get(s.staffId) ?? { staffId: s.staffId, jumlah: 0, total: 0 };
      staf.set(s.staffId, { ...cur, jumlah: cur.jumlah + 1, total: cur.total + s.total });
    }
  }
  const urut = <T extends { total: number }>(list: Iterable<T>) => [...list].sort((a, b) => b.total - a.total);
  return {
    jumlah: sales.length, total, terjual, rata: sales.length ? Math.round(total / sales.length) : 0,
    perStudio, perBayar, satuHari, grafik: [...grafik.values()], layanan: urut(layanan.values()), staf: urut(staf.values()),
  };
}

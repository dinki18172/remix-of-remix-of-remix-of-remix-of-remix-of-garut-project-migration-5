// Browser-safe helpers for the GGS admin transaction register and its CSV export.
import { z } from "zod";
import { ggsSaleSchema, kembalian, type GgsSale } from "./ggs-kasir";

export const ggsSaleEditSchema = z.object({
  id: z.string().uuid(),
  createdAt: z.string().datetime(),
  sale: ggsSaleSchema,
});
export type GgsSaleEdit = z.infer<typeof ggsSaleEditSchema>;

const bagianWaktu = (iso: string) => {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta", year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(new Date(iso));
  const get = (type: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === type)?.value ?? "";
  return { date: `${get("year")}-${get("month")}-${get("day")}`, time: `${get("hour")}:${get("minute")}` };
};

/** Transaction day in Garut, used when rechecking an edited sale's discount. */
export const tanggalTransaksiJakarta = (iso: string) => bagianWaktu(iso).date;
export const waktuTransaksiJakarta = (iso: string) => bagianWaktu(iso);
export const gabungWaktuJakarta = (date: string, time: string) => new Date(`${date}T${time}:00+07:00`).toISOString();

export const formatWaktuTransaksi = (iso: string) => new Intl.DateTimeFormat("id-ID", {
  timeZone: "Asia/Jakarta", day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit",
}).format(new Date(iso));

// Quoting alone does not stop spreadsheet formulas, so neutralise user-entered formula prefixes.
const csvText = (value: string) => {
  const safe = /^\s*[=+\-@]/.test(value) ? `'${value}` : value;
  return `"${safe.replaceAll('"', '""')}"`;
};

/** One row per transaction; semicolons and a BOM open cleanly in Indonesian Excel. */
export function transaksiKeCsv(sales: GgsSale[], namaStaf: (id: string) => string = (id) => id) {
  const header = ["ID", "Tanggal", "Jam", "Studio", "Pelanggan", "Karyawan", "Layanan", "Jumlah item", "Total", "Cara bayar", "Uang diterima", "Kembalian", "ID diskon", "Keterangan", "Bagi hasil karyawan", "Aturan bagi hasil"];
  const rows = sales.map((s) => {
    const waktu = waktuTransaksiJakarta(s.createdAt);
    const cells = [
      csvText(s.id), csvText(waktu.date), csvText(waktu.time), csvText(s.studio === "pria" ? "Cowok / GGS Barber" : "Cewek / GGS Beauty"),
      csvText(s.customer), csvText(namaStaf(s.staffId)),
      csvText(s.items.map((i) => `${i.name}${i.qty > 1 ? ` x${i.qty}` : ""}`).join(", ")),
      String(s.items.reduce((sum, i) => sum + i.qty, 0)), String(s.total), csvText(s.payment.toUpperCase()),
      String(s.paid), String(kembalian(s.total, s.paid)), csvText(s.discountId ?? ""), csvText(s.note),
      String(s.share?.amount ?? 0), csvText(!s.share ? "" : s.share.type === "persen" ? `${s.share.value}%` : "Rupiah"),
    ];
    return cells.join(";");
  });
  return [header.map(csvText).join(";"), ...rows].join("\r\n");
}

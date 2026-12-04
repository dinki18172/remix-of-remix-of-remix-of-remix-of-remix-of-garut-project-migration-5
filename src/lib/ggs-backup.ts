// Browser-safe format of the GGS admin "Backup data" file: settings (jadwal, diskon) plus cashier transactions.
import { z } from "zod";
import { ggsDiscountListSchema, ggsScheduleSchema } from "./ggs-cms";
import { ggsWaSchema } from "./ggs-wa";

export const GGS_BACKUP_FORMAT = "ggs-backup-v1";

const uang = z.number().finite().min(0).max(1_000_000_000);
export const ggsBackupSaleSchema = z.object({
  id: z.string().uuid(),
  studio: z.enum(["pria", "wanita"]),
  customer: z.string().max(200),
  customer_wa: ggsWaSchema.default(""),
  items: z.array(z.unknown()).max(200),
  total: uang,
  paid: uang,
  payment: z.string().min(1).max(40),
  note: z.string().max(2000),
  staff_id: z.string().max(60),
  discount_id: z.string().max(100).nullable(),
  created_at: z.string().datetime({ offset: true }),
  share_type: z.string().max(20),
  share_value: uang,
  share_amount: uang,
});

export const ggsBackupSchema = z.object({
  format: z.literal(GGS_BACKUP_FORMAT),
  dibuat: z.string(),
  pengaturan: z.object({ jadwal: ggsScheduleSchema.optional(), diskon: ggsDiscountListSchema.optional() }),
  transaksi: z.array(ggsBackupSaleSchema).max(200_000),
});
export type GgsBackup = z.infer<typeof ggsBackupSchema>;

/** Reads a backup file's text; returns a friendly message instead of throwing. */
export function bacaBackupGgs(teks: string): { ok: true; backup: GgsBackup } | { ok: false; pesan: string } {
  let json: unknown;
  try { json = JSON.parse(teks); } catch { return { ok: false, pesan: "File bukan backup GGS (bukan JSON)." }; }
  const r = ggsBackupSchema.safeParse(json);
  if (!r.success) return { ok: false, pesan: "File bukan backup GGS yang valid atau isinya rusak." };
  return { ok: true, backup: r.data };
}

export function namaFileBackupGgs(tanggal: string) {
  return `backup-ggs-${tanggal}.json`;
}

// Browser-safe shapes and checks for the GGS admin CMS (jadwal karyawan + diskon).
import { z } from "zod";

const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const time = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/);

export const ggsScheduleSchema = z.object({
  stepMinutes: z.number().int().min(15).max(240),
  staff: z.array(z.object({
    id: z.string().min(1).max(60),
    weekdays: z.array(z.number().int().min(0).max(6)).max(7),
    from: time,
    to: time,
    off: z.array(date).max(200).optional(),
    busy: z.array(z.string().max(20)).max(500).optional(),
  }).refine((s) => s.from < s.to, { message: "Jam selesai harus setelah jam mulai" })).max(60),
});

/** Menu "Status karyawan": the hours one employee has taken on one day (empty = all free again). */
export const ggsStatusSchema = z.object({
  staffId: z.string().min(1).max(60),
  date,
  times: z.array(time).max(100),
});

export const ggsDiscountSchema = z.object({
  id: z.string().min(1).max(60),
  audience: z.enum(["pria", "wanita"]),
  title: z.string().trim().min(1).max(80),
  label: z.string().trim().min(1).max(20),
  normalPrice: z.number().int().positive().max(100_000_000).optional(),
  promoPrice: z.number().int().positive().max(100_000_000),
  terms: z.string().trim().max(200),
  start: date,
  end: date,
  priceFrom: z.boolean().optional(),
  weekdays: z.array(z.number().int().min(0).max(6)).max(7).optional(),
}).refine((d) => d.start <= d.end, { message: "Tanggal selesai harus setelah tanggal mulai" });

export const ggsDiscountListSchema = z.array(ggsDiscountSchema).max(100);

export const ggsCmsSaveSchema = z.discriminatedUnion("key", [
  z.object({ key: z.literal("jadwal"), data: ggsScheduleSchema }),
  z.object({ key: z.literal("diskon"), data: ggsDiscountListSchema }),
]);
export type GgsCmsSave = z.infer<typeof ggsCmsSaveSchema>;

import { z } from "zod";

export function normalisasiWa(value: string) {
  const text = value.trim();
  if (!text || !/^\+?[\d\s()-]+$/.test(text)) return "";
  const digits = text.replace(/\D/g, "");
  const nomor = digits.startsWith("0") ? `62${digits.slice(1)}` : digits.startsWith("8") ? `62${digits}` : digits;
  return /^[1-9]\d{7,14}$/.test(nomor) ? nomor : "";
}

export const ggsWaSchema = z.string().trim().max(30)
  .refine((v) => !v || !!normalisasiWa(v), "Nomor WA tidak valid. Gunakan 08… atau +62….")
  .transform(normalisasiWa);
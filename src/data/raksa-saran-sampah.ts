import { z } from "zod";

export const KATEGORI_SARAN = ["Plastik", "Kertas & kardus", "Logam", "Kaca", "Tekstil", "Karet", "Organik", "Elektronik", "Residu"] as const;
export const saranSampahSchema = z.object({
  kategori: z.enum(KATEGORI_SARAN), bisaDidaurUlang: z.boolean(),
  alasan: z.string().trim().min(1), langkah: z.array(z.string().trim().min(1)).min(2).max(5), catatan: z.string(),
});
export type SaranSampah = z.infer<typeof saranSampahSchema>;
export const MAKS_FOTO_BYTES = 4 * 1024 * 1024;

export function validasiFotoSampah(file: { type: string; size: number }): string | null {
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) return "Foto harus JPG, PNG, atau WebP.";
  if (file.size > MAKS_FOTO_BYTES) return "Ukuran foto maksimal 4 MB.";
  if (file.size === 0) return "Foto kosong. Pilih foto lain.";
  return null;
}

export function validasiMintaSaran(input: { deskripsi: string; foto: string | null }): string | null {
  const d = input.deskripsi.trim();
  if (!d && !input.foto) return "Unggah foto atau tulis penjelasan sampahnya.";
  if (d.length > 1000) return "Penjelasan maksimal 1000 karakter.";
  if (input.foto) {
    const match = /^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/]+={0,2})$/.exec(input.foto);
    const encoded = match?.[2];
    if (!encoded || encoded.length % 4 !== 0) return "Foto harus JPG, PNG, atau WebP yang valid.";
    const padding = encoded.endsWith("==") ? 2 : encoded.endsWith("=") ? 1 : 0;
    if (encoded.length / 4 * 3 - padding > MAKS_FOTO_BYTES) return "Ukuran foto maksimal 4 MB.";
  }
  return null;
}

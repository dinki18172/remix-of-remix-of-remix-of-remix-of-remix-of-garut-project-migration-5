import { describe, expect, it } from "vitest";
import { MAKS_FOTO_BYTES, saranSampahSchema, validasiFotoSampah, validasiMintaSaran } from "./raksa-saran-sampah";
describe("validasiMintaSaran", () => {
  it("butuh foto atau penjelasan", () => expect(validasiMintaSaran({ deskripsi: " ", foto: null })).not.toBeNull());
  it("menerima penjelasan saja", () => expect(validasiMintaSaran({ deskripsi: "botol plastik", foto: null })).toBeNull());
  it("menolak berkas bukan gambar", () => expect(validasiMintaSaran({ deskripsi: "", foto: "data:application/pdf;base64,AAA" })).not.toBeNull());
  it("menolak foto lebih dari 4 MB", () => expect(validasiMintaSaran({ deskripsi: "", foto: "data:image/png;base64," + "A".repeat(6_000_000) })).not.toBeNull());
  it("menerima foto saja tanpa penjelasan", () => expect(validasiMintaSaran({ deskripsi: "", foto: "data:image/jpeg;base64,/9j/" })).toBeNull());
  it("menerima tepat 4 MB dan menolak lebih satu byte", () => {
    expect(validasiFotoSampah({ type: "image/jpeg", size: MAKS_FOTO_BYTES })).toBeNull();
    expect(validasiFotoSampah({ type: "image/jpeg", size: MAKS_FOTO_BYTES + 1 })).not.toBeNull();
    const foto = `data:image/jpeg;base64,${"AAAA".repeat(Math.floor(MAKS_FOTO_BYTES / 3))}AA==`;
    expect(validasiMintaSaran({ deskripsi: "", foto })).toBeNull();
  });
  it("mensyaratkan kategori dikenal dan langkah persiapan yang jelas", () => {
    const hasil = { kategori: "Plastik", bisaDidaurUlang: true, alasan: "Botol plastik bekas.", langkah: ["Kosongkan botol.", "Keringkan botol."], catatan: "Konfirmasi tim." };
    expect(saranSampahSchema.safeParse(hasil).success).toBe(true);
    expect(saranSampahSchema.safeParse({ ...hasil, kategori: "Tidak dikenal" }).success).toBe(false);
    expect(saranSampahSchema.safeParse({ ...hasil, langkah: [""] }).success).toBe(false);
  });
});

import { NEMPO_WA_URL } from "@/lib/contact";

export const jenisPenginapan = [
  { id: "hotel", nama: "Hotel", keterangan: "Untuk perjalanan kerja, liburan, dan kebutuhan menginap bersama rombongan." },
  { id: "villa", nama: "Villa", keterangan: "Rencanakan waktu bersama keluarga, teman, atau tim dalam satu tempat." },
  { id: "homestay", nama: "Homestay", keterangan: "Pilihan menginap untuk perjalanan santai dengan kebutuhan yang lebih sederhana." },
] as const;

export function penginapanWaUrl(jenis: string, tanggal: string, tamu: string, catatan: string) {
  const pesan = ["Halo Nempo, saya ingin konsultasi penginapan di Garut.", `Jenis: ${jenis}`, `Tanggal menginap: ${tanggal || "Belum ditentukan"}`, `Jumlah tamu: ${tamu || "Belum ditentukan"}`, catatan.trim() ? `Kebutuhan: ${catatan.trim()}` : "", "Mohon informasi pilihan tempat, fasilitas, harga, dan ketersediaannya."].filter(Boolean).join("\n");
  return `${NEMPO_WA_URL}?text=${encodeURIComponent(pesan)}`;
}
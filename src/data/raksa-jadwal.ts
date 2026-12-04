import { NEMPO_WA_URL } from "@/lib/contact";

export type JenisKegiatanRaksa = "Bersih lingkungan" | "Tanam & rawat" | "Edukasi" | "Event";
export type KegiatanRaksa = {
  id: string; judul: string; jenis: JenisKegiatanRaksa; foto: string;
  ringkas: string; lokasi: string; tanggal: string | null; waktu: string | null;
  status: "rencana" | "terkonfirmasi"; bawa: string[];
};

// Owner-requested draft agenda; proposed dates and areas are not confirmed bookings.
export const JADWAL_RAKSA: KegiatanRaksa[] = [
  { id: "bersih-sungai", judul: "Bergerak untuk sungai bersih", jenis: "Bersih lingkungan", foto: "/media/raksa-bumi/aksi-sungai-bersih.webp", ringkas: "Awali dengan pengarahan keselamatan, pungut sampah di bantaran yang aman, lalu pilah hasilnya bersama warga. Tidak masuk ke aliran sungai.", lokasi: "Usulan: bantaran Cimanuk, Garut Kota · titik aman menunggu survei tim", tanggal: "2026-12-06", waktu: "07.00–10.00 WIB", status: "rencana", bawa: ["Botol minum isi ulang", "Alas kaki tertutup", "Sarung tangan"] },
  { id: "kelas-pilah", judul: "Kelas pilah sampah warga", jenis: "Edukasi", foto: "/media/raksa-bumi/aksi-sungai-bersih.webp", ringkas: "Praktik memisahkan organik, bahan daur ulang, dan residu; belajar membersihkan kemasan dan menyiapkan sampah untuk disetor.", lokasi: "Usulan: ruang komunitas di Garut Kota · tempat menunggu persetujuan", tanggal: "2026-12-12", waktu: "09.00–11.00 WIB", status: "rencana", bawa: ["Catatan kecil", "Contoh kemasan bersih dan kering", "Botol minum isi ulang"] },
  { id: "tanam-pohon", judul: "Tanam hari ini, rawat bersama", jenis: "Tanam & rawat", foto: "/media/raksa-bumi/aksi-tanam-pohon.webp", ringkas: "Kenali bibit yang sesuai, tanam dengan arahan tim, dan susun giliran perawatan. Jenis bibit serta lahan mengikuti izin dan hasil survei.", lokasi: "Usulan: kawasan resapan Samarang · lahan menunggu izin pengelola", tanggal: "2026-12-13", waktu: "07.30–10.30 WIB", status: "rencana", bawa: ["Pakaian lapangan", "Alas kaki tertutup", "Botol minum isi ulang"] },
  { id: "bersih-pantai", judul: "Sisir pantai, jaga pesisir", jenis: "Bersih lingkungan", foto: "/media/raksa-bumi/aksi-pantai-selatan.webp", ringkas: "Sisir sampah di zona pantai yang aman, pilah bahan daur ulang, dan kumpulkan residu sesuai arahan tim. Aksi menyesuaikan cuaca dan kondisi ombak.", lokasi: "Usulan: Pantai Santolo, Cikelet · titik kumpul menunggu koordinasi", tanggal: "2026-12-19", waktu: "07.00–10.00 WIB", status: "rencana", bawa: ["Topi", "Botol minum isi ulang", "Alas kaki yang sesuai"] },
  { id: "temu-relawan", judul: "Temu Pahlawan Bumi", jenis: "Event", foto: "/media/raksa-bumi/aksi-tanam-pohon.webp", ringkas: "Kenalan dengan relawan, berbagi cerita aksi Desember, dan menyusun ide pergerakan berikutnya. Ada obrolan peran relawan dan rencana kerja bersama.", lokasi: "Usulan: ruang komunitas di Garut Kota · tempat menunggu persetujuan", tanggal: "2026-12-20", waktu: "15.30–17.00 WIB", status: "rencana", bawa: ["Ide kegiatan", "Botol minum isi ulang"] },
];

export const FILTER_JADWAL = ["Semua", "Bersih lingkungan", "Tanam & rawat", "Edukasi", "Event"] as const;
export function filterJadwalRaksa(jenis: (typeof FILTER_JADWAL)[number], cari = "") {
  const kata = cari.trim().toLocaleLowerCase("id-ID");
  return JADWAL_RAKSA.filter((k) => (jenis === "Semua" || k.jenis === jenis) && `${k.judul} ${k.ringkas} ${k.lokasi}`.toLocaleLowerCase("id-ID").includes(kata));
}
export function tanggalKegiatanRaksa(k: KegiatanRaksa) {
  if (!k.tanggal) return "Tanggal menyusul";
  return new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" }).format(new Date(`${k.tanggal}T12:00:00+07:00`));
}
export function jadwalRaksaWaUrl(k: KegiatanRaksa) {
  return `${NEMPO_WA_URL}?text=${encodeURIComponent(`Halo Raksa Bumi, saya tertarik ikut ${k.judul}. ${k.status === "rencana" ? "Saya melihat usulan" : "Saya melihat jadwal"} ${tanggalKegiatanRaksa(k)}, ${k.waktu ?? "jam menyusul"}. ${k.lokasi}. Mohon konfirmasi pelaksanaan, titik kumpul, dan cara ikut. Terima kasih.`)}`;
}
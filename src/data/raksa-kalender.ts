export type JenisKalender = "organik" | "plastik" | "kertas" | "kaca-logam" | "residu" | "rawat";
export const KATEGORI_KALENDER: Record<JenisKalender, { nama: string; ringkas: string; persiapan: string[] }> = {
  organik: { nama: "Organik", ringkas: "Sisa buah, sayur, dan daun", persiapan: ["Pisahkan plastik dan kemasan dari sisa makanan.", "Simpan dalam wadah tertutup; olah menjadi kompos bila tersedia."] },
  plastik: { nama: "Plastik", ringkas: "Botol dan kemasan bersih", persiapan: ["Kosongkan sisa isi, bilas bila aman, lalu keringkan.", "Pisahkan menurut jenis bahan; simpan untuk disetor setelah konfirmasi tim."] },
  kertas: { nama: "Kertas", ringkas: "Kardus dan kertas kering", persiapan: ["Pisahkan kertas bersih dari yang berminyak atau basah.", "Lipat kardus dan ikat agar rapi serta tetap kering."] },
  "kaca-logam": { nama: "Kaca & logam", ringkas: "Botol kaca dan kaleng", persiapan: ["Pisahkan kaca utuh dan kaleng, kosongkan lalu keringkan.", "Jangan pegang pecahan kaca langsung; tandai wadahnya dan tanyakan penanganan ke tim."] },
  residu: { nama: "Residu", ringkas: "Bahan yang tidak bisa didaur ulang", persiapan: ["Pisahkan dari bahan daur ulang dan bungkus dengan aman.", "Baterai, elektronik, serta bahan berbahaya perlu penanganan terpisah oleh petugas."] },
  rawat: { nama: "Pakai ulang", ringkas: "Rawat barang dan buat kerajinan", persiapan: ["Pilih barang bersih yang masih aman digunakan.", "Perbaiki, gunakan kembali, atau buat kerajinan tanpa membakar sampah."] },
};
// A household sorting routine, never an official collection schedule.
const POLA_MINGGU: JenisKalender[] = ["rawat", "organik", "plastik", "kertas", "organik", "kaca-logam", "residu"];
export function jenisTanggalKalender(tanggal: string): JenisKalender {
  return POLA_MINGGU[new Date(`${tanggal}T12:00:00Z`).getUTCDay()] ?? "rawat";
}
export function bulanKalender(tahun: number, bulan: number): (string | null)[] {
  const awal = (new Date(Date.UTC(tahun, bulan, 1)).getUTCDay() + 6) % 7;
  const jumlah = new Date(Date.UTC(tahun, bulan + 1, 0)).getUTCDate();
  const cells: (string | null)[] = Array(awal).fill(null);
  for (let d = 1; d <= jumlah; d++) cells.push(`${tahun}-${String(bulan + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`);
  while (cells.length % 7) cells.push(null);
  return cells;
}
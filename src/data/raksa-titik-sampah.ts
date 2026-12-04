export type JenisTitik = "bank" | "tps" | "tpa";

export type TitikSampah = {
  id: string;
  nama: string;
  alamat: string;
  wilayah: string;
  lat: number;
  lng: number;
  /** Posisi pada ilustrasi peta, bukan koordinat navigasi. */
  x: number;
  y: number;
  jenis: JenisTitik;
  catatan: string;
};

export const JENIS_TITIK: Record<JenisTitik, { label: string; singkat: string; keterangan: string }> = {
  bank: { label: "Bank Sampah", singkat: "Bank", keterangan: "Untuk sampah terpilah yang masih bisa didaur ulang." },
  tps: { label: "TPS / TPS3R", singkat: "TPS", keterangan: "Tempat penampungan sementara sebelum sampah diangkut." },
  tpa: { label: "TPA", singkat: "TPA", keterangan: "Tempat pemrosesan akhir sampah." },
};

export const URUTAN_JENIS: JenisTitik[] = ["bank", "tps", "tpa"];

/**
 * Data contoh yang disimpan langsung di web, tanpa Google Maps atau layanan peta lain.
 * Ganti daftar ini setelah nama dan alamat resmi diterima dari pengelola.
 */
export const DATA_TITIK_SAMPAH: readonly TitikSampah[] = [
  {
    id: "contoh-bank-kertabumi",
    nama: "Bank Sampah Kertabumi",
    alamat: "Contoh alamat: Kecamatan Garut Kota, Kabupaten Garut",
    wilayah: "Garut Kota",
    lat: -7.218,
    lng: 107.903,
    x: 51,
    y: 46,
    jenis: "bank",
    catatan: "Contoh penerimaan: kertas, kardus, plastik, botol, dan logam dalam keadaan bersih serta terpilah.",
  },
  {
    id: "contoh-bank-tarogong",
    nama: "Bank Sampah Tarogong Lestari",
    alamat: "Contoh alamat: Kecamatan Tarogong Kidul, Kabupaten Garut",
    wilayah: "Tarogong",
    lat: -7.23,
    lng: 107.887,
    x: 43,
    y: 51,
    jenis: "bank",
    catatan: "Contoh penerimaan: kemasan rumah tangga dan barang bekas yang masih layak diolah.",
  },
  {
    id: "contoh-bank-cibatu",
    nama: "Bank Sampah Cibatu Hijau",
    alamat: "Contoh alamat: Kecamatan Cibatu, Kabupaten Garut",
    wilayah: "Cibatu",
    lat: -7.099,
    lng: 107.966,
    x: 64,
    y: 25,
    jenis: "bank",
    catatan: "Contoh penerimaan: botol plastik, kertas, kardus, dan logam yang sudah dipisahkan.",
  },
  {
    id: "contoh-bank-pameungpeuk",
    nama: "Bank Sampah Pesisir Pameungpeuk",
    alamat: "Contoh alamat: Kecamatan Pameungpeuk, Kabupaten Garut",
    wilayah: "Pameungpeuk",
    lat: -7.65,
    lng: 107.69,
    x: 17,
    y: 84,
    jenis: "bank",
    catatan: "Contoh penerimaan: sampah nonorganik dari rumah tangga dan kegiatan bersih pesisir.",
  },
  {
    id: "contoh-tps-banyuresmi",
    nama: "TPS 3R Banyuresmi",
    alamat: "Contoh alamat: Kecamatan Banyuresmi, Kabupaten Garut",
    wilayah: "Banyuresmi",
    lat: -7.18,
    lng: 107.85,
    x: 35,
    y: 37,
    jenis: "tps",
    catatan: "Contoh layanan: penampungan sampah lingkungan dan pemilahan organik serta nonorganik.",
  },
  {
    id: "contoh-tps-leles",
    nama: "TPS 3R Leles",
    alamat: "Contoh alamat: Kecamatan Leles, Kabupaten Garut",
    wilayah: "Leles",
    lat: -7.13,
    lng: 107.9,
    x: 51,
    y: 29,
    jenis: "tps",
    catatan: "Contoh layanan: pengumpulan sampah warga; jenis dan jadwal penerimaan perlu dikonfirmasi.",
  },
  {
    id: "contoh-tps-sukawening",
    nama: "TPS 3R Sukawening",
    alamat: "Contoh alamat: Kecamatan Sukawening, Kabupaten Garut",
    wilayah: "Sukawening",
    lat: -7.3,
    lng: 107.89,
    x: 43,
    y: 63,
    jenis: "tps",
    catatan: "Contoh layanan: pengolahan sampah organik dan penampungan sampah terpilah warga.",
  },
  {
    id: "contoh-tps-malangbong",
    nama: "TPS 3R Malangbong",
    alamat: "Contoh alamat: Kecamatan Malangbong, Kabupaten Garut",
    wilayah: "Malangbong",
    lat: -6.98,
    lng: 108.08,
    x: 82,
    y: 12,
    jenis: "tps",
    catatan: "Contoh layanan: penampungan sementara sampah rumah tangga dari wilayah setempat.",
  },
  {
    id: "contoh-tpa-pasir-bajing",
    nama: "TPA Pasir Bajing",
    alamat: "Contoh alamat: Kecamatan Tarogong Kaler, Kabupaten Garut",
    wilayah: "Pasir Bajing",
    lat: -7.24,
    lng: 107.88,
    x: 38,
    y: 56,
    jenis: "tpa",
    catatan: "Contoh tujuan pemrosesan akhir; kunjungan dan penerimaan langsung harus dikonfirmasi pengelola.",
  },
];

export function jarakKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const rad = (d: number) => (d * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(h));
}

export function susunTitik(titik: readonly TitikSampah[], jenis: JenisTitik | "semua", posisi: { lat: number; lng: number } | null) {
  const pilih = jenis === "semua" ? [...titik] : titik.filter((t) => t.jenis === jenis);
  if (!posisi) return pilih.map((t) => ({ ...t, km: null as number | null }));
  return pilih.map((t) => ({ ...t, km: jarakKm(posisi, t) as number | null })).sort((a, b) => (a.km ?? 0) - (b.km ?? 0));
}

export function labelJarak(km: number) {
  return km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(1).replace(".", ",")} km`;
}

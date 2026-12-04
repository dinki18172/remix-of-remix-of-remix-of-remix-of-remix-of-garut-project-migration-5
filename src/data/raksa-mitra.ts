import { NEMPO_WA_URL } from "@/lib/contact";

export type JenisMitra = "instansi" | "sekolah" | "komunitas" | "usaha";

/** Label kategori mitra; urutan kunci menentukan urutan pil filter. */
export const JENIS_MITRA: Record<JenisMitra, string> = {
  instansi: "Instansi",
  sekolah: "Sekolah & Kampus",
  komunitas: "Komunitas",
  usaha: "Usaha & CSR",
};

export type MitraKerjaSama = {
  id: string;
  nama: string;
  jenis: JenisMitra;
  /** Singkatan yang digambar sebagai lambang kotak di kartu. */
  inisial: string;
  /** Peran kerja sama yang dijalankan bersama Raksa Bumi. */
  peran: string;
};

/**
 * Daftar mitra contoh sementara — menunggu daftar resmi dari pemilik.
 * Nama di bawah belum berarti kerja sama sudah berjalan; konfirmasi lewat tim.
 */
export const MITRA_RAKSA_BUMI: MitraKerjaSama[] = [
  {
    id: "dlh-garut",
    nama: "Dinas Lingkungan Hidup Kab. Garut",
    jenis: "instansi",
    inisial: "DLH",
    peran: "Penyaluran donasi bibit, pendampingan aksi tanam, dan pendataan lokasi tanam.",
  },
  {
    id: "disdik-garut",
    nama: "Dinas Pendidikan Kab. Garut",
    jenis: "instansi",
    inisial: "DISDIK",
    peran: "Jalur koordinasi kegiatan edukasi pilah sampah ke sekolah-sekolah.",
  },
  {
    id: "uniga",
    nama: "Universitas Garut",
    jenis: "sekolah",
    inisial: "UNIGA",
    peran: "Pendampingan pemilihan bibit lokal dan pencatatan titik tanam.",
  },
  {
    id: "smkn-1-garut",
    nama: "SMK Negeri 1 Garut",
    jenis: "sekolah",
    inisial: "SMKN1",
    peran: "Praktik kompos dan kerajinan daur ulang bersama siswa.",
  },
  {
    id: "bank-sampah-harapan",
    nama: "Bank Sampah Harapan Warga",
    jenis: "komunitas",
    inisial: "BSHW",
    peran: "Penampung sampah terpilah warga untuk jalur jual sampah.",
  },
  {
    id: "plogging-garut",
    nama: "Komunitas Plogging Garut",
    jenis: "komunitas",
    inisial: "KPG",
    peran: "Rute jalan sehat pungut sampah di jalur wisata Garut.",
  },
  {
    id: "pesisir-hijau",
    nama: "Yayasan Pesisir Hijau Selatan",
    jenis: "komunitas",
    inisial: "YPHS",
    peran: "Konsolidasi relawan dan bersih pantai di pesisir selatan.",
  },
  {
    id: "tirta-garut",
    nama: "PT Tirta Garut Mandiri",
    jenis: "usaha",
    inisial: "TGM",
    peran: "Dukungan CSR untuk program bersih sungai dan pos air isi ulang.",
  },
  {
    id: "koperasi-warga",
    nama: "Koperasi Warga Garut",
    jenis: "usaha",
    inisial: "KWG",
    peran: "Pengolahan hasil daur ulang dan pemasaran produk warga.",
  },
];

/** Menyaring mitra per kategori; "semua" mengembalikan seluruh daftar. */
export function susunMitra(jenis: JenisMitra | "semua"): MitraKerjaSama[] {
  if (jenis === "semua") return [...MITRA_RAKSA_BUMI];
  return MITRA_RAKSA_BUMI.filter((mitra) => mitra.jenis === jenis);
}

/** Tautan WhatsApp untuk mengajukan kerja sama; opsional menyebut nama mitra. */
export function mitraWaUrl(namaMitra?: string): string {
  const mitra = namaMitra ? MITRA_RAKSA_BUMI.find((m) => m.nama === namaMitra) : undefined;
  const baris = mitra ? `- Rujukan mitra: ${mitra.nama} (${JENIS_MITRA[mitra.jenis]})` : "";
  const text = [
    "Halo, saya ingin mengajukan kerja sama dengan Raksa Bumi Garut.",
    mitra ? "Kami tertarik bergabung sebagai mitra pada program lingkungan yang berjalan." : "Kami terbuka untuk bentuk kerja sama apa pun: instansi, sekolah/kampus, komunitas, atau usaha (CSR).",
    baris,
  ].filter(Boolean).join("\n");
  return `${NEMPO_WA_URL}?text=${encodeURIComponent(text)}`;
}

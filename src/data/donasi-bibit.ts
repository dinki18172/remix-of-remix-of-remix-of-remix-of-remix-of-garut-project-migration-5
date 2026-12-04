import { NEMPO_WA_URL } from "@/lib/contact";

/** Alur donasi bibit; status diisi tim, bukan oleh pengunjung. */
export const DONASI_STATUS = ["terdaftar", "disalurkan", "ditanam", "dipantau"] as const;
export type DonasiStatus = (typeof DONASI_STATUS)[number];

export const LABEL_STATUS: Record<DonasiStatus, string> = {
  terdaftar: "Tercatat",
  disalurkan: "Disalurkan",
  ditanam: "Ditanam",
  dipantau: "Dipantau",
};

export const KETERANGAN_STATUS: Record<DonasiStatus, string> = {
  terdaftar: "Donasi kamu sudah tercatat dan menunggu penyerahan bibit.",
  disalurkan: "Bibit sudah diserahkan ke Dinas Lingkungan Hidup.",
  ditanam: "Bibit sudah ditanam di lokasi yang dicatat tim.",
  dipantau: "Pohon sedang dipantau pertumbuhannya oleh tim.",
};

/** Contoh cepat; jenis bibit lain tetap bebas ditulis. */
export const BIBIT_CONTOH = [
  "Bibit kopi",
  "Bibit manggis",
  "Bibit durian",
  "Bibit jambu",
  "Bibit alpukat",
  "Bibit trembesi",
  "Bibit bambu",
  "Bibit cabai",
  "Bibit sengon",
  "Bibit mangrove",
];

export const JUMLAH_MIN = 1;
export const JUMLAH_MAX = 9999;

export type IsianDonasi = {
  nama: string;
  whatsapp: string;
  jenisBibit: string;
  jumlah: string;
  catatan: string;
};

export type DonasiTersimpan = {
  kode: string;
  nama: string;
  jenisBibit: string;
  jumlah: number;
  status: DonasiStatus;
  lokasiTanam: string | null;
  catatanTim: string | null;
  dibuat: string;
  diperbarui: string;
};

/** Nomor WhatsApp → angka murni untuk pesan dan penyimpanan. */
export function bersihkanNomor(nomor: string) {
  return nomor.replace(/[^\d]/g, "").replace(/^0+/, "");
}

/** Jumlah bibit: bilangan bulat 1–9999; selain itu null. */
export function normalJumlah(input: string | number) {
  const n = typeof input === "number" ? input : Number(/^\d+$/.test(String(input).trim()) ? String(input).trim() : "x");
  if (!Number.isFinite(n) || !Number.isInteger(n)) return null;
  if (n < JUMLAH_MIN || n > JUMLAH_MAX) return null;
  return n;
}

/** Cek isian formulir donasi; pesan galat berbahasa Indonesia. */
export function validasiDonasi(isian: IsianDonasi):
  | { ok: true; data: { nama: string; whatsapp: string; jenisBibit: string; jumlah: number; catatan: string } }
  | { ok: false; galat: string } {
  const nama = isian.nama.trim().replace(/\s+/g, " ");
  if (nama.length < 3) return { ok: false, galat: "Tulis nama lengkap minimal 3 huruf." };
  if (nama.length > 80) return { ok: false, galat: "Nama lengkap maksimal 80 huruf." };
  const nomor = bersihkanNomor(isian.whatsapp);
  if (nomor.length < 9 || nomor.length > 15) return { ok: false, galat: "Nomor WhatsApp tidak valid. Contoh: 085724981356." };
  const jenis = isian.jenisBibit.trim().replace(/\s+/g, " ");
  if (jenis.length < 3) return { ok: false, galat: "Tulis jenis bibit yang didonasikan." };
  if (jenis.length > 120) return { ok: false, galat: "Jenis bibit maksimal 120 huruf." };
  const jumlah = normalJumlah(isian.jumlah);
  if (jumlah === null) return { ok: false, galat: `Jumlah bibit harus bilangan bulat antara ${JUMLAH_MIN} dan ${JUMLAH_MAX}.` };
  const catatan = isian.catatan.trim();
  if (catatan.length > 400) return { ok: false, galat: "Catatan maksimal 400 huruf." };
  return { ok: true, data: { nama, whatsapp: nomor, jenisBibit: jenis, jumlah, catatan } };
}

/** Status berikutnya untuk timeline progres; selalu berurutan, tidak melompat. */
export function urutanStatus(status: DonasiStatus) {
  return DONASI_STATUS.indexOf(status);
}

/** Tanggal Indonesia untuk sertifikat dan kartu progres. */
export function labelTanggal(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

/** Isi sertifikat; penerbit tetap Raksa Bumi Garut. */
export function teksSertifikat(d: Pick<DonasiTersimpan, "kode" | "nama" | "jenisBibit" | "jumlah" | "dibuat">) {
  return {
    nomor: d.kode,
    tanggal: labelTanggal(d.dibuat),
    baris: [
      `telah donasi ${d.jumlah} bibit jenis ${d.jenisBibit}`,
      "yang akan disalurkan ke Dinas Lingkungan Hidup",
      "untuk ditanam dan dipantau pertumbuhannya.",
    ],
  };
}

/* ---------------- Peringkat donasi ---------------- */

/** Satu baris papan peringkat; nama sudah disamarkan sejak dari basis data. */
export type BarisPeringkat = {
  peringkat: number;
  nama: string;
  jumlah: number;
  donasi: number;
  terakhir: string;
};

export type RingkasanPeringkat = {
  totalBibit: number;
  totalDonasi: number;
  totalDonor: number;
  daftar: BarisPeringkat[];
};

/** Jumlah baris peringkat yang ditampilkan di halaman. */
export const PERINGKAT_TAMPIL = 10;

/**
 * Nama untuk papan peringkat: kata pertama utuh, sisanya jadi inisial.
 * Dipakai lagi di layar sebagai pengaman kedua — hasilnya tidak berubah bila
 * sudah disamarkan, jadi "Asep S." tetap "Asep S.".
 */
export function sembunyikanNama(nama: string) {
  const bersih = String(nama ?? "").trim().replace(/\s+/g, " ");
  if (!bersih) return "";
  const [depan, ...lain] = bersih.split(" ");
  if (lain.length === 0) return depan;
  return `${depan} ${lain.map((k) => `${k.slice(0, 1).toUpperCase()}.`).join(" ")}`;
}

/** Angka bibit dengan pemisah ribuan Indonesia. */
export function labelJumlahBibit(jumlah: number) {
  const n = Number.isFinite(jumlah) ? Math.max(0, Math.round(jumlah)) : 0;
  return `${n.toLocaleString("id-ID")} bibit`;
}

/** Lebar batang pembanding 0–100; baris terkecil tetap kelihatan. */
export function porsiBar(jumlah: number, tertinggi: number) {
  if (!Number.isFinite(jumlah) || !Number.isFinite(tertinggi) || tertinggi <= 0 || jumlah <= 0) return 0;
  return Math.min(100, Math.max(6, Math.round((jumlah / tertinggi) * 100)));
}

/** Lencana untuk tiga besar; selain itu null. */
export function medaliPeringkat(peringkat: number): "emas" | "perak" | "perunggu" | null {
  if (peringkat === 1) return "emas";
  if (peringkat === 2) return "perak";
  if (peringkat === 3) return "perunggu";
  return null;
}

/** Tanggal pendek untuk kolom "terakhir donasi". */
export function labelTanggalSingkat(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

/**
 * Menyusun papan peringkat: hanya donasi berjumlah sah, diurut dari terbanyak,
 * lalu dinomori ulang supaya nomor 1 selalu yang paling banyak.
 */
export function susunPeringkat(baris: BarisPeringkat[], batas = PERINGKAT_TAMPIL): BarisPeringkat[] {
  return [...baris]
    .filter((b) => Number.isFinite(b.jumlah) && b.jumlah > 0)
    .sort((a, b) => b.jumlah - a.jumlah || a.donasi - b.donasi || a.nama.localeCompare(b.nama, "id"))
    .slice(0, Math.max(1, Math.min(batas, 50)))
    .map((b, i) => ({ ...b, peringkat: i + 1 }));
}

/** Pesan WhatsApp ringkas setelah donasi tercatat. */
export function waDonasiUrl(d: Pick<DonasiTersimpan, "kode" | "nama" | "jenisBibit" | "jumlah">) {
  const text = [
    "Halo Raksa Bumi Garut, saya sudah donasi bibit:",
    `- Nomor donasi: ${d.kode}`,
    `- Atas nama: ${d.nama}`,
    `- Bibit: ${d.jenisBibit}`,
    `- Jumlah: ${d.jumlah}`,
    "Kapan bibit bisa saya serahkan, dan lewat mana?",
  ].join("\n");
  return `${NEMPO_WA_URL}?text=${encodeURIComponent(text)}`;
}

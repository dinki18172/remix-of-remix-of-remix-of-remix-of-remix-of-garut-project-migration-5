import { NEMPO_WA_URL } from "@/lib/contact";

export const SARAN_JENIS_SAMPAH = ["Plastik", "Kertas & kardus", "Logam", "Kaca", "Tekstil", "Karet"] as const;
export const KATALOG_SAMPAH: { jenis: (typeof SARAN_JENIS_SAMPAH)[number]; contoh: string }[] = [
  { jenis: "Plastik", contoh: "Botol PET, gelas air mineral, jeriken, ember, kresek bersih" },
  { jenis: "Kertas & kardus", contoh: "Kardus, koran, HVS bekas, buku, majalah" },
  { jenis: "Logam", contoh: "Kaleng aluminium, besi, tembaga, seng" },
  { jenis: "Kaca", contoh: "Botol kaca, toples, beling bening atau warna" },
  { jenis: "Tekstil", contoh: "Pakaian bekas, kain perca, karung" },
  { jenis: "Karet", contoh: "Ban bekas, sandal karet, selang" },
];

export const LANGKAH_JUAL_SAMPAH = [
  { judul: "Pilah", isi: "Pisahkan sampah per jenis, bersihkan dan keringkan bila bisa." },
  { judul: "Perkirakan berat", isi: "Tulis perkiraan berat tiap jenis dalam kilogram." },
  { judul: "Ajukan", isi: "Kirim rincian lewat WhatsApp dari formulir di bawah." },
  { judul: "Konfirmasi tim", isi: "Tim memeriksa kelayakan, harga, dan cara penyerahan." },
] as const;

export function tambahJenisKeItems(items: ItemSampah[], jenis: string): ItemSampah[] {
  const kosong = items.findIndex((item) => !item.jenis.trim());
  if (kosong >= 0) return items.map((item, i) => (i === kosong ? { ...item, jenis } : item));
  return [...items, { jenis, berat: "", kondisi: "Sudah dipilah" }];
}

export type ItemSampah = { jenis: string; berat: string; kondisi: string };
export type PengajuanSampah = { nama: string; lokasi: string; catatan: string; items: ItemSampah[] };

export function totalBeratSampah(items: ItemSampah[]): number {
  return items.reduce((total, item) => {
    const berat = Number(item.berat.replace(",", "."));
    return total + (Number.isFinite(berat) && berat > 0 ? berat : 0);
  }, 0);
}

export function validasiPengajuanSampah(data: PengajuanSampah): string | null {
  if (!data.nama.trim()) return "Isi nama pengaju.";
  if (!data.lokasi.trim()) return "Isi lokasi sampah.";
  if (!data.items.length) return "Tambahkan jenis sampah yang ingin dijual.";
  for (const item of data.items) {
    if (!item.jenis.trim()) return "Isi jenis pada setiap baris sampah.";
    const berat = Number(item.berat.replace(",", "."));
    if (!Number.isFinite(berat) || berat <= 0) return "Perkiraan berat setiap jenis harus lebih dari 0 kg.";
    if (!item.kondisi.trim()) return "Pilih kondisi setiap jenis sampah.";
  }
  return null;
}

export function pengajuanSampahWaUrl(data: PengajuanSampah): string | null {
  if (validasiPengajuanSampah(data)) return null;
  const pesan = [
    "Halo Raksa Bumi Garut, saya ingin mengajukan penjualan sampah.",
    `Nama: ${data.nama.trim()}`,
    `Lokasi: ${data.lokasi.trim()}`,
    "", "Rincian sampah:",
    ...data.items.map((item, i) => `${i + 1}. ${item.jenis.trim()} — ${Number(item.berat.replace(",", "."))} kg — ${item.kondisi}`),
    `Total perkiraan: ${totalBeratSampah(data.items)} kg`,
    ...(data.catatan.trim() ? [`Catatan: ${data.catatan.trim()}`] : []),
    "", "Mohon konfirmasi kelayakan daur ulang, harga, dan pengaturan penyerahannya.",
  ].join("\n");
  return `${NEMPO_WA_URL}?text=${encodeURIComponent(pesan)}`;
}
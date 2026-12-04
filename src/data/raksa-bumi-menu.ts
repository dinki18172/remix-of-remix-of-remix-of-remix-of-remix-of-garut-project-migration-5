export const RAKSA_MENU_HALAMAN = {
  jadwal: { judul: "Jadwal Kegiatan", deskripsi: "Agenda Raksa Bumi Garut: rencana bersih lingkungan, tanam dan rawat pohon, edukasi warga, serta event relawan. Tanggal dan lokasi mengikuti konfirmasi tim." },
  "pahlawan-bumi": { judul: "Pahlawan Bumi", deskripsi: "Jadi relawan Raksa Bumi Garut melalui Pahlawan Bumi. Kenali peran aksi lapangan, pemilahan, edukasi, dan dokumentasi, lalu bergabung lewat WhatsApp." },
  "jual-sampah": { judul: "Jual Sampah", deskripsi: "Raksa Bumi Garut menerima semua sampah yang bisa didaur ulang. Ajukan sesuai jenis, kondisi, dan perkiraan berat melalui WhatsApp." },
  "titik-sampah": { judul: "Titik Buang Sampah", deskripsi: "Daftar contoh bank sampah, TPS, dan TPA di Garut dengan peta ilustrasi interaktif. Cari nama atau wilayah dan urutkan dari yang terdekat tanpa layanan peta eksternal." },
  produk: { judul: "Produk Daur Ulang", deskripsi: "Kerajinan dan hasil olahan dari sampah terpilah warga Garut. Pilih produk dan beli lewat WhatsApp Raksa Bumi Garut; harga dan stok dikonfirmasi tim." },
  program: { judul: "Program Lingkungan", deskripsi: "Lima pilihan aksi Raksa Bumi Garut untuk hulu, sungai, pesisir, dan ruang publik." },
  peta: { judul: "Bentang Alam Garut", deskripsi: "Kenali wilayah aksi Raksa Bumi Garut, dari kawasan resapan hingga pesisir selatan." },
  rancang: { judul: "Rancang Aksi", deskripsi: "Susun rencana kegiatan lingkungan bersama tim, komunitas, atau sekolah di Garut." },
  gabung: { judul: "Bergabung & Berkolaborasi", deskripsi: "Jalur relawan, kemitraan CSR, dan kegiatan pendidikan bersama Raksa Bumi Garut." },
  tentang: { judul: "Tentang Raksa Bumi", deskripsi: "Ngajaga Lembur, Ngaraksa Bumi — semangat gerakan lingkungan Raksa Bumi Garut." },
} as const;

export function cariHalamanRaksa(id: string) {
  return Object.entries(RAKSA_MENU_HALAMAN).find(([key]) => key === id)?.[1];
}
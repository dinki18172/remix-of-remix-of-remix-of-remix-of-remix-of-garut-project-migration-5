import foto from "@/assets/pahlawan-bumi.webp";
import adit from "@/assets/pahlawan-bumi/relawan-01.webp";
import nisa from "@/assets/pahlawan-bumi/relawan-02.webp";
import rizki from "@/assets/pahlawan-bumi/relawan-03.webp";
import putri from "@/assets/pahlawan-bumi/relawan-04.webp";
import fajar from "@/assets/pahlawan-bumi/relawan-05.webp";
import salma from "@/assets/pahlawan-bumi/relawan-06.webp";
import dimas from "@/assets/pahlawan-bumi/relawan-07.webp";
import rani from "@/assets/pahlawan-bumi/relawan-08.webp";
import ilham from "@/assets/pahlawan-bumi/relawan-09.webp";
import zahra from "@/assets/pahlawan-bumi/relawan-10.webp";
import bayu from "@/assets/pahlawan-bumi/relawan-11.webp";
import anisa from "@/assets/pahlawan-bumi/relawan-12.webp";

// Fictional sample identities until the owner supplies the volunteer roster.
export const CONTOH_PAHLAWAN_BUMI = [
  { nama: "Adit", foto: adit }, { nama: "Nisa", foto: nisa },
  { nama: "Rizki", foto: rizki }, { nama: "Putri", foto: putri },
  { nama: "Fajar", foto: fajar }, { nama: "Salma", foto: salma },
  { nama: "Dimas", foto: dimas }, { nama: "Rani", foto: rani },
  { nama: "Ilham", foto: ilham }, { nama: "Zahra", foto: zahra },
  { nama: "Bayu", foto: bayu }, { nama: "Anisa", foto: anisa },
] as const;

export const PAHLAWAN_BUMI = {
  nama: "Pahlawan Bumi",
  foto,
  fotoAlt: "Ilustrasi relawan menanam pohon dan membersihkan bantaran sungai di Garut",
  ringkas: "Jadi bagian dari relawan Raksa Bumi. Rawat alam Garut lewat aksi kecil yang kita lakukan bersama.",
  peran: [
    { judul: "Aksi lapangan", isi: "Ikut menanam, merawat pohon, membersihkan sungai, atau menyisir pantai bersama tim.", ikon: "tanam" },
    { judul: "Pilah & edukasi", isi: "Bantu pemilahan sampah dan ajak warga membangun kebiasaan yang lebih ramah lingkungan.", ikon: "pilah" },
    { judul: "Cerita & dokumentasi", isi: "Abadikan proses kegiatan, tulis cerita lapangan, dan sebarkan semangat merawat Garut.", ikon: "foto" },
  ],
  alur: [
    { judul: "Kenalan dengan tim", isi: "Sampaikan minat, domisili, dan waktu yang kamu punya melalui WhatsApp." },
    { judul: "Temukan aksi yang cocok", isi: "Bicarakan pilihan kegiatan dan peran. Jadwal serta lokasi dikonfirmasi bersama tim." },
    { judul: "Bergerak bersama", isi: "Ikuti pengarahan, siapkan perlengkapan, dan lakukan aksi dengan mengutamakan keselamatan." },
  ],
} as const;
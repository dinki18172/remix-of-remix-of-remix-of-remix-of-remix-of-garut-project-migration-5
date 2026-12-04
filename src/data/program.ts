import PASAR_SENI_SLIDES from "@/program/pasar-seni-garut/manifest.json";
import { SLIDE_TAHUN_BARU, TAHUN_BARU_BUDAYA } from "./tahun-baru-budaya";
/** Browser-safe list of Nempo programs shown on /program. No access codes live here. */
export type ProgramNempo = {
  slug: string;
  judul: string;
  tagline: string;
  ringkas: string;
  mitra: string;
  tahun: string;
  lokasi: string;
  sampul: string;
  jumlahSlide: number;
  terkunci: boolean;
  dokumen?: "proposal" | "konsep";
  sorotan: string[];
  /** When set, the card opens this web address in a new tab instead of a slide deck. */
  tautanWeb?: string;
  /** Short label for the third info box when the program is a website, e.g. "Situs web". */
  jenis?: string;
};

export const PROGRAM_NEMPO: ProgramNempo[] = [
  {
    slug: "pasar-seni-garut",
    judul: "Pasar Seni Garut 2026",
    tagline: "Karya dari Pasar Rakyat — Dari Tradisi Lahir Karya",
    ringkas:
      "Pasar UMKM, kuliner, dan seni budaya Garut yang rutin digelar setiap bulan.",
    mitra: "Nempo × Kala Muda",
    tahun: "2026",
    lokasi: "Garut, Jawa Barat",
    sampul: "/media/pasar-seni-garut/cover-hero.webp",
    jumlahSlide: PASAR_SENI_SLIDES.length,
    terkunci: true,
    sorotan: ["Rutin setiap bulan", "Pasar UMKM & Kampung Kuliner", "Pasanggiri Jaipong & Duta Pasar Seni", "Rundown 30–31 Desember"],
  },
  {
    slug: "garut-beans",
    judul: "Garut Beans (G-Beans)",
    tagline: "Kopi spesialti dari lereng gunung Garut",
    ringkas:
      "Kopi Garut, cerita petani, dan pengalaman wisata kopi.",
    mitra: "Garut Beans",
    tahun: "2026",
    lokasi: "Garut, Jawa Barat",
    sampul: "/garut-beans/assets/garut-beans-header.webp",
    jumlahSlide: 0,
    terkunci: false,
    sorotan: ["Katalog kopi Garut", "Cerita petani & wilayah", "Paket hadiah kopi", "Wisata kopi"],
    tautanWeb: "/garut-beans/",
    jenis: "Situs web",
  },
  {
    slug: "raksa-bumi",
    judul: "Raksa Bumi Garut",
    tagline: "Ngajaga Lembur, Ngaraksa Bumi — dari lereng gunung hingga pesisir selatan",
    ringkas:
      "Gerakan bersama menjaga hutan, sungai, pantai, dan lingkungan Garut.",
    mitra: "Raksa Bumi Garut",
    tahun: "2026",
    lokasi: "Garut, Jawa Barat",
    sampul: "/media/raksa-bumi/hero-raksa-bumi.webp",
    jumlahSlide: 0,
    terkunci: false,
    sorotan: ["Raksa Leuweung · Hulu", "Raksa Cai · Cimanuk & Situ", "Raksa Basisir · Pesisir Selatan", "Raksa Runtah · Minim Sampah"],
    tautanWeb: "/raksa-bumi",
    jenis: "Situs web",
  },
  {
    slug: TAHUN_BARU_BUDAYA.slug,
    judul: TAHUN_BARU_BUDAYA.judul,
    tagline: TAHUN_BARU_BUDAYA.tagline,
    ringkas:
      "Pertunjukan lima tarian Nusantara oleh 12 penari Saduli Ragap Present.",
    mitra: TAHUN_BARU_BUDAYA.mitra,
    tahun: TAHUN_BARU_BUDAYA.tahun,
    lokasi: TAHUN_BARU_BUDAYA.lokasi,
    sampul: TAHUN_BARU_BUDAYA.sampul,
    jumlahSlide: SLIDE_TAHUN_BARU.length,
    terkunci: true,
    dokumen: "konsep",
    sorotan: [
      "Paket Pertunjukan untuk Acara Anda",
      "12 Penari · Lima Tarian Daerah",
      "Rencana Lokasi Hotel Harmoni Garut",
    ],
  },
];

export function cariProgram(slug: string): ProgramNempo | undefined {
  return PROGRAM_NEMPO.find((p) => p.slug === slug);
}

/** Moves between slides without wrapping: the deck stops at the cover and the closing slide. */
export function geserSlideProgram(sekarang: number, arah: number, total: number): number {
  if (total <= 0) return 0;
  return Math.min(total - 1, Math.max(0, sekarang + arah));
}

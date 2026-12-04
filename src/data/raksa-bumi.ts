import { NEMPO_WA_URL } from "@/lib/contact";

export type ZonaGarut = "semua" | "gunung" | "sungai" | "pesisir" | "kota";

export type ProgramGarut = {
  id: string;
  nomor: string;
  namaSunda: string;
  judul: string;
  zona: Exclude<ZonaGarut, "semua">;
  lokasiGarut: string;
  ringkas: string;
  kegiatan: string[];
  foto: string;
  fotoAlt: string;
};

export type TitikBentangGarut = {
  id: Exclude<ZonaGarut, "semua">;
  ketinggian: string;
  wilayah: string;
  judul: string;
  tantangan: string;
  aksi: string;
  x: number;
  y: number;
};

export type JalurKolaborasi = {
  id: "relawan" | "csr" | "edukasi";
  judul: string;
  ringkas: string;
  aksi: string;
  pesanWa: string;
};

export const SKALA_PESERTA = [20, 50, 100, 250] as const;
export type SkalaPeserta = (typeof SKALA_PESERTA)[number];

export const ZONA_FILTER: { id: ZonaGarut; label: string }[] = [
  { id: "semua", label: "Semua Wilayah" },
  { id: "gunung", label: "Gunung & Hulu" },
  { id: "sungai", label: "Sungai & Situ" },
  { id: "pesisir", label: "Pesisir Selatan" },
  { id: "kota", label: "Kota & Sekolah" },
];

export const RAKSA_BUMI = {
  nama: "Raksa Bumi Garut",
  eyebrow: "Gerakan Lingkungan · Garut, Jawa Barat",
  semboyan: "Ngajaga Lembur, Ngaraksa Bumi",
  judulUtama: "Merawat Alam Garut, Mulai dari Aksi Nyata.",
  subjudul:
    "Dari lereng Papandayan dan Cikuray, menyusuri aliran Cimanuk, hingga pesisir Santolo — gerakan kolaboratif komunitas, sekolah, dan mitra usaha untuk menjaga alam Garut.",
  heroFoto: "/media/raksa-bumi/hero-raksa-bumi.webp",
  heroAlt: "Lanskap perbukitan hijau berkabut saat matahari terbit",
  bentang: [
    {
      id: "gunung",
      ketinggian: "2.600+ mdpl",
      wilayah: "Papandayan · Cikuray · Guntur",
      judul: "Hulu & Kawasan Resapan",
      tantangan: "Lahan miring rawan longsor saat musim hujan dan berkurangnya pohon pelindung mata air.",
      aksi: "Tanam pohon lokal & tanaman penaung bersama kelompok tani lereng dengan pantauan berkala.",
      x: 110,
      y: 44,
    },
    {
      id: "sungai",
      ketinggian: "700 mdpl",
      wilayah: "Cimanuk · Situ Bagendit · Cangkuang",
      judul: "Aliran Sungai & Situ",
      tantangan: "Sampah rumah tangga menumpuk di bantaran air dan saluran resapan warga yang tersumbat.",
      aksi: "Aksi bersih sungai & situ akhir pekan, lubang biopori, serta edukasi warga bantaran.",
      x: 345,
      y: 112,
    },
    {
      id: "kota",
      ketinggian: "720 mdpl",
      wilayah: "Pasar Rakyat · Sekolah · Acara Publik",
      judul: "Ruang Publik & Pendidikan",
      tantangan: "Sampah plastik sekali pakai meningkat setiap acara ramai, pasar, dan kegiatan sekolah.",
      aksi: "Stasiun pilah sampah 3 alur, tukar plastik terpilah jadi bibit pohon, dan kelas kompos.",
      x: 560,
      y: 128,
    },
    {
      id: "pesisir",
      ketinggian: "0 mdpl",
      wilayah: "Santolo · Sayang Heulang · Rancabuaya",
      judul: "Pesisir Selatan Garut",
      tantangan: "Sampah kiriman laut dan plastik wisata mengganggu pantai serta ekosistem pesisir selatan.",
      aksi: "Bersih pantai pagi bersama pemuda pesisir, pengurangan plastik wisata, dan vegetasi pantai.",
      x: 790,
      y: 162,
    },
  ] satisfies TitikBentangGarut[],
  program: [
    {
      id: "raksa-leuweung",
      nomor: "01",
      namaSunda: "Raksa Leuweung",
      judul: "Tanam & Adopsi Pohon Hulu",
      zona: "gunung",
      lokasiGarut: "Lereng Papandayan, Cikuray & Guntur",
      ringkas: "Penanaman bibit pohon lokal dan pohon buah penaung di lahan kritis untuk menjaga resapan air dan menahan erosi.",
      kegiatan: ["Bibit rasamala, puspa & alpukat", "Pendampingan bersama petani lokal", "Tanda adopsi pohon untuk mitra"],
      foto: "/media/raksa-bumi/aksi-tanam-pohon.webp",
      fotoAlt: "Relawan menanam bibit pohon di lereng perbukitan Garut",
    },
    {
      id: "raksa-cai",
      nomor: "02",
      namaSunda: "Raksa Cai",
      judul: "Jaga Cimanuk, Situ & Mata Air",
      zona: "sungai",
      lokasiGarut: "Bantaran Cimanuk, Situ Bagendit & Cipanas",
      ringkas: "Aksi bersih aliran sungai dan situ, pembuatan lubang biopori, serta penanaman bambu penahan tebing sungai.",
      kegiatan: ["Bersih bantaran & pengangkutan terpilah", "Pembuatan biopori di permukiman", "Papan ajakan jaga sumber air"],
      foto: "/media/raksa-bumi/aksi-sungai-bersih.webp",
      fotoAlt: "Aliran sungai pegunungan jernih di Garut",
    },
    {
      id: "raksa-basisir",
      nomor: "03",
      namaSunda: "Raksa Basisir",
      judul: "Pantai Bersih Garut Selatan",
      zona: "pesisir",
      lokasiGarut: "Santolo, Sayang Heulang & Rancabuaya",
      ringkas: "Gerakan bersih pantai pagi dan perawatan vegetasi pesisir bersama komunitas pemuda serta pelaku wisata selatan.",
      kegiatan: ["Pungut & pilah plastik pesisir", "Edukasi warung & pengunjung pantai", "Tanam pandan laut & vegetasi pantai"],
      foto: "/media/raksa-bumi/aksi-pantai-selatan.webp",
      fotoAlt: "Relawan membersihkan pantai berbatu di pesisir selatan Garut",
    },
    {
      id: "raksa-runtah",
      nomor: "04",
      namaSunda: "Raksa Runtah",
      judul: "Acara, Pasar & Sekolah Minim Sampah",
      zona: "kota",
      lokasiGarut: "Pasar Rakyat, Festival & Sekolah di Garut",
      ringkas: "Pendampingan sistem pilah sampah di acara publik, tukar botol plastik dengan bibit pohon, dan kelas kompos sekolah.",
      kegiatan: ["Pos pilah 3 alur untuk acara & pasar", "Tukar plastik terpilah jadi bibit", "Lokakarya kompos & eco-enzyme"],
      foto: "/media/raksa-bumi/hero-raksa-bumi.webp",
      fotoAlt: "Kawasan hijau Garut sebagai latar gerakan minim sampah",
    },
    {
      id: "jejak-plogging",
      nomor: "05",
      namaSunda: "Jejak Plogging",
      judul: "Jalan Sehat Pungut Sampah & Eco-Camp",
      zona: "gunung",
      lokasiGarut: "Jalur Wisata Kamojang, Darajat & Karacak",
      ringkas: "Menggabungkan olahraga santai, kemah komunitas, dan pungut sampah jalur wisata agar generasi muda makin dekat dengan alam.",
      kegiatan: ["Jalan santai 3–5 km sambil bersih jalur", "Sesi bincang alam & dokumentasi foto", "Cocok untuk komunitas & gathering tim"],
      foto: "/media/raksa-bumi/aksi-tanam-pohon.webp",
      fotoAlt: "Komunitas muda beraktivitas di perbukitan hijau Garut",
    },
  ] satisfies ProgramGarut[],
  kolaborasi: [
    {
      id: "relawan",
      judul: "Relawan & Komunitas",
      ringkas: "Ikut turun langsung di agenda tanam pohon, bersih sungai, pantai selatan, atau dokumentasi lapangan.",
      aksi: "Daftar via WhatsApp",
      pesanWa: "Halo, saya ingin bergabung sebagai relawan di program Raksa Bumi Garut.",
    },
    {
      id: "csr",
      judul: "Mitra Usaha & CSR",
      ringkas: "Rancang program CSR lingkungan di Garut lengkap dengan lokasi, pelaksanaan, dan laporan dokumentasi.",
      aksi: "Diskusi CSR",
      pesanWa: "Halo, kami tertarik berkolaborasi CSR untuk program Raksa Bumi Garut.",
    },
    {
      id: "edukasi",
      judul: "Sekolah & Kampus",
      ringkas: "Hadirkan sesi pilah sampah, kompos organik, atau aksi tanam bersama siswa dan mahasiswa Garut.",
      aksi: "Ajukan Kegiatan",
      pesanWa: "Halo, kami ingin mengajukan kegiatan edukasi Raksa Bumi Garut di sekolah/kampus kami.",
    },
  ] satisfies JalurKolaborasi[],
} as const;

export function filterProgramGarut(zona: ZonaGarut): ProgramGarut[] {
  if (zona === "semua") return [...RAKSA_BUMI.program];
  return RAKSA_BUMI.program.filter((item) => item.zona === zona);
}

export type RencanaAksi = {
  program: ProgramGarut;
  peserta: SkalaPeserta;
  durasi: string;
  estimasiDampak: string;
  perlengkapan: string[];
};

export function rencanaAksiRaksaBumi(programId: string, peserta: SkalaPeserta): RencanaAksi {
  const program = RAKSA_BUMI.program.find((p) => p.id === programId) ?? RAKSA_BUMI.program[0];
  const durasi = peserta >= 100 ? "Setengah hari (07.00–13.00 WIB)" : "Pagi hari (07.30–11.30 WIB)";
  const dampakMap: Record<string, string> = {
    "raksa-leuweung": `Sekitar ${peserta * 2}–${peserta * 3} bibit pohon ditanam dan didata titik lokasinya.`,
    "raksa-cai": `Pembersihan 1–2 segmen bantaran air plus ${Math.max(10, Math.round(peserta / 2))} titik lubang biopori.`,
    "raksa-basisir": `Penyisiran ${peserta >= 100 ? "1–2 km" : "500–800 m"} garis pantai dengan pemilahan plastik daur ulang.`,
    "raksa-runtah": `${Math.max(3, Math.ceil(peserta / 25))} pos pilah sampah 3 alur dengan relawan pendamping edukasi.`,
    "jejak-plogging": `Rute jalan sehat 3–5 km bebas sampah jalur wisata bersama ${peserta} peserta.`,
  };
  const perlengkapan =
    program.id === "raksa-leuweung"
      ? ["Bibit pohon lokal & ajir bambu", "Sarung tangan & cangkul ringan", "Air minum isi ulang (tanpa botol sekali pakai)"]
      : program.id === "raksa-runtah"
        ? ["Tempat sampah pilah 3 warna", "Timbangan sampah terpilah & papan edukasi", "Bibit pohon untuk program tukar plastik"]
        : ["Karung guna ulang & penjepit sampah", "Sarung tangan kerja & timbangan pilah", "Pos isi ulang air minum & P3K lapangan"];
  return {
    program,
    peserta,
    durasi,
    estimasiDampak: dampakMap[program.id] ?? `Aksi lapangan terkoordinasi untuk ${peserta} peserta.`,
    perlengkapan,
  };
}

export function raksaBumiConsultUrl(jalurId?: JalurKolaborasi["id"]): string {
  const jalur = RAKSA_BUMI.kolaborasi.find((item) => item.id === jalurId);
  const text = jalur?.pesanWa ?? "Halo, saya ingin tahu lebih lanjut tentang program lingkungan Raksa Bumi Garut.";
  return `${NEMPO_WA_URL}?text=${encodeURIComponent(text)}`;
}

export function raksaBumiProgramWaUrl(programNama: string): string {
  const text = `Halo, saya tertarik ikut atau berkolaborasi pada program ${programNama} dari Raksa Bumi Garut.`;
  return `${NEMPO_WA_URL}?text=${encodeURIComponent(text)}`;
}

export function raksaBumiRencanaWaUrl(rencana: RencanaAksi): string {
  const text = [
    "Halo, saya ingin merancang aksi Raksa Bumi Garut:",
    `- Program: ${rencana.program.namaSunda} (${rencana.program.judul})`,
    `- Wilayah: ${rencana.program.lokasiGarut}`,
    `- Perkiraan peserta: ${rencana.peserta} orang`,
    `- Durasi: ${rencana.durasi}`,
  ].join("\n");
  return `${NEMPO_WA_URL}?text=${encodeURIComponent(text)}`;
}
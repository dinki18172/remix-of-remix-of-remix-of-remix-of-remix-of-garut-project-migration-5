import busanaSajojo from "@/assets/tahun-baru-busana-sajojo.webp";
import busanaPiring from "@/assets/tahun-baru-busana-piring.webp";
import busanaPendet from "@/assets/tahun-baru-busana-pendet.webp";
import busanaGambyong from "@/assets/tahun-baru-busana-gambyong.webp";
import busanaJaipong from "@/assets/tahun-baru-busana-jaipong.webp";
import sampulPanggung from "@/assets/tahun-baru-sampul-penari.webp";

export const WHATSAPP_SADULI_TAHUN_BARU = { nomor: "082128028676", url: "https://wa.me/6282128028676" } as const;


/** Browser-safe performance offer for clients. */
export const RUANG_LINGKUP_TAHUN_BARU = {
  jenis: "penawaran-pertunjukan",
  audiens: ["klien"],
  bukanProposalEO: true,
} as const;

export const TAHUN_BARU_BUDAYA = {
  slug: "tahun-baru-budaya-garut",
  judul: "Gema Budaya Nusantara — Tahun Baru 2027",
  tagline: "Dari Garut untuk Nusantara — Pertunjukan Budaya untuk Acara Anda",
  penyelenggara: "Saduli Ragap Present",
  mitra: "Saduli Ragap Present · Konsep Pertunjukan",
  tahun: "2026–2027",
  lokasi: "Hotel Harmoni Garut (rencana lokasi)",
  statusUsulan: "Penawaran pertunjukan budaya dengan 12 penari dan lima tarian daerah. Jadwal, lokasi, durasi, serta kebutuhan acara disepakati bersama klien.",
  sampul: sampulPanggung,
  fotoPanggung: "/media/tahun-baru-budaya/panggung-tari-nusantara.webp",
} as const;

export const KOMPOSISI_PENARI_TAHUN_BARU = {
  lakiLaki: 5,
  perempuan: 7,
} as const;

export const TOTAL_PENARI_TAHUN_BARU = KOMPOSISI_PENARI_TAHUN_BARU.lakiLaki + KOMPOSISI_PENARI_TAHUN_BARU.perempuan;

export const PENJELASAN_KONSEP_TAHUN_BARU = "Gema Budaya Nusantara menghadirkan perjalanan budaya melalui lima tarian: Papua, Sumatera Barat, Bali, Jawa Tengah, dan Jawa Barat. Sebanyak 12 penari—5 laki-laki dan 7 perempuan—menjadi satu tim yang membawakan rangkaian penampilan secara bergantian. Setiap tarian membawa karakter gerak, iringan, dan kostum daerahnya, disatukan oleh transisi yang mengalir untuk menyambut tahun baru di Hotel Harmoni Garut bersama Saduli Ragap Present.";

export type TariNusantara = {
  wilayah: string;
  tarian: string;
  makna: string;
  asal: string;
  busana: string;
  fotoBusana: string;
  lagu: string;
  catatanIringan: string;
  sumber: string;
  usulan: true;
};

/** Five requested regional dances; specific works remain references for studio discussion. */
export const PARADE_TARI_NUSANTARA: readonly TariNusantara[] = [
  { wilayah: "Papua", tarian: "Tari Sajojo", asal: "Papua, Indonesia", makna: "Langkah ritmis dan gerak kelompok membuka perjalanan Nusantara dengan energi kebersamaan.", busana: "Usulan busana panggung bernuansa Papua: atasan kain tertutup, rok serat di atas celana, ikat kepala dekoratif, dan kalung manik. Bukan klaim busana adat satu suku tertentu.", fotoBusana: busanaSajojo, lagu: "Sajojo", catatanIringan: "Usulan lagu Sajojo versi pertunjukan; tempo, durasi, dan rekaman dipilih bersama tim artistik.", sumber: "https://id.wikipedia.org/wiki/Sajojo", usulan: true },
  { wilayah: "Sumatera Barat", tarian: "Tari Piring", asal: "Solok · Minangkabau, Sumatera Barat", makna: "Gerak lincah dan piring di kedua tangan menghadirkan warna Minangkabau. Tanpa atraksi pecahan kaca.", busana: "Baju kurung atau busana beludru bersulam emas, kain songket, serta hiasan kepala panggung. Penari laki-laki memakai celana longgar, kain pinggang, dan destar; properti dua piring.", fotoBusana: busanaPiring, lagu: "Instrumental Tari Piring", catatanIringan: "Label usulan rekaman talempong dan saluang, bukan judul lagu baku. Versi iringan mengikuti koreografi tim artistik.", sumber: "https://kebudayaan.kemdikbud.go.id/bpnbsumbar/tari-piring-tarian-tradisional-khas-minangkabau/", usulan: true },
  { wilayah: "Bali", tarian: "Tari Kecak", asal: "Bali, Indonesia", makna: "Seruan ritmis ‘cak’, gerak serempak, dan kisah Ramayana menghadirkan kekuatan kebersamaan. Diusulkan sebagai adaptasi panggung ringkas, bukan pementasan kolosal penuh.", busana: "Kain poleng untuk kelompok vokal; busana tokoh Ramayana mengikuti peran. Foto merupakan referensi awal busana Bali; kostum akhir dan formasi disepakati bersama tim artistik.", fotoBusana: busanaPendet, lagu: "Vokal Kecak (Cak)", catatanIringan: "Pola vokal ‘cak’ menjadi iringan utama. Vokal langsung atau rekaman, durasi, dan pembagian peran disesuaikan dengan tim yang tersedia.", sumber: "https://www.detik.com/bali/budaya/d-7325711/mengenal-tari-kecak-dari-bali-sejarah-makna-dan-keunikannya", usulan: true },
  { wilayah: "Jawa Tengah", tarian: "Tari Rama Sinta", asal: "Tradisi tari Jawa · Jawa Tengah", makna: "Terinspirasi kisah Rama dan Sinta dalam Ramayana: cinta, kesetiaan, dan perjuangan disampaikan melalui gerak ekspresif serta interaksi antartokoh.", busana: "Busana panggung Jawa disesuaikan dengan karakter Rama dan Sinta, termasuk kain, hiasan kepala, dan aksesori. Foto menjadi referensi awal; detail tiap peran ditentukan bersama tim artistik.", fotoBusana: busanaGambyong, lagu: "Lestari", catatanIringan: "Lagu Lestari digunakan untuk versi kreasi konsep ini, bukan iringan baku Ramayana. Aransemen dan durasi mengikuti adegan serta koreografi tim artistik.", sumber: "https://jurnal.isi-ska.ac.id/index.php/greget/article/view/1661", usulan: true },
  { wilayah: "Jawa Barat", tarian: "Tari Jaipong Kreasi", asal: "Tanah Sunda, Jawa Barat", makna: "Gerak lincah, ekspresif, dan aksen kendang khas Jaipong dipadukan dalam koreografi kreasi. Penutup penuh energi yang membawa semangat Sunda sebagai tuan rumah.", busana: "Kebaya atau apok, sinjang, sampur, dan hiasan kepala untuk perempuan; busana laki-laki mengikuti peran. Warna dan properti diselaraskan dengan koreografi kreasi tim artistik.", fotoBusana: busanaJaipong, lagu: "Manuk Dadali", catatanIringan: "Manuk Dadali diaransemen untuk Jaipong Kreasi dengan aksen kendang Sunda. Tempo, durasi, dan versi rekaman disepakati bersama tim artistik.", sumber: "https://jptam.org/index.php/jptam/article/view/30704", usulan: true },
] as const;

export type ButirKonsepSanggar = {
  label: string;
  judul: string;
  isi: string;
};

/** Editorial sections discuss artistic collaboration only, never EO budgets or sponsorship. */
export const KONTEN_SANGGAR_TAHUN_BARU = {
  tentang: [
    { label: "Penampil", judul: `${TOTAL_PENARI_TAHUN_BARU} Penari dalam Satu Tim`, isi: `${KOMPOSISI_PENARI_TAHUN_BARU.lakiLaki} laki-laki dan ${KOMPOSISI_PENARI_TAHUN_BARU.perempuan} perempuan membawakan rangkaian karya; bukan kelompok penari baru untuk setiap tarian.` },
    { label: "Penampilan", judul: "Lima Warna Budaya", isi: "Papua, Sumatera Barat, Bali, Jawa Tengah, dan Jawa Barat hadir sebagai lima bagian tari yang saling terhubung." },
    { label: "Tujuan", judul: "Satu Perjalanan Nusantara", isi: "Merayakan keberagaman dan kebersamaan menjelang tahun baru, tanpa menghilangkan ciri khas setiap daerah." },
  ],
  nilai: [
    { label: "Pengalaman", judul: "Lima Warna Nusantara", isi: "Rangkaian tarian daerah menghadirkan pengalaman budaya yang beragam bagi tamu acara Anda." },
    { label: "Penampilan", judul: "Visual yang Berkesan", isi: "Kostum dan karakter gerak setiap daerah memberi warna pada panggung tahun baru." },
    { label: "Kebersamaan", judul: "Satu Tim, Satu Pertunjukan", isi: "Dua belas penari membawakan lima bagian tari dengan pergantian penampilan yang terkoordinasi." },
  ],
  peran: [
    { label: "Penari", judul: "12 Penari Profesional", isi: "Tim terdiri dari 7 penari perempuan dan 5 penari laki-laki, dengan formasi sesuai kebutuhan setiap tarian." },
    { label: "Pertunjukan", judul: "Konsep & Koreografi", isi: "Lima tarian daerah dirangkai menjadi perjalanan budaya untuk acara Anda." },
    { label: "Busana", judul: "Kostum Pertunjukan", isi: "Busana panggung disiapkan untuk mendukung karakter tiap penampilan." },
    { label: "Pendukung", judul: "Crew & Penari Bendera", isi: "Crew mendampingi tim dan penari bendera melengkapi bagian pertunjukan." },
  ],
  artistik: [
    { label: "Musik", judul: "Iringan Berkarakter", isi: "Sajojo, iringan Tari Piring, vokal Kecak, Lestari, dan Manuk Dadali mengiringi perjalanan budaya." },
    { label: "Visual", judul: "Kostum Lima Daerah", isi: "Busana dan warna panggung mendukung karakter Papua, Sumatera Barat, Bali, Jawa Tengah, dan Jawa Barat." },
    { label: "Properti", judul: "Detail yang Mendukung", isi: "Piring, sampur, serta properti sesuai tarian memperkuat penampilan dan tetap memperhatikan keselamatan." },
  ],
  peserta: [
    { label: "Acara", judul: "Tanggal & Lokasi", isi: "Sampaikan tanggal dan lokasi acara agar kami dapat memeriksa ketersediaan tim." },
    { label: "Penampilan", judul: "Durasi & Kebutuhan", isi: "Sesuaikan durasi pertunjukan dengan agenda dan kebutuhan acara Anda." },
    { label: "Kontak", judul: "Saduli Ragap Present", isi: "Hubungi Saduli melalui WhatsApp 082128028676 untuk pemesanan paket pertunjukan." },
  ],
} as const satisfies Record<string, readonly ButirKonsepSanggar[]>;

export type JenisSlideTahunBaru =
  | "sampul"
  | "tentang"
  | "nilai"
  | "konsep"
  | "tari-papua"
  | "tari-sumatera-barat"
  | "tari-bali"
  | "tari-jawa-tengah"
  | "tari-jawa-barat"
  | "peran"
  | "artistik"
  | "paket"
  | "gabung"
  | "penutup";

export type MetaSlideTahunBaru = {
  id: JenisSlideTahunBaru;
  judul: string;
};

/** Authoritative slide manifest: the program card count derives from this array. */
export const SLIDE_TAHUN_BARU: readonly MetaSlideTahunBaru[] = [
  { id: "sampul", judul: "Sampul — Gema Budaya Nusantara 2027" },
  { id: "tentang", judul: "Tentang Pertunjukan" },
  { id: "nilai", judul: "Keunggulan Pertunjukan" },
  { id: "konsep", judul: "Konsep Panggung: Gema Budaya Nusantara" },
  { id: "tari-papua", judul: "Tari Sajojo · Papua" },
  { id: "tari-sumatera-barat", judul: "Tari Piring · Sumatera Barat" },
  { id: "tari-bali", judul: "Tari Kecak · Bali" },
  { id: "tari-jawa-tengah", judul: "Tari Rama Sinta · Jawa Tengah" },
  { id: "tari-jawa-barat", judul: "Tari Jaipong Kreasi · Jawa Barat" },
  { id: "peran", judul: "Tim Pertunjukan" },
  { id: "artistik", judul: "Arah Musik, Kostum & Properti" },
  { id: "paket", judul: "Paket Pertunjukan Rp7.500.000" },
  { id: "gabung", judul: "Pemesanan Pertunjukan" },
  { id: "penutup", judul: "Hubungi Saduli" },
] as const;

export function proposalTahunBaruWaUrl(catatan?: string): string {
  const baris = [
    "Halo Saduli, saya tertarik memesan *Paket Pertunjukan Gema Budaya Nusantara — Tahun Baru 2027* dengan budget Rp7.500.000.",
    catatan?.trim() ? `Kebutuhan acara: ${catatan.trim()}` : "Mohon informasi ketersediaan tim untuk tanggal dan lokasi acara saya.",
  ];
  return `${WHATSAPP_SADULI_TAHUN_BARU.url}?text=${encodeURIComponent(baris.join("\n"))}`;
}

/** Harga paket pertunjukan dalam rupiah. */
export const HARGA_PAKET_TAHUN_BARU = 7_500_000;

export const ISI_PAKET_TAHUN_BARU: readonly ButirKonsepSanggar[] = [
  { label: "Penari", judul: "12 Penari Profesional", isi: "7 penari perempuan dan 5 penari laki-laki dalam satu tim." },
  { label: "Kostum", judul: "Kostum Pertunjukan Lengkap", isi: "Busana panggung untuk setiap tarian." },
  { label: "Konsep", judul: "Konsep Pertunjukan", isi: "Dirancang khusus untuk acara Anda." },
  { label: "Gladi", judul: "Gladi Resik", isi: "Latihan di lokasi sebelum hari pertunjukan." },
  { label: "Bendera", judul: "Penari Bendera", isi: "Pembuka atau penutup yang meriah." },
  { label: "Kru", judul: "Kru Pendukung", isi: "Mendampingi tim selama acara berlangsung." },
  { label: "Publikasi", judul: "Publikasi di Media Nempo", isi: "Instagram, TikTok, dan website @nempo.id." },
];

import { NEMPO_WA_URL } from "@/lib/contact";

export const EVENT_COLLABORATION = {
  title: "Kolaborasi Acara untuk Café & Tempat Wisata",
  description: "Hadirkan pengalaman yang membuat tempat Anda lebih hidup. Nempo.id membantu merancang acara yang selaras dengan karakter venue, audiens, dan tujuan usaha Anda.",
  agreement: "Bentuk kerja sama, biaya, pembagian hasil, dan tanggung jawab dibicarakan bersama sebelum acara. Prinsipnya sederhana: jelas sejak awal, saling menguntungkan.",
  models: [
    { id: "talent-fee", title: "Fee Talent", description: "Venue menyiapkan fee penampilan sesuai talent dan kebutuhan acara yang disepakati." },
    { id: "sharing", title: "Sharing", description: "Kerja sama berbagi hasil dengan perhitungan, pembagian, dan tanggung jawab yang disepakati bersama." },
    { id: "ticketing", title: "Tiket", description: "Acara berbasis tiket, dengan harga, pengelolaan, serta pembagian hasil yang dibahas sejak awal." },
  ],
  concepts: [
    { id: "acoustic-night", title: "Akustik Senja", venue: "Café", mood: "Hangat & santai", model: "Fee Talent", description: "Live akustik saat matahari terbenam, request lagu dari pengunjung, dan menu spesial malam itu.", highlights: ["Live akustik 2 sesi", "Request lagu", "Menu edisi senja"] },
    { id: "open-mic", title: "Open Mic Anak Muda", venue: "Café", mood: "Seru & komunitas", model: "Sharing", description: "Panggung terbuka untuk musisi, penyair, dan stand-up lokal yang membawa komunitasnya ke tempat Anda.", highlights: ["Pendaftaran penampil", "Host & MC", "Konten media sosial"] },
    { id: "nobar", title: "Nobar Bola & Kuis Suporter", venue: "Café", mood: "Ramai & interaktif", model: "Sharing", description: "Dukung tim favorit bareng komunitas suporter, kuis prediksi skor tanpa taruhan, dan promo menu saat pertandingan. Penayangan mengikuti izin siaran yang berlaku.", highlights: ["Layar & sound", "Kuis suporter", "Paket menu nobar"] },
    { id: "mobile-legends", title: "Turnamen Mobile Legends", venue: "Café", mood: "Kompetitif & penuh sorakan", model: "Tiket", description: "Pertemukan squad lokal dalam turnamen komunitas dengan caster, final di layar besar, dan paket menu untuk pemain serta pendukung. Format, hadiah, dan kebutuhan internet dibahas bersama.", highlights: ["Bracket & registrasi tim", "Caster & layar final", "Paket menu gamer"] },
    { id: "nobar-esports", title: "Nobar Esports & Mabar", venue: "Café", mood: "Santai & kompak", model: "Sharing", description: "Nobar pertandingan Mobile Legends, lanjut mabar bersama pengunjung dan tantangan komunitas. Cocok untuk pertemuan rutin gamer; penayangan menyesuaikan izin penyelenggara.", highlights: ["Nobar pertandingan esports", "Mabar komunitas", "Kuis seputar game"] },
    { id: "karaoke-night", title: "Karaoke & Tebak Lagu", venue: "Café", mood: "Lepas & penuh tawa", model: "Fee Talent", description: "Pengunjung bergantian menyanyi, adu tebak intro lagu, dan duet bersama teman. Host menjaga suasana tetap cair dengan pilihan lagu serta sound yang sesuai venue.", highlights: ["Host interaktif", "Tebak intro lagu", "Duet pengunjung"] },
    { id: "budaya-sunda", title: "Pentas Budaya Sunda", venue: "Tempat Wisata", mood: "Khas & berkesan", model: "Fee Talent", description: "Tari tradisional, kecapi suling, atau jaipongan sebagai daya tarik wisatawan di akhir pekan.", highlights: ["Tari & musik tradisi", "Spot foto kostum", "Jadwal rutin akhir pekan"] },
    { id: "festival-alam", title: "Festival Musik Alam", venue: "Tempat Wisata", mood: "Megah & meriah", model: "Tiket", description: "Konser terbuka dengan latar alam, tenant kuliner, dan line-up talent untuk menarik pengunjung dari luar kota.", highlights: ["Line-up talent", "Tenant kuliner", "Tiket online"] },
    { id: "camping-night", title: "Camping & Api Unggun", venue: "Tempat Wisata", mood: "Akrab & petualang", model: "Tiket", description: "Malam berkemah dengan musik api unggun, games kelompok, dan sesi foto pagi untuk keluarga maupun komunitas.", highlights: ["Musik api unggun", "Games kelompok", "Dokumentasi pagi"] },
    { id: "family-games", title: "Family Fun & Games Outdoor", venue: "Tempat Wisata", mood: "Aktif & penuh kebersamaan", model: "Tiket", description: "Akhir pekan dengan berburu petunjuk, estafet kelompok, dan tantangan keluarga. Area, aktivitas, serta pendamping disesuaikan dengan usia peserta dan kondisi tempat.", highlights: ["Treasure hunt", "Games keluarga", "Crew pendamping"] },
  ],
  talentOptions: {
    music: ["Bajidor Etnik", "Dangdut", "Full Band", "Akustik"],
    dancer: ["Modern Dance", "Tradisional Dance", "Penari latar lainnya"],
  },
  support: [
    { id: "concept", title: "Konsep Acara", description: "Ide, tema, dan alur acara yang sesuai dengan suasana serta karakter tempat Anda." },
    { id: "talent", title: "Talent", description: "Pilihan pengisi acara yang relevan dengan audiens, dari musik sampai pertunjukan kreatif." },
    { id: "publication", title: "Media Publikasi", description: "Rencana promosi dan publikasi untuk memperkenalkan acara kepada calon pengunjung." },
    { id: "design", title: "Desain", description: "Materi visual acara yang konsisten, dari poster sampai kebutuhan publikasi digital." },
    { id: "crew", title: "Crew", description: "Tim pelaksana dan koordinasi lapangan agar persiapan serta jalannya acara lebih tertata." },
  ],
} as const;

export function eventCollaborationWaUrl(model?: string, concept?: string): string {
  const selected = EVENT_COLLABORATION.models.find(item => item.id === model);
  const idea = EVENT_COLLABORATION.concepts.find(item => item.id === concept);
  const message = `Halo Nempo.id, saya ingin berdiskusi tentang kolaborasi acara untuk café atau tempat wisata.${selected ? ` Saya tertarik dengan skema ${selected.title}.` : ""}${idea ? ` Saya tertarik dengan contoh konsep "${idea.title}".` : ""} Mari bahas konsep, kebutuhan venue, dan kesepakatan kerja sama yang saling menguntungkan.`;
  return `${NEMPO_WA_URL}?text=${encodeURIComponent(message)}`;
}

export type CollaborationInterest = { name: string; venueName: string; venueType: string; city: string; model: string; concept: string; notes: string; talents: string[] };

export function collaborationInterestWaUrl(d: CollaborationInterest): string {
  const model = EVENT_COLLABORATION.models.find(m => m.id === d.model)?.title ?? "Belum tahu, mau diskusi";
  const concept = EVENT_COLLABORATION.concepts.find(c => c.id === d.concept)?.title ?? "Belum ada / ide sendiri";
  const lines = [
    "Halo Nempo.id, saya tertarik kolaborasi acara.",
    "",
    `Nama: ${d.name}`,
    `Tempat: ${d.venueName} (${d.venueType})`,
    `Kota: ${d.city}`,
    `Skema minat: ${model}`,
    `Konsep minat: ${concept}`,
  ];
  if (d.talents.length) lines.push(`Talent diminati: ${d.talents.join(", ")}`);
  if (d.notes) lines.push(`Catatan: ${d.notes}`);
  return `${NEMPO_WA_URL}?text=${encodeURIComponent(lines.join("\n"))}`;
}

import { NEMPO_WA_URL } from "@/lib/contact";

export type ToneKey = "sage" | "rose" | "burgundy" | "sky";

export type WeddingTone = {
  key: ToneKey;
  name: string;
  swatches: string[];
  hexes: string[];
  note: string;
};

export const weddingTones: WeddingTone[] = [
  {
    key: "sage",
    name: "Sage & Ivory",
    swatches: ["bg-wed-sage", "bg-wed-ivory", "bg-wed-gold"],
    hexes: ["#7f9a72", "#f7f2e7", "#c79a4a"],
    note: "Segar dan tenang, cocok untuk akad pagi atau acara outdoor.",
  },
  {
    key: "rose",
    name: "Rose & Champagne",
    swatches: ["bg-wed-dust", "bg-wed-champagne", "bg-wed-ivory"],
    hexes: ["#c68a9b", "#e9cdb4", "#f7f2e7"],
    note: "Romantis dan hangat, paling aman untuk resepsi indoor.",
  },
  {
    key: "burgundy",
    name: "Burgundy & Gold",
    swatches: ["bg-wed-burgundy", "bg-wed-gold", "bg-wed-ivory"],
    hexes: ["#6d1f2c", "#c79a4a", "#f7f2e7"],
    note: "Mewah dan dramatis, bagus untuk acara malam hari.",
  },
  {
    key: "sky",
    name: "Sky & Pearl",
    swatches: ["bg-wed-sky", "bg-wed-pearl", "bg-wed-sage"],
    hexes: ["#7fa3bd", "#f2ede4", "#9bb08c"],
    note: "Bersih dan terang, pas untuk tema garden & beach party.",
  },
];

export type WeddingMood = {
  tone: WeddingTone;
};

export function weddingMoodConsultUrl(mood: WeddingMood): string {
  const text = [
    "Halo Nempo.id Organizer! Saya mau konsultasi konsep pernikahan:",
    `• Tone warna: ${mood.tone.name}`,
    "Boleh dibantu pengecekan ketersediaan, estimasi, serta usulan pelaminan, busana, dan makeup?",
  ].join("\n");
  return `${NEMPO_WA_URL}?text=${encodeURIComponent(text)}`;
}

export function weddingToneByKey(key: ToneKey): WeddingTone {
  const found = weddingTones.find((tone) => tone.key === key);
  if (!found) throw new Error(`Unknown tone key: ${key}`);
  return found;
}

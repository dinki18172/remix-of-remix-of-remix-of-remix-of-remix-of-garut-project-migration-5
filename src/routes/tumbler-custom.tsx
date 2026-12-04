import { createFileRoute } from "@tanstack/react-router";
import { NempoShell } from "@/components/nempo-shell";

export const Route = createFileRoute("/tumbler-custom")({
  head: () => ({ meta: [
    { title: "Tumbler Mini Pasangan — Foto & Kata-kata 2 Sisi | Nempo.id" },
    { name: "description", content: "Tumbler mini tutup kayu untuk pasangan: foto berdua di satu sisi, kata-kata dan nama di sisi lain. Konsultasi desain bersama Nempo.id." },
    { property: "og:title", content: "Tumbler Mini Pasangan — Cetak Foto & Kata-kata — Nempo.id" },
    { property: "og:description", content: "Nempo.id — Hadiah untuk pasangan: tumbler mini dengan foto berdua dan kata-kata untuk dia, dicetak dua sisi." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: NempoShell,
});

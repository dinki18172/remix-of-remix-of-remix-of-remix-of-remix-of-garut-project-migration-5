import { createFileRoute } from "@tanstack/react-router";
import { NempoShell } from "@/components/nempo-shell";

export const Route = createFileRoute("/year-book/geng-grup")({
  head: () => ({ meta: [
    { title: "Teman Sore — Momen Digital Geng & Grup Nempo.id" },
    { name: "description", content: "Nempo.id — Album pertemanan Teman Sore: profil empat teman, cerita sejak 2023, galeri momen, playlist kenangan, dan pesan bersama." },
    { property: "og:title", content: "Teman Sore — Album Pertemanan Nempo.id" },
    { property: "og:description", content: "Nempo.id — Beda jalan pulang, tetap satu meja. Kenangan Geng & Grup dalam satu album digital." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: NempoShell,
});
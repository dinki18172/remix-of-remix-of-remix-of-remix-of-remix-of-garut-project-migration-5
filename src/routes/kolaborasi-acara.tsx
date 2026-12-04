import { createFileRoute } from "@tanstack/react-router";
import { NempoShell } from "@/components/nempo-shell";
import { EVENT_COLLABORATION } from "@/data/event-collaboration";

export const Route = createFileRoute("/kolaborasi-acara")({
  head: () => ({ meta: [
    { title: "Kolaborasi Acara Café & Tempat Wisata — Nempo.id" },
    { name: "description", content: `${EVENT_COLLABORATION.description} Pilihan fee talent, sharing, atau tiket berdasarkan kesepakatan bersama.` },
    { property: "og:title", content: "Kolaborasi Acara Café & Tempat Wisata — Nempo.id" },
    { property: "og:description", content: "Konsep, talent, media publikasi, desain, dan crew untuk café serta tempat wisata. Skema fee talent, sharing, atau tiket yang saling menguntungkan." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: NempoShell,
});
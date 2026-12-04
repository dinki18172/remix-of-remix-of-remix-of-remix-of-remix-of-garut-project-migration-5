import { createFileRoute } from "@tanstack/react-router";
import { NempoShell } from "@/components/nempo-shell";

export const Route = createFileRoute("/wedding-invitation/tema/mocca-hangat-tanpa-foto")({
  head: () => ({ meta: [
    { title: "NEMPO 08 — Mocca Hangat Tanpa Foto | Nempo.id" },
    { name: "description", content: "Nempo.id — Pratinjau undangan NEMPO 08 Mocca Hangat dengan cartoon pengantin beranimasi, jadwal acara, cerita, RSVP, dan kado." },
    { property: "og:title", content: "NEMPO 08 — Mocca Hangat Tanpa Foto — Nempo.id" },
    { property: "og:description", content: "Undangan Premium Vintage Tanpa Foto dengan cartoon pengantin dan taman botanical dari Nempo.id." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: NempoShell,
});
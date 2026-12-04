import { createFileRoute } from "@tanstack/react-router";
import { NempoShell } from "@/components/nempo-shell";

export const Route = createFileRoute("/event-organizer")({
  head: () => ({ meta: [
    { title: "Event Organizer — Nempo.id" },
    { name: "description", content: "Produksi panggung, lighting, konsep acara, dan tim lapangan se-Jawa Barat. Jelajahi paket EO serta kolaborasi café dan tempat wisata bersama Nempo.id." },
    { property: "og:title", content: "Event Organizer — Nempo.id" },
    { property: "og:description", content: "Nempo.id membantu konsep, produksi panggung, talent dan pelaksanaan acara di Jawa Barat. Temukan paket EO dan pilihan kolaborasi venue." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: NempoShell,
});
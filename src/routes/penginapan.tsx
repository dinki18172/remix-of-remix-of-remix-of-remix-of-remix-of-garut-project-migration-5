import { createFileRoute } from "@tanstack/react-router";
import { NempoShell } from "@/components/nempo-shell";

export const Route = createFileRoute("/penginapan")({
  head: () => ({ meta: [
    { title: "Penginapan di Garut | Nempo.id" },
    { name: "description", content: "Konsultasikan kebutuhan hotel, villa, dan homestay di Garut bersama Nempo.id. Tanyakan pilihan tempat, fasilitas, harga, dan ketersediaan melalui WhatsApp." },
    { property: "og:title", content: "Penginapan di Garut | Nempo.id" },
    { property: "og:description", content: "Rencanakan kebutuhan menginap keluarga atau rombongan di Garut bersama tim Nempo.id." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: NempoShell,
});
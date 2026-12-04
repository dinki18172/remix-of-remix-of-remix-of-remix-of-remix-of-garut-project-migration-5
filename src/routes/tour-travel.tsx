import { createFileRoute } from "@tanstack/react-router";
import { NempoShell } from "@/components/nempo-shell";

export const Route = createFileRoute("/tour-travel")({
  head: () => ({ meta: [
    { title: "Tour and Travel | Nempo.id" },
    { name: "description", content: "Konsultasikan private trip, perjalanan rombongan, gathering, dan custom trip bersama Nempo.id. Tujuan, jadwal, fasilitas, dan biaya disesuaikan dengan kebutuhan." },
    { property: "og:title", content: "Tour and Travel | Nempo.id" },
    { property: "og:description", content: "Rencanakan perjalanan keluarga, komunitas, atau tim bersama Nempo.id melalui konsultasi WhatsApp." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: NempoShell,
});
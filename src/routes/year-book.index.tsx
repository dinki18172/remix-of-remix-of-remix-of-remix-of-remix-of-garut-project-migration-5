import { createFileRoute } from "@tanstack/react-router";
import { NempoShell } from "@/components/nempo-shell";

export const Route = createFileRoute("/year-book/")({
  head: () => ({
    meta: [
      { title: "Year Book & Momen Digital — Nempo.id" },
      {
        name: "description",
        content:
          "Buku kenangan dan momen digital Nempo.id untuk angkatan sekolah, kelas, geng, organisasi, komunitas, dan acara spesial.",
      },
      { property: "og:title", content: "Year Book & Momen Digital — Nempo.id" },
      {
        property: "og:description",
        content:
          "Abadikan kenangan kelas, geng, organisasi, dan acara dalam halaman momen digital bersama Nempo.id.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: NempoShell,
});
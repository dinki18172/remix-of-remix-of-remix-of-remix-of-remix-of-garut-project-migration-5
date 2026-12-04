import { createFileRoute } from "@tanstack/react-router";
import { NempoShell } from "@/components/nempo-shell";

export const Route = createFileRoute("/produk-custom")({
  head: () => ({ meta: [
    { title: "Produk Custom — Tumbler & Oleh-oleh Garut | Nempo.id" },
    { name: "description", content: "Tumbler custom per model dan kaos oleh-oleh khas Garut. Cetak nama, logo, atau desainmu bersama Nempo.id." },
    { property: "og:title", content: "Produk Custom: Tumbler & Oleh-oleh Garut | Nempo.id" },
    { property: "og:description", content: "Pilih model tumbler atau kaos khas Garut, lalu konsultasikan desainnya bersama Nempo.id." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: NempoShell,
});
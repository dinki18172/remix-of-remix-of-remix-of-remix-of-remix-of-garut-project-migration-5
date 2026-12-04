import { createFileRoute } from "@tanstack/react-router";
import { NempoShell } from "@/components/nempo-shell";

export const Route = createFileRoute("/program/tahun-baru-budaya-garut")({
  head: () => ({
    meta: [
      { title: "Gema Budaya Nusantara — Konsep Pertunjukan | Saduli Ragap Present — Nempo.id" },
      { name: "description", content: "Nempo.id — Konsep pertunjukan Saduli Ragap Present di Hotel Harmoni Garut: 5 penari laki-laki, 7 perempuan, dan lima tarian Papua, Sumatera Barat, Bali, Jawa Tengah, Jawa Barat." },
      { property: "og:title", content: "Gema Budaya Nusantara — Konsep Pertunjukan — Nempo.id" },
      { property: "og:description", content: "Nempo.id — Konsep pertunjukan budaya oleh Saduli Ragap Present: 12 penari dan lima tarian daerah Nusantara di Hotel Harmoni Garut." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&family=Source+Sans+3:wght@300;400;600;700&display=swap" },
    ],
  }),
  component: NempoShell,
});

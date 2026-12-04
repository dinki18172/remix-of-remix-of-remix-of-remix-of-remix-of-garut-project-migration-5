import { createFileRoute } from "@tanstack/react-router";
import { NempoShell } from "@/components/nempo-shell";

export const Route = createFileRoute("/client-access")({
  head: () => ({
    meta: [
      { title: "Client Access — Web Klien Nempo.id" },
      { name: "description", content: "Akses web klien yang dibuat Nempo.id, seperti GGS Hair Studio." },
      { property: "og:title", content: "Client Access — Web Klien Nempo.id" },
      { property: "og:description", content: "Web klien buatan Nempo.id: GGS Hair Studio dan lainnya." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: NempoShell,
});

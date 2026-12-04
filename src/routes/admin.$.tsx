import { createFileRoute } from "@tanstack/react-router";
import { lazyWithRetry } from "@/lib/lazy-with-retry";
import { AppShell } from "@/components/app-shell";

const Entry = lazyWithRetry(() => import("@/apps/cms/entry"));

export const Route = createFileRoute("/admin/$")({
  head: () => ({
    meta: [
      { title: "Ruang Kerja Admin — Nempo.id Organizer" },
      {
        name: "description",
        content:
          "Ruang kerja admin Nempo.id Organizer: kelola agenda acara, pendaftar lomba, banner, kerja sama, dan berita.",
      },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Ruang Kerja Admin — Nempo.id Organizer" },
      {
        property: "og:description",
        content: "Ruang kerja admin Nempo.id Organizer. Khusus petugas.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <AppShell app={Entry} />,
});

import { createFileRoute } from "@tanstack/react-router";
import { NempoShell } from "@/components/nempo-shell";
import { BRAND_COPY } from "@/data/brand-copy";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: BRAND_COPY.title },
      {
        name: "description",
        content:
          BRAND_COPY.description,
      },
      { property: "og:title", content: BRAND_COPY.title },
      {
        property: "og:description",
        content:
          BRAND_COPY.description,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: BRAND_COPY.title },
      { name: "twitter:description", content: BRAND_COPY.description },
    ],
  }),
  component: NempoShell,
});

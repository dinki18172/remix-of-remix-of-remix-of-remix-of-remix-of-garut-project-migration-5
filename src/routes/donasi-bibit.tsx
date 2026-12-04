import { sebelumRaksa } from "@/lib/raksa-gate.functions";
import { createFileRoute } from "@tanstack/react-router";
import { NempoShell } from "@/components/nempo-shell";
import { metaRaksa } from "@/lib/raksa-bumi-seo";

export const Route = createFileRoute("/donasi-bibit")({
  beforeLoad: sebelumRaksa,
  head: () => ({
    meta: metaRaksa({
      title: "Donasi Bibit",
      description:
        "Donasi bibit apa saja dan berapa saja untuk Raksa Bumi Garut. Bibit disalurkan ke Dinas Lingkungan Hidup, donor mendapat sertifikat, dan progres penanamannya bisa dicek lewat nomor donasi.",
      keywords:
        "donasi bibit Garut, Raksa Bumi Garut, donasi pohon Garut, Dinas Lingkungan Hidup Garut, sertifikat donasi bibit, tanam pohon Garut",
    }),
  }),
  component: NempoShell,
});

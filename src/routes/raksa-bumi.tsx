import { sebelumRaksa } from "@/lib/raksa-gate.functions";
import { createFileRoute } from "@tanstack/react-router";
import { NempoShell } from "@/components/nempo-shell";
import { metaRaksa } from "@/lib/raksa-bumi-seo";

export const Route = createFileRoute("/raksa-bumi")({
  beforeLoad: sebelumRaksa,
  head: () => ({
    meta: metaRaksa({
      title: "Raksa Bumi Garut — Gerakan Lingkungan & Aksi Hijau Garut",
      description:
        "Gerakan pelestarian lingkungan Raksa Bumi Garut: donasi bibit pohon, bersih sungai & pesisir, jual sampah daur ulang, produk daur ulang, titik buang sampah, dan kolaborasi CSR di Garut.",
    }),
  }),
  component: NempoShell,
});
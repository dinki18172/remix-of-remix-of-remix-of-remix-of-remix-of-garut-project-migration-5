import { sebelumRaksa } from "@/lib/raksa-gate.functions";
import { createFileRoute } from "@tanstack/react-router";
import { NempoShell } from "@/components/nempo-shell";
import { RAKSA_MENU_HALAMAN } from "@/data/raksa-bumi-menu";
import { metaRaksa } from "@/lib/raksa-bumi-seo";

const info = RAKSA_MENU_HALAMAN["titik-sampah"];
export const Route = createFileRoute("/raksa-bumi_/titik-sampah")({
  beforeLoad: sebelumRaksa,
  head: () => ({ meta: metaRaksa({ title: info.judul, description: info.deskripsi }) }),
  component: NempoShell,
});

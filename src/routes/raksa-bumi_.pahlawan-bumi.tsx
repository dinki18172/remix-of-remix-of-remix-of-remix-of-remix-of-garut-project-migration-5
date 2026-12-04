import { sebelumRaksa } from "@/lib/raksa-gate.functions";
import { createFileRoute } from "@tanstack/react-router";
import { NempoShell } from "@/components/nempo-shell";
import { RAKSA_MENU_HALAMAN } from "@/data/raksa-bumi-menu";
import { metaRaksa } from "@/lib/raksa-bumi-seo";

const info = RAKSA_MENU_HALAMAN["pahlawan-bumi"];
export const Route = createFileRoute("/raksa-bumi_/pahlawan-bumi")({
  beforeLoad: sebelumRaksa,
  head: () => ({ meta: metaRaksa({ title: `${info.judul} — Relawan Raksa Bumi Garut`, description: info.deskripsi }) }),
  component: NempoShell,
});
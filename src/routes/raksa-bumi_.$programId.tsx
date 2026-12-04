import { sebelumRaksa } from "@/lib/raksa-gate.functions";
import { createFileRoute } from "@tanstack/react-router";
import { NempoShell } from "@/components/nempo-shell";
import { RAKSA_BUMI } from "@/data/raksa-bumi";
import { metaRaksa } from "@/lib/raksa-bumi-seo";

export const Route = createFileRoute("/raksa-bumi_/$programId")({
  beforeLoad: sebelumRaksa,
  head: ({ params }) => {
    const p = RAKSA_BUMI.program.find((x) => x.id === params.programId);
    return {
      meta: metaRaksa({
        title: p ? p.namaSunda : "Program",
        description: p?.ringkas ?? "Program lingkungan Raksa Bumi Garut.",
        noIndex: !p,
      }),
    };
  },
  component: NempoShell,
});

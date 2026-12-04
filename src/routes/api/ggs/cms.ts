import { createFileRoute } from "@tanstack/react-router";

// Public read of only the GGS schedule and discounts shown on the public GGS site; the table itself is not publicly readable.
const PUBLIC_KEYS = ["jadwal", "diskon"];

export const Route = createFileRoute("/api/ggs/cms")({
  server: {
    handlers: {
      GET: async () => {
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const body: Record<string, unknown> = {};
        const { data } = await supabaseAdmin.from("ggs_cms").select("key, data").in("key", PUBLIC_KEYS);
        for (const row of data ?? []) body[row.key] = row.data;
        return new Response(JSON.stringify(body), {
          headers: { "content-type": "application/json", "cache-control": "public, max-age=30" },
        });
      },
    },
  },
});

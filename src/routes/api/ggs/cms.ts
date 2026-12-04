import { createFileRoute } from "@tanstack/react-router";
import { createClient } from "@supabase/supabase-js";

// Public read of the owner's GGS schedule and discounts (both are shown on the public GGS site).
export const Route = createFileRoute("/api/ggs/cms")({
  server: {
    handlers: {
      GET: async () => {
        const url = process.env["SUPABASE_URL"];
        const key = process.env["SUPABASE_PUBLISHABLE_KEY"] ?? process.env["SUPABASE_ANON_KEY"];
        const body: Record<string, unknown> = {};
        if (url && key) {
          const { data } = await createClient(url, key, { auth: { persistSession: false } }).from("ggs_cms").select("key, data");
          for (const row of data ?? []) body[row.key] = row.data;
        }
        return new Response(JSON.stringify(body), {
          headers: { "content-type": "application/json", "cache-control": "public, max-age=30" },
        });
      },
    },
  },
});

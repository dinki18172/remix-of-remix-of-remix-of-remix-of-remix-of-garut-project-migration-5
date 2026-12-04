import { createFileRoute } from "@tanstack/react-router";
import { isPosterFileName, POSTER_BUCKET } from "@/lib/portfolio-events";

// Poster acara yang diunggah admin. Folder penyimpanannya tertutup, jadi situs
// ini yang mengantarkan gambarnya — hanya dari folder poster acara.
const TYPES: Record<string, string> = { webp: "image/webp", jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png" };

export const Route = createFileRoute("/api/public/event-poster/$")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const name = params._splat ?? "";
        if (!isPosterFileName(name)) return new Response("Not found", { status: 404 });
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { data, error } = await supabaseAdmin.storage.from(POSTER_BUCKET).download(name);
        if (error || !data) return new Response("Not found", { status: 404 });
        const ext = name.split(".").pop()!;
        return new Response(data, {
          headers: {
            "content-type": TYPES[ext] ?? "application/octet-stream",
            // Nama file selalu baru untuk tiap unggahan, jadi aman disimpan lama.
            "cache-control": "public, max-age=31536000, immutable",
          },
        });
      },
    },
  },
});

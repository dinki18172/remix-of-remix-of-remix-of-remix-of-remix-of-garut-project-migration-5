import { wajibAksesRaksa } from "./raksa-gate.functions";
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { validasiMintaSaran, type SaranSampah } from "@/data/raksa-saran-sampah";
import { mintaSaranSampah } from "./raksa-saran.server";

export const saranDaurUlang = createServerFn({ method: "POST" })
  .inputValidator((d) => {
    const v = z.object({ deskripsi: z.string().max(1000), foto: z.string().nullable() }).parse(d);
    const err = validasiMintaSaran(v);
    if (err) throw new Error(err);
    return v;
  })
  .handler(async ({ data }): Promise<{ saran: SaranSampah | null; error: string | null }> => {
    await wajibAksesRaksa();
    return mintaSaranSampah(data);
  });

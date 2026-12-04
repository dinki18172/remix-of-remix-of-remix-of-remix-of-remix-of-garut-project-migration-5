import { createServerFn } from "@tanstack/react-start";
import { useSession, setResponseHeader } from "@tanstack/react-start/server";
import { redirect } from "@tanstack/react-router";
import { z } from "zod";

export const periksaAksesRaksa = createServerFn({ method: "GET" }).handler(async () => {
  const raw = process.env["LOVABLE_API_KEY"];
  if (!raw) throw new Error("Kunci sesi Raksa Bumi belum tersedia.");
  const { kunciSesiRaksa } = await import("./raksa-password.server");
  const password = kunciSesiRaksa(raw);
  setResponseHeader("Cache-Control", "private, no-store");
  const session = await useSession<{ unlocked?: boolean }>({
    name: "raksa-session", password, maxAge: 60 * 60 * 24 * 7,
    cookie: { httpOnly: true, secure: true, sameSite: "lax", path: "/" },
  });
  return { unlocked: session.data.unlocked === true };
});

export const bukaRaksa = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => z.object({ password: z.string().min(1).max(128) }).parse(input))
  .handler(async ({ data }) => {
    const raw = process.env["LOVABLE_API_KEY"];
    if (!raw) throw new Error("Kunci Raksa Bumi belum tersedia.");
    const { cocokkanKataSandiRaksa, kunciSesiRaksa } = await import("./raksa-password.server");
    const password = kunciSesiRaksa(raw);
    if (!cocokkanKataSandiRaksa(data.password)) {
      await new Promise((resolve) => setTimeout(resolve, 500));
      return { ok: false };
    }
    setResponseHeader("Cache-Control", "private, no-store");
    const session = await useSession<{ unlocked?: boolean }>({
      name: "raksa-session", password, maxAge: 60 * 60 * 24 * 7,
      cookie: { httpOnly: true, secure: true, sameSite: "lax", path: "/" },
    });
    await session.update({ unlocked: true });
    return { ok: true };
  });

export async function wajibAksesRaksa() {
  const access = await periksaAksesRaksa();
  if (!access.unlocked) throw redirect({ to: "/raksa-bumi/masuk", search: { next: "/raksa-bumi" } });
}

export async function sebelumRaksa({ location }: { location: { href: string } }) {
  const access = await periksaAksesRaksa();
  if (!access.unlocked) throw redirect({ to: "/raksa-bumi/masuk", search: { next: location.href } });
}
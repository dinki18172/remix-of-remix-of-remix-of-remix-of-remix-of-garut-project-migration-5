import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";
import { LockKeyhole, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { bukaRaksa } from "@/lib/raksa-gate.functions";
import { tujuanRaksa } from "@/lib/raksa-gate-policy";
import { metaRaksa } from "@/lib/raksa-bumi-seo";

export const Route = createFileRoute("/raksa-bumi_/masuk")({
  validateSearch: (search: Record<string, unknown>) => ({ next: tujuanRaksa(typeof search["next"] === "string" ? search["next"] : "") }),
  head: () => ({ meta: metaRaksa({ title: "Masuk", description: "Akses terbatas Raksa Bumi Garut.", noIndex: true }) }),
  component: MasukRaksa,
});

function MasukRaksa() {
  const { next } = Route.useSearch();
  const router = useRouter();
  const unlock = useServerFn(bukaRaksa);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = new FormData(event.currentTarget).get("password");
    if (typeof value !== "string" || busy) return;
    setBusy(true);
    setError("");
    try {
      const result = await unlock({ data: { password: value } });
      if (result.ok) {
        await router.invalidate();
        router.history.replace(next);
      } else setError("Kata sandi salah. Coba lagi.");
    } catch {
      setError("Belum bisa masuk. Coba lagi sebentar.");
    } finally { setBusy(false); }
  }
  return (
    <main className="team-page flex min-h-dvh items-center justify-center bg-background px-6 py-12 text-foreground">
      <form onSubmit={submit} className="w-full max-w-sm space-y-6">
        <LockKeyhole className="size-9 text-primary" aria-hidden="true" />
        <h1 className="text-3xl font-semibold">Raksa Bumi Garut</h1>
        <div className="space-y-2">
          <Label htmlFor="raksa-password">Kata sandi</Label>
          <Input id="raksa-password" name="password" type="password" autoComplete="current-password" required maxLength={128} className="h-12 text-base" />
        </div>
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        <Button type="submit" disabled={busy} className="h-12 w-full">{busy ? "Memeriksa…" : "Masuk"}<ArrowRight /></Button>
        <Button asChild variant="link"><a href="/">Kembali ke Nempo</a></Button>
      </form>
    </main>
  );
}
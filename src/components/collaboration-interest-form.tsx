import { useState } from "react";
import { z } from "zod";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { EVENT_COLLABORATION, collaborationInterestWaUrl } from "@/data/event-collaboration";

const schema = z.object({
  name: z.string().trim().min(2, "Isi nama Anda").max(80),
  venueName: z.string().trim().min(2, "Isi nama café / tempat wisata").max(100),
  venueType: z.enum(["Café", "Tempat Wisata"]),
  city: z.string().trim().min(2, "Isi kota / lokasi").max(80),
  model: z.string().max(40),
  concept: z.string().max(40),
  talents: z.array(z.enum([...EVENT_COLLABORATION.talentOptions.music, ...EVENT_COLLABORATION.talentOptions.dancer] as [string, ...string[]])).max(10),
  notes: z.string().trim().max(500, "Maksimal 500 karakter"),
});

const selectClass = "h-10 w-full rounded-md border border-input bg-background px-3 text-sm";

export function CollaborationInterestForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const raw = { ...Object.fromEntries(fd), talents: fd.getAll("talents") };
    const parsed = schema.safeParse(raw);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) next[String(issue.path[0])] ??= issue.message;
      setErrors(next);
      return;
    }
    setErrors({});
    window.open(collaborationInterestWaUrl(parsed.data), "_blank", "noopener,noreferrer");
  }

  const err = (k: string) => errors[k] && <p className="mt-1 text-xs text-destructive">{errors[k]}</p>;

  return (
    <section id="formulir-minat" aria-labelledby="eo-interest-title" className="scroll-mt-24 border-b border-border bg-secondary text-foreground">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-9 sm:px-8 sm:py-12 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="text-xs font-bold uppercase text-primary">Formulir minat</p>
          <h2 id="eo-interest-title" className="mt-2 text-2xl font-bold sm:text-3xl">Ceritakan tempat Anda, kami siapkan idenya.</h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">Isi singkat, lalu pesan otomatis terbuka di WhatsApp untuk dikirim ke tim Nempo.id.</p>
        </div>
        <form onSubmit={onSubmit} noValidate className="grid min-w-0 gap-4 rounded-xl border border-border bg-card p-5 shadow-sm sm:grid-cols-2">
          <div><Label htmlFor="ci-name">Nama Anda</Label><Input id="ci-name" name="name" maxLength={80} className="mt-1.5" />{err("name")}</div>
          <div><Label htmlFor="ci-venue">Nama café / tempat wisata</Label><Input id="ci-venue" name="venueName" maxLength={100} className="mt-1.5" />{err("venueName")}</div>
          <div><Label htmlFor="ci-type">Jenis tempat</Label><select id="ci-type" name="venueType" className={`${selectClass} mt-1.5`}><option>Café</option><option>Tempat Wisata</option></select></div>
          <div><Label htmlFor="ci-city">Kota / lokasi</Label><Input id="ci-city" name="city" maxLength={80} className="mt-1.5" />{err("city")}</div>
          <div><Label htmlFor="ci-model">Skema yang diminati</Label><select id="ci-model" name="model" className={`${selectClass} mt-1.5`}><option value="">Belum tahu, mau diskusi</option>{EVENT_COLLABORATION.models.map(m => <option key={m.id} value={m.id}>{m.title}</option>)}</select></div>
          <div><Label htmlFor="ci-concept">Konsep yang diminati</Label><select id="ci-concept" name="concept" className={`${selectClass} mt-1.5`}><option value="">Belum ada / ide sendiri</option>{EVENT_COLLABORATION.concepts.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}</select></div>
          {([["Pilihan musik", EVENT_COLLABORATION.talentOptions.music], ["Dancer", EVENT_COLLABORATION.talentOptions.dancer]] as const).map(([label, opts]) => (
            <fieldset key={label} className="sm:col-span-2">
              <legend className="text-sm font-medium">{label}</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {opts.map(o => <label key={o} className="cursor-pointer"><input type="checkbox" name="talents" value={o} className="peer sr-only" /><span className="inline-block rounded-full border border-input bg-background px-3 py-1.5 text-sm peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:ring-2 peer-focus-visible:ring-ring">{o}</span></label>)}
              </div>
            </fieldset>
          ))}
          <div className="sm:col-span-2"><Label htmlFor="ci-notes">Catatan (opsional)</Label><Textarea id="ci-notes" name="notes" maxLength={500} rows={3} placeholder="Contoh: kapasitas 80 orang, ramai tiap Sabtu malam" className="mt-1.5" />{err("notes")}</div>
          <Button type="submit" size="lg" className="rounded-full sm:col-span-2"><Send />Kirim lewat WhatsApp</Button>
        </form>
      </div>
    </section>
  );
}

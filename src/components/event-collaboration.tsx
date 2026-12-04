import { useState } from "react";
import { Coffee, Mountain } from "lucide-react";
import { ArrowRight, Lightbulb, Mic2, Megaphone, Palette, Users, Handshake, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EVENT_COLLABORATION, eventCollaborationWaUrl } from "@/data/event-collaboration";
import { CollaborationInterestForm } from "@/components/collaboration-interest-form";
import stagePhoto from "@/assets/momen-event-panggung.jpg";

const supportIcons = [Lightbulb, Mic2, Megaphone, Palette, Users];

export function EventCollaboration() {
  const [modelId, setModelId] = useState<string>("talent-fee");
  const selected = EVENT_COLLABORATION.models.find(model => model.id === modelId) ?? EVENT_COLLABORATION.models[0];
  const [venue, setVenue] = useState<"Semua" | "Café" | "Tempat Wisata">("Semua");
  const concepts = EVENT_COLLABORATION.concepts.filter(c => venue === "Semua" || c.venue === venue);

  return (
    <div className="eo-collaboration" data-no-deer>
      <section aria-labelledby="eo-collaboration-title" className="relative isolate overflow-hidden bg-foreground text-background" data-no-deer>
        <img src={stagePhoto} alt="Pertunjukan musik di panggung terbuka dengan latar pegunungan" className="absolute inset-0 -z-20 h-full w-full object-cover" fetchPriority="high" />
        <div className="eo-collaboration-shade absolute inset-0 -z-10" />
        <div className="mx-auto flex min-h-[440px] max-w-6xl flex-col justify-end px-5 pb-9 pt-12 sm:min-h-[510px] sm:px-8 sm:pb-12">
          <p className="mb-4 flex items-center gap-2 text-xs font-semibold"><Handshake className="size-4 text-accent" />Nempo.id · Event Organizer</p>
          <p className="mb-2 font-[family-name:var(--font-wed-hand)] text-xl text-accent sm:text-2xl">bikin tempatmu punya cerita</p>
          <h1 id="eo-collaboration-title" className="max-w-2xl text-balance text-[clamp(1.75rem,6vw,3rem)] font-extrabold leading-tight">{EVENT_COLLABORATION.title}</h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-background/90 sm:text-base">{EVENT_COLLABORATION.description}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button asChild size="lg" className="min-h-12 rounded-full px-6 font-semibold"><a href={eventCollaborationWaUrl()} target="_blank" rel="noopener noreferrer">Ajak Nempo Kolaborasi<ArrowRight /></a></Button>
            <Button asChild variant="outline" className="min-h-12 rounded-full border-background/50 bg-background/10 px-5 text-background"><a href="#contoh-konsep">Lihat contoh konsep<ArrowRight /></a></Button>
          </div>
        </div>
      </section>

      <section id="skema-kolaborasi" aria-labelledby="eo-scheme-title" className="scroll-mt-24 border-b border-border bg-background text-foreground">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 py-8 sm:px-8 lg:grid-cols-[1fr_1.2fr] lg:gap-12 md:py-12">
          <div>
            <p className="text-xs font-bold uppercase text-primary">Fleksibel, bukan satu paket untuk semua</p>
            <h2 id="eo-scheme-title" className="mt-2 text-2xl font-bold leading-tight sm:text-3xl">Cari skema yang cocok.<br />Bangun manfaat bersama.</h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">{EVENT_COLLABORATION.agreement}</p>
          </div>
          <div className="min-w-0">
            <div role="group" aria-label="Skema kolaborasi acara" className="grid grid-cols-3 gap-2">
              {EVENT_COLLABORATION.models.map(model => <Button key={model.id} variant={modelId === model.id ? "default" : "outline"} aria-pressed={modelId === model.id} onClick={() => setModelId(model.id)} className="min-h-11 min-w-0 whitespace-normal rounded-full px-2 text-xs font-semibold leading-tight sm:text-sm">{modelId === model.id && <Check />}{model.title}</Button>)}
            </div>
            <div className="mt-4 min-h-32 border-l-2 border-primary pl-4">
              <h3 className="text-lg font-bold">{selected.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{selected.description}</p>
              <Button asChild variant="link" className="mt-2 h-auto justify-start px-0 text-sm font-semibold"><a href={eventCollaborationWaUrl(selected.id)} target="_blank" rel="noopener noreferrer">Bahas skema ini<ArrowRight /></a></Button>
            </div>
          </div>
        </div>
      </section>

      <section id="contoh-konsep" aria-labelledby="eo-concept-title" className="border-b border-border bg-background text-foreground">
        <div className="mx-auto max-w-6xl px-5 py-9 sm:px-8 sm:py-12">
          <p className="text-xs font-bold uppercase text-primary">Butuh inspirasi?</p>
          <h2 id="eo-concept-title" className="mt-2 text-2xl font-bold sm:text-3xl">Contoh konsep yang bisa langsung dicoba.</h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">Semua konsep bisa diubah sesuai ukuran tempat, jam ramai, dan karakter pengunjung Anda. Skema yang tertera hanya saran awal.</p>
          <div role="group" aria-label="Saring jenis tempat" className="mt-6 flex flex-wrap gap-2">
            {(["Semua", "Café", "Tempat Wisata"] as const).map(option => <Button key={option} size="sm" variant={venue === option ? "default" : "outline"} aria-pressed={venue === option} onClick={() => setVenue(option)} className="rounded-full">{option}</Button>)}
          </div>
          <div className="mt-6 grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {concepts.map(concept => {
              const VenueIcon = concept.venue === "Café" ? Coffee : Mountain;
              return <article key={concept.id} className="flex flex-col rounded-xl border border-border bg-card p-5 text-card-foreground shadow-sm transition-shadow hover:shadow-md">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary"><VenueIcon className="size-3.5" />{concept.venue}</span>
                  <span className="text-xs text-muted-foreground">Saran: {concept.model}</span>
                </div>
                <h3 className="mt-4 text-lg font-bold">{concept.title}</h3>
                <p className="mt-1 text-xs font-medium text-accent-foreground">{concept.mood}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{concept.description}</p>
                <ul className="mb-5 mt-4 space-y-1.5">
                  {concept.highlights.map(h => <li key={h} className="flex items-start gap-2 text-sm"><Check className="mt-0.5 size-4 shrink-0 text-primary" />{h}</li>)}
                </ul>
                <Button asChild variant="outline" className="mt-auto w-full rounded-full"><a href={eventCollaborationWaUrl(undefined, concept.id)} target="_blank" rel="noopener noreferrer">Pakai konsep ini<ArrowRight /></a></Button>
              </article>;
            })}
          </div>
        </div>
      </section>

      <section aria-labelledby="eo-talent-title" className="border-b border-border bg-background text-foreground">
        <div className="mx-auto max-w-6xl px-5 py-9 sm:px-8 sm:py-12">
          <p className="text-xs font-bold uppercase text-primary">Pilihan talent</p>
          <h2 id="eo-talent-title" className="mt-2 text-2xl font-bold sm:text-3xl">Musik dan penari untuk setiap suasana.</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {([["Pilihan Musik", Mic2, EVENT_COLLABORATION.talentOptions.music], ["Dancer", Users, EVENT_COLLABORATION.talentOptions.dancer]] as const).map(([label, Icon, opts]) => (
              <div key={label} className="rounded-xl border border-border bg-card p-5 shadow-sm">
                <h3 className="flex items-center gap-2 text-lg font-bold"><Icon className="size-5 text-primary" />{label}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">{opts.map(o => <li key={o} className="rounded-full bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary">{o}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CollaborationInterestForm />

      <section aria-labelledby="eo-support-title" className="bg-muted text-foreground">
        <div className="mx-auto max-w-6xl px-5 py-9 sm:px-8 sm:py-12">
          <p className="text-xs font-bold uppercase text-primary">Dari ide sampai pelaksanaan</p>
          <h2 id="eo-support-title" className="mt-2 text-2xl font-bold sm:text-3xl">Satu kolaborasi, lima dukungan.</h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">Nempo membantu menghubungkan kebutuhan venue dengan pengalaman acara. Cakupan setiap dukungan disesuaikan dengan kesepakatan kerja sama.</p>
          <div className="mt-7 grid gap-6 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
            {EVENT_COLLABORATION.support.map((item, index) => {
              const Icon = supportIcons[index] ?? Handshake;
              return <div key={item.id} className="border-t border-dashed border-border pt-4"><span className="mb-3 flex size-11 items-center justify-center rounded-lg border border-primary/20 bg-background text-primary"><Icon className="size-6" /></span><h3 className="text-sm font-bold">{item.title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p></div>;
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
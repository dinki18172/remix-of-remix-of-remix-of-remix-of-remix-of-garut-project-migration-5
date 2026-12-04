import { useMemo, useRef, useState } from "react";
import { Check } from "lucide-react";
import { Link } from "@/lib/wouter";
import {
  weddingMoodConsultUrl,
  weddingTones,
  type ToneKey,
  type WeddingTone,
} from "@/data/wedding-concepts";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function Swatch({ tone, size = "sm" }: { tone: WeddingTone; size?: "sm" | "md" }) {
  return (
    <span className="flex items-center gap-1" aria-hidden="true">
      {tone.hexes.map((hex) => (
        <span
          key={hex}
          className={cn(
            "rounded-full border border-foreground/10",
            size === "sm" ? "h-3 w-3" : "h-4 w-4",
          )}
          style={{ backgroundColor: hex }}
        />
      ))}
    </span>
  );
}

export function WeddingConceptStudio() {
  const [tone, setTone] = useState<ToneKey>("sage");
  const scrollRef = useRef<HTMLDivElement>(null);

  const activeTone = useMemo(
    () => weddingTones.find((t) => t.key === tone) ?? weddingTones[0],
    [tone],
  );

  const consultUrl = useMemo(
    () => (activeTone ? weddingMoodConsultUrl({ tone: activeTone }) : ""),
    [activeTone],
  );

  if (!activeTone) return null;

  function scrollIntoViewOnMobile() {
    if (window.matchMedia("(max-width: 640px)").matches) {
      scrollRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <section id="konsep" className="relative bg-background py-10 md:py-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,var(--wed-pearl),transparent_42%),radial-gradient(circle_at_82%_78%,var(--wed-champagne),transparent_40%)]"
      />
      <div ref={scrollRef} className="relative mx-auto max-w-6xl px-4">
        <div className="flex flex-col gap-1">
          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">
            Studio Konsep
          </span>
          <h2 className="font-display text-xl leading-tight text-foreground sm:text-2xl">
            Pilih tone warna dulu
          </h2>
          <p className="max-w-2xl text-xs leading-relaxed text-muted-foreground">
            Tone warna menentukan suasana acara. Pelaminan, busana, dan makeup kita obrolkan
            setelah tone pilihannya cocok.
          </p>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3 lg:grid-cols-4">
          {weddingTones.map((option) => {
            const selected = option.key === tone;
            return (
              <Button
                key={option.key}
                variant="ghost"
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  setTone(option.key);
                  scrollIntoViewOnMobile();
                }}
                className={cn(
                  "h-auto min-h-0 flex-col items-stretch justify-start gap-2 whitespace-normal rounded-xl border bg-background/70 p-3 text-left transition-all duration-300 sm:p-4",
                  selected
                    ? "border-primary shadow-lg"
                    : "border-border hover:border-primary/50 hover:-translate-y-0.5",
                )}
              >
                <span className="flex items-center justify-between gap-2">
                  <Swatch tone={option} size="md" />
                  {selected ? <Check className="size-4 shrink-0 text-primary" /> : null}
                </span>
                <span
                  className={cn(
                    "text-sm font-bold leading-tight",
                    selected ? "text-primary" : "text-foreground",
                  )}
                >
                  {option.name}
                </span>
                <span className="text-xs font-normal leading-relaxed text-muted-foreground">
                  {option.note}
                </span>
                <span className="mt-auto pt-1 text-[11px] font-bold text-primary">
                  {selected ? "Dipilih ✓" : "Pilih tone ini"}
                </span>
              </Button>
            );
          })}
        </div>

        <div
          key={activeTone.key}
          className="wed-mood-enter mt-5 flex flex-col gap-3 rounded-xl border border-border bg-background/70 p-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex flex-wrap items-center gap-3">
            <Swatch tone={activeTone} size="md" />
            <span className="text-sm font-bold text-foreground">{activeTone.name}</span>
            <span className="text-xs text-muted-foreground">{activeTone.note}</span>
          </div>
          <div className="shrink-0">
            <a
              href={consultUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md bg-primary px-4 py-2.5 text-center text-xs font-bold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              Konsultasikan pilihan ini
            </a>
          </div>
        </div>

        <p className="mt-3 text-[11px] text-muted-foreground">
          Ketersediaan, estimasi, serta detail dekor, busana, dan makeup bisa disesuaikan budget
          dan venue. Detail:{" "}
          <Link href="/wedding-invitation" className="font-semibold text-primary underline-offset-4 hover:underline">
            undangan digital
          </Link>
        </p>
      </div>
    </section>
  );
}

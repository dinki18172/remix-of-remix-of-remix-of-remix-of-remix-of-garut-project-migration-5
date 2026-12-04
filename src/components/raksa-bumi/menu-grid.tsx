import { ArrowUpRight } from "lucide-react";
import { Link } from "@/lib/wouter";
import { RAKSA_BUMI } from "@/data/raksa-bumi";

export function MenuGridRaksa() {
  return (
    <section id="menu-program" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <p className="na-mono text-[11px] uppercase tracking-[0.2em]" style={{ color: "var(--na-accent)" }}>Menu Program</p>
      <h2 className="na-display mt-2 text-[clamp(1.35rem,4vw,2.25rem)] leading-tight">Pilih Aksi yang Ingin Kamu Ikuti</h2>
      <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
        {RAKSA_BUMI.program.map((p) => (
          <Link key={p.id} href={`/raksa-bumi/${p.id}`} className="rb-menu-card group shadow-lg">
            <img src={p.foto} alt={p.fotoAlt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <div className="na-hero-scrim absolute inset-0" />
            <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
              <span className="na-mono text-[10px]" style={{ color: "var(--na-warm)" }}>{p.nomor}</span>
              <p className="na-display text-[clamp(0.95rem,2.6vw,1.15rem)] leading-tight" style={{ color: "var(--na-hero-ink)" }}>{p.namaSunda}</p>
              <p className="mt-1 line-clamp-2 text-[11px] sm:text-xs" style={{ color: "var(--na-hero-muted)" }}>{p.judul}</p>
            </div>
            <ArrowUpRight className="absolute right-3 top-3 h-5 w-5" style={{ color: "var(--na-hero-ink)" }} />
          </Link>
        ))}
      </div>
    </section>
  );
}

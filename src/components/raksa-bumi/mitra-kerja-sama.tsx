import { useState } from "react";
import { ArrowUpRight, Handshake, MessageCircle } from "lucide-react";
import { Link } from "@/lib/wouter";
import { JENIS_MITRA, MITRA_RAKSA_BUMI, mitraWaUrl, susunMitra, type JenisMitra } from "@/data/raksa-mitra";

const PIL: (JenisMitra | "semua")[] = ["semua", ...Object.keys(JENIS_MITRA) as JenisMitra[]];
const labelPil = (jenis: JenisMitra | "semua") => (jenis === "semua" ? "Semua" : JENIS_MITRA[jenis]);

export function MitraKerjaSamaRaksa() {
  const [jenis, setJenis] = useState<JenisMitra | "semua">("semua");
  const daftar = susunMitra(jenis);

  return (
    <section className="mt-8" aria-labelledby="mitra-home-title">
      <div className="flex flex-wrap items-end justify-between gap-3 px-1">
        <div>
          <p className="rb-section-kicker text-[10px]">Mitra & Kerja Sama</p>
          <h2 id="mitra-home-title" className="na-display text-lg">Bersama mereka kami bergerak</h2>
        </div>
        <Link href="/raksa-bumi/gabung" className="inline-flex items-center gap-1 text-xs font-bold" style={{ color: "var(--na-accent)" }}>
          Jalur kerja sama <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1" role="tablist" aria-label="Filter kategori mitra">
        {PIL.map((p) => (
          <button key={p} type="button" role="tab" aria-selected={jenis === p} data-aktif={jenis === p} onClick={() => setJenis(p)} className="na-pill shrink-0 rounded-full px-3 py-1.5 text-[11px] font-bold">
            {labelPil(p)}
          </button>
        ))}
      </div>

      {daftar.length === 0 ? (
        <p className="rb-card mt-3 rounded-2xl p-5 text-center text-sm" style={{ color: "var(--na-muted)" }}>Belum ada mitra pada kategori ini.</p>
      ) : (
        <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {daftar.map((mitra) => (
            <li key={mitra.id} className="rb-mitra-kartu rb-card flex items-start gap-3 rounded-2xl p-4">
              <span className="rb-mitra-logo" aria-hidden="true">{mitra.inisial}</span>
              <span className="min-w-0">
                <span className="rb-section-kicker block text-[10px]">{JENIS_MITRA[mitra.jenis]}</span>
                <span className="mt-0.5 block text-sm font-bold leading-snug">{mitra.nama}</span>
                <span className="rb-section-muted mt-1 block text-xs leading-snug">{mitra.peran}</span>
              </span>
            </li>
          ))}
        </ul>
      )}

      <div className="rb-mitra-open mt-4 p-5 sm:p-6">
        <div className="relative flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0">
            <span className="rb-mitra-pill"><Handshake className="h-3.5 w-3.5" />Open Collaboration</span>
            <p className="na-display mt-3 text-xl leading-tight sm:text-2xl">Pintu kerja sama masih terbuka</p>
            <p className="rb-section-muted mt-2 max-w-xl text-xs leading-relaxed sm:text-sm">
              Instansi, sekolah dan kampus, komunitas, serta usaha yang ingin menjalankan program lingkungan bersama kami — silakan hubungi tim.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <a href={mitraWaUrl()} target="_blank" rel="noopener noreferrer" className="na-btn-primary inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold">
              <MessageCircle className="h-4 w-4" /> Ajukan kerja sama
            </a>
            <Link href="/raksa-bumi/gabung" className="inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-bold" style={{ borderColor: "color-mix(in oklab, var(--na-warm) 55%, transparent)", color: "var(--na-warm)" }}>
              Lihat jalur <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>

      <p className="rb-section-muted mt-2 px-1 text-[11px]">Nama mitra di atas contoh sementara; daftar dan bentuk kerja sama dikonfirmasi tim.</p>
    </section>
  );
}

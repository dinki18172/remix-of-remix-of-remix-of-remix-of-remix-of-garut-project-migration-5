import { useState } from "react";
import { RAKSA_BUMI, type TitikBentangGarut } from "@/data/raksa-bumi";
import { Mountain, Waves } from "lucide-react";

export function PetaBentangGarut() {
  const [aktifId, setAktifId] = useState<TitikBentangGarut["id"]>("gunung");
  const aktif = RAKSA_BUMI.bentang.find((b) => b.id === aktifId) ?? RAKSA_BUMI.bentang[0];

  return (
    <section style={{ backgroundColor: "var(--na-forest)", color: "var(--na-forest-ink)" }}>
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="na-mono text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: "var(--na-warm)" }}>
              Peta Bentang Alam Garut
            </p>
            <h2 className="na-display mt-2 text-[clamp(1.35rem,4vw,2.25rem)] leading-tight">
              Satu Garis Aksi: Dari Puncak Gunung ke Pesisir Selatan
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-5 sm:text-sm" style={{ color: "var(--na-forest-muted)" }}>
            Ketuk setiap titik bentang alam untuk melihat tantangan nyata di Garut dan cara Raksa Bumi Garut merawatnya.
          </p>
        </div>

        <div className="mt-10 rounded-3xl border p-4 sm:p-6" style={{ borderColor: "var(--na-forest-border)", backgroundColor: "var(--na-forest-card)" }}>
          <svg viewBox="0 0 900 220" className="h-auto w-full" role="img" aria-label="Profil elevasi bentang alam Garut dari gunung hingga pesisir selatan">
            <defs>
              <linearGradient id="naSlopeFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="currentColor" stopOpacity="0.28" />
                <stop offset="100%" stopColor="currentColor" stopOpacity="0.02" />
              </linearGradient>
            </defs>
            <path
              d="M 20 190 L 65 88 L 110 44 L 185 95 L 250 118 L 345 112 L 450 132 L 560 128 L 680 152 L 790 162 L 880 168 L 880 205 L 20 205 Z"
              fill="url(#naSlopeFill)"
              style={{ color: "var(--na-warm)" }}
            />
            <path
              d="M 20 190 L 65 88 L 110 44 L 185 95 L 250 118 L 345 112 L 450 132 L 560 128 L 680 152 L 790 162 L 880 168"
              fill="none"
              stroke="var(--na-warm)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {RAKSA_BUMI.bentang.map((titik) => {
              const dipilih = titik.id === aktif.id;
              return (
                <g
                  key={titik.id}
                  onClick={() => setAktifId(titik.id)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label={`${titik.judul} (${titik.ketinggian})`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setAktifId(titik.id);
                    }
                  }}
                >
                  {dipilih && <circle cx={titik.x} cy={titik.y} r="16" fill="var(--na-warm)" opacity="0.25" />}
                  <circle
                    cx={titik.x}
                    cy={titik.y}
                    r={dipilih ? "8" : "6"}
                    fill={dipilih ? "var(--na-warm)" : "var(--na-forest)"}
                    stroke="var(--na-warm)"
                    strokeWidth="2.5"
                  />
                  <text
                    x={titik.x}
                    y={titik.y - 18}
                    textAnchor="middle"
                    fill="var(--na-forest-ink)"
                    fontSize="12"
                    fontWeight={dipilih ? "700" : "500"}
                  >
                    {titik.ketinggian}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {RAKSA_BUMI.bentang.map((titik) => {
              const dipilih = titik.id === aktif.id;
              return (
                <button
                  key={titik.id}
                  type="button"
                  onClick={() => setAktifId(titik.id)}
                  className="rounded-xl border px-3 py-2.5 text-left transition"
                  style={{
                    borderColor: dipilih ? "var(--na-warm)" : "var(--na-forest-border)",
                    backgroundColor: dipilih ? "color-mix(in oklab, var(--na-warm) 14%, transparent)" : "transparent",
                  }}
                >
                  <span className="na-mono block text-[10px] uppercase tracking-[0.14em]" style={{ color: "var(--na-warm)" }}>
                    {titik.ketinggian}
                  </span>
                  <span className="mt-0.5 block text-xs font-bold sm:text-sm">{titik.judul}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 grid gap-5 border-t pt-6 md:grid-cols-3" style={{ borderColor: "var(--na-forest-border)" }}>
            <div>
              <p className="na-mono inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em]" style={{ color: "var(--na-warm)" }}>
                {aktif.id === "pesisir" ? <Waves className="h-3.5 w-3.5" /> : <Mountain className="h-3.5 w-3.5" />}
                {aktif.wilayah}
              </p>
              <h3 className="na-display mt-2 text-2xl font-bold">{aktif.judul}</h3>
            </div>
            <div>
              <p className="na-mono text-[10px] uppercase tracking-[0.16em]" style={{ color: "var(--na-forest-muted)" }}>
                Tantangan di Lapangan
              </p>
              <p className="mt-1.5 text-sm leading-6" style={{ color: "var(--na-forest-muted)" }}>
                {aktif.tantangan}
              </p>
            </div>
            <div>
              <p className="na-mono text-[10px] uppercase tracking-[0.16em]" style={{ color: "var(--na-warm)" }}>
                Aksi Raksa Bumi Garut
              </p>
              <p className="mt-1.5 text-sm leading-6" style={{ color: "var(--na-forest-ink)" }}>
                {aktif.aksi}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
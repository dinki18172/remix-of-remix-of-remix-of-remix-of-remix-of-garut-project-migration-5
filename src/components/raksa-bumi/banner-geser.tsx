import { useEffect, useRef, useState } from "react";
import { Link } from "@/lib/wouter";
import { RAKSA_BUMI } from "@/data/raksa-bumi";
import { Button } from "@/components/ui/button";

type Slide = { foto: string; alt: string; label: string; judul: string; teks: string; href: string; tombol: string };

const SLIDES: Slide[] = [
  { foto: RAKSA_BUMI.heroFoto, alt: RAKSA_BUMI.heroAlt, label: RAKSA_BUMI.eyebrow, judul: RAKSA_BUMI.judulUtama, teks: `“${RAKSA_BUMI.semboyan}”`, href: "/raksa-bumi/program", tombol: "Lihat Program" },
  ...RAKSA_BUMI.program.map((p) => ({ foto: p.foto, alt: p.fotoAlt, label: `${p.nomor} · ${p.namaSunda}`, judul: p.judul, teks: p.lokasiGarut, href: `/raksa-bumi/${p.id}`, tombol: "Buka Program" })),
];

const N = SLIDES.length;
const posisi = (n: number, i: number) => {
  const d = (n - i + N) % N;
  return d === 0 ? "tengah" : d === 1 ? "kanan" : d === N - 1 ? "kiri" : "sembunyi";
};

/** Garut Beans banner composition with six environmental highlights. */
export function BannerGeserRaksa({ logo }: { logo: string }) {
  const [i, setI] = useState(0);
  const [jalan, setJalan] = useState(false);
  const awal = useRef(0);
  useEffect(() => { setJalan(!window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  useEffect(() => {
    if (!jalan) return;
    const id = setInterval(() => setI((n) => (n + 1) % N), 5000);
    return () => clearInterval(id);
  }, [jalan]);

  const geser = (d: number) => { setJalan(false); setI((n) => (n + d + N) % N); };
  const pilih = (n: number) => { setJalan(false); setI(n); };

  return (
    <section className="py-2" aria-roledescription="carousel" aria-label="Sorotan Raksa Bumi Garut">
      <div
        className="rb-deck"
        onPointerDown={(e) => { awal.current = e.clientX; setJalan(false); }}
        onPointerUp={(e) => { const d = e.clientX - awal.current; if (Math.abs(d) > 40) geser(d < 0 ? 1 : -1); }}
        onMouseEnter={() => setJalan(false)}
        onFocus={() => setJalan(false)}
      >
        {SLIDES.map((s, n) => {
          const p = posisi(n, i);
          return (
            <article key={n} data-pos={p} aria-roledescription="slide" aria-label={`${n + 1} dari ${N}`} aria-hidden={p === "sembunyi"} inert={p === "sembunyi"}
              className="rb-deck-card overflow-hidden rounded-2xl">
              <img src={s.foto} alt={s.alt} loading={n === 0 ? "eager" : "lazy"} className="absolute inset-0 h-full w-full object-cover" />
              <div className="na-hero-scrim absolute inset-0" />
              <div className="rb-banner-copy relative flex h-full flex-col items-start justify-end p-4 sm:p-5">
                <p className="rb-banner-label">{n === 0 ? "Raksa Bumi Garut" : s.label}</p>
                <h2 className="na-display rb-banner-heading">{s.judul}</h2>
                <p className="rb-banner-description">{s.teks}</p>
                <Button asChild variant="ghost" className="na-btn-light rb-banner-link"><Link href={s.href} tabIndex={p === "tengah" ? 0 : -1}>{s.tombol}</Link></Button>
              </div>
              {p !== "tengah" && p !== "sembunyi" && (
                <Button variant="ghost" type="button" onClick={() => pilih(n)} aria-label={`Tampilkan ${s.judul}`} className="rb-side-select absolute inset-0 z-10 h-full w-full cursor-pointer" />
              )}
            </article>
          );
        })}
        <Button variant="ghost" type="button" onClick={() => geser(-1)} aria-label="Slide sebelumnya" className="rb-deck-arrow" data-arah="kiri">‹</Button>
        <Button variant="ghost" type="button" onClick={() => geser(1)} aria-label="Slide berikutnya" className="rb-deck-arrow" data-arah="kanan">›</Button>
      </div>
      <div className="mt-3 flex items-center justify-center gap-1.5">
        {SLIDES.map((s, n) => (
          <Button variant="ghost" key={n} type="button" onClick={() => pilih(n)} aria-label={`Slide ${n + 1}`} aria-current={n === i} className="rb-dot-control" data-aktif={n === i}><span className="rb-dot rb-dot-terang" data-aktif={n === i} /></Button>
        ))}
      </div>
    </section>
  );
}

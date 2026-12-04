import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Lock, Maximize2, Minimize2 } from "lucide-react";
import { Link } from "@/lib/wouter";
import { Button } from "@/components/ui/button";
import { geserSlideProgram } from "@/data/program";
import { SLIDE_TAHUN_BARU, TAHUN_BARU_BUDAYA, WHATSAPP_SADULI_TAHUN_BARU, proposalTahunBaruWaUrl } from "@/data/tahun-baru-budaya";
import { SlideTahunBaru } from "./slides";

const TOTAL = SLIDE_TAHUN_BARU.length;

export default function TahunBaruBudayaDeck({ onKunci }: { onKunci: () => void }) {
  const [index, setIndex] = useState(0);
  const [layarPenuh, setLayarPenuh] = useState(false);
  const wadah = useRef<HTMLDivElement>(null);
  const sentuh = useRef<{ x: number; y: number } | null>(null);

  const geser = useCallback((arah: number) => setIndex((i) => geserSlideProgram(i, arah, TOTAL)), []);

  useEffect(() => {
    const ubah = () => setLayarPenuh(document.fullscreenElement === wadah.current);
    document.addEventListener("fullscreenchange", ubah);
    return () => document.removeEventListener("fullscreenchange", ubah);
  }, []);

  useEffect(() => {
    const tekan = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t?.closest("input,select,textarea")) return;
      if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") {
        e.preventDefault();
        geser(1);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        geser(-1);
      } else if (e.key === "Home") setIndex(0);
      else if (e.key === "End") setIndex(TOTAL - 1);
    };
    window.addEventListener("keydown", tekan);
    return () => window.removeEventListener("keydown", tekan);
  }, [geser]);

  const [layarSemu, setLayarSemu] = useState(false);
  const toggleLayarPenuh = () => {
    if (document.fullscreenElement) { void document.exitFullscreen(); return; }
    if (layarSemu) { setLayarSemu(false); return; }
    const el = wadah.current;
    if (el?.requestFullscreen) el.requestFullscreen().catch(() => setLayarSemu(true));
    else setLayarSemu(true);
  };
  useEffect(() => {
    if (!layarSemu) return;
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setLayarSemu(false); };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [layarSemu]);
  const modePenuh = layarPenuh || layarSemu;

  const slide = SLIDE_TAHUN_BARU[index];
  if (!slide) return null;

  return (
    <div ref={wadah} className={`tbb-deck psg-deck -mb-20 min-h-[100dvh] px-3 pb-4 pt-3 sm:px-6 lg:mb-0 ${layarSemu ? "psg-deck-penuh" : ""}`}>
      <div className="psg-chrome mx-auto mb-3 flex max-w-[1600px] items-center gap-2 sm:gap-3">
        <Link href="/program" className="inline-flex items-center gap-1 rounded-full border border-[var(--tbb-border)] px-3 py-2 text-xs font-semibold text-[var(--tbb-text)]/85 hover:bg-[var(--tbb-surface)]">
          <ChevronLeft className="h-4 w-4" /> Program
        </Link>
        <div className="min-w-0 flex-1">
          <p className="truncate font-psg-display text-sm font-bold text-[var(--tbb-gold)] sm:text-base">{TAHUN_BARU_BUDAYA.judul}</p>
          <p className="truncate text-[11px] text-[var(--tbb-muted)]">Konsep Pertunjukan · Hotel Harmoni Garut · Saduli Ragap Present</p>
        </div>
        {(
          <Button variant="ghost" type="button" aria-label="Layar penuh" title="Layar penuh" onClick={toggleLayarPenuh} className="inline-flex items-center gap-1.5 rounded-full border border-[var(--tbb-border)] px-3 py-2 text-xs font-semibold text-[var(--tbb-text)]">
            <Maximize2 className="h-4 w-4" />
            <span className="hidden sm:inline">Layar penuh</span>
          </Button>
        )}
        <Button variant="ghost" type="button" aria-label="Kunci konsep" title="Kunci konsep" onClick={onKunci} className="inline-flex items-center gap-1.5 rounded-full border border-[var(--tbb-border)] px-3 py-2 text-xs font-semibold text-[var(--tbb-text)]">
          <Lock className="h-4 w-4" /> <span className="hidden sm:inline">Kunci</span>
        </Button>
      </div>

      {modePenuh && (
          <Button variant="ghost" type="button" aria-label="Keluar layar penuh" title="Keluar layar penuh" style={{ position: "fixed", top: 16, right: 16, zIndex: 2147483600 }} onClick={toggleLayarPenuh} className="fixed right-4 top-4 z-[200] grid h-11 w-11 place-items-center rounded-full border border-[var(--tbb-gold)] bg-[var(--tbb-bg-deep)] p-0 text-[var(--tbb-gold)]">
              <Minimize2 className="h-4 w-4" />
            </Button>
      )}
      <div
        className="psg-stage tbb-stage"
        data-no-deer
        onTouchStart={(e) => {
          const t = e.touches[0];
          if (t) sentuh.current = { x: t.clientX, y: t.clientY };
        }}
        onTouchEnd={(e) => {
          const awal = sentuh.current;
          const t = e.changedTouches[0];
          sentuh.current = null;
          if (!awal || !t) return;
          const dx = t.clientX - awal.x;
          if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(t.clientY - awal.y)) geser(dx < 0 ? 1 : -1);
        }}
        onDoubleClick={toggleLayarPenuh}
        role="region"
        aria-roledescription="slide"
        aria-label={`Slide ${index + 1} dari ${TOTAL}: ${slide.judul}`}
      >
        <SlideTahunBaru id={slide.id} />
        {modePenuh && (
          <>
            <Button variant="ghost" type="button" aria-label="Slide sebelumnya" disabled={index === 0} onClick={() => geser(-1)} className="absolute inset-y-0 left-0 z-[60] h-full w-[15%] cursor-w-resize" />
            <Button variant="ghost" type="button" aria-label="Slide berikutnya" disabled={index === TOTAL - 1} onClick={() => geser(1)} className="absolute inset-y-0 right-0 z-[60] h-full w-[15%] cursor-e-resize" />
          </>
        )}
      </div>

      <div className="psg-chrome mx-auto mt-3 flex max-w-[1600px] items-center gap-2 sm:gap-3">
        <Button type="button" onClick={() => geser(-1)} disabled={index === 0} aria-label="Slide sebelumnya" title="Slide sebelumnya" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[var(--tbb-gold)] p-0 text-[var(--tbb-bg)] transition disabled:opacity-30">
          <ChevronLeft className="h-5 w-5" />
        </Button>
        <label className="sr-only" htmlFor="tbb-pilih-slide">Pilih slide</label>
        <select
          id="tbb-pilih-slide"
          value={index}
          onChange={(e) => setIndex(Number(e.target.value))}
          className="h-11 min-w-0 flex-1 truncate rounded-full border border-[var(--tbb-border)] bg-[var(--tbb-surface)] px-4 text-sm text-[var(--tbb-text)]"
        >
          {SLIDE_TAHUN_BARU.map((s, i) => (
            <option key={s.id} value={i}>
              {s.judul}
            </option>
          ))}
        </select>
        <Button type="button" onClick={() => geser(1)} disabled={index === TOTAL - 1} aria-label="Slide berikutnya" title="Slide berikutnya" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[var(--tbb-gold)] p-0 text-[var(--tbb-bg)] transition disabled:opacity-30">
          <ChevronRight className="h-5 w-5" />
        </Button>
      </div>
      {slide.id !== "penutup" && <div className="psg-chrome mx-auto mt-3 flex max-w-[1600px] justify-center">
        <Button asChild variant="link" className="h-auto text-sm text-[var(--tbb-gold)]">
          <a href={proposalTahunBaruWaUrl()} target="_blank" rel="noopener noreferrer">WhatsApp Saduli · {WHATSAPP_SADULI_TAHUN_BARU.nomor}</a>
        </Button>
      </div>}
    </div>
  );
}
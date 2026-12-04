import { Suspense, useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ChevronLeft, KeyRound, Loader2, Lock } from "lucide-react";
import { Layout } from "@/components/layout";
import { SEO } from "@/components/seo";
import { Button } from "@/components/ui/button";
import { Link } from "@/lib/wouter";
import { lazyWithRetry } from "@/lib/lazy-with-retry";
import { PENJELASAN_KONSEP_TAHUN_BARU, TAHUN_BARU_BUDAYA } from "@/data/tahun-baru-budaya";
import { bukaProposalProgram } from "@/lib/program-access.functions";

const TahunBaruDeck = lazyWithRetry(() => import("@/program/tahun-baru-budaya-garut/deck"));

export default function ProgramTahunBaruPage() {
  const [terbuka, setTerbuka] = useState(false);
  const [kode, setKode] = useState("");
  const [memeriksa, setMemeriksa] = useState(false);
  const [galat, setGalat] = useState("");
  const buka = useServerFn(bukaProposalProgram);

  async function kirim(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (memeriksa) return;
    if (!kode.trim()) { setGalat("Masukkan kata sandinya dulu."); return; }
    setMemeriksa(true);
    setGalat("");
    try {
      const hasil = await buka({ data: { program: TAHUN_BARU_BUDAYA.slug, kode } });
      if (hasil.ok) { setTerbuka(true); setKode(""); }
      else setGalat("Kata sandi salah. Coba lagi.");
    } catch {
      setGalat("Tidak bisa memeriksa kata sandi. Periksa koneksi lalu coba lagi.");
    } finally { setMemeriksa(false); }
  }

  function kunci() {
    if (document.fullscreenElement) void document.exitFullscreen();
    setTerbuka(false);
    setGalat("");
  }

  return (
    <Layout minimalChrome hideBottomNav>
      <SEO title={`${TAHUN_BARU_BUDAYA.judul} | ${TAHUN_BARU_BUDAYA.penyelenggara}`} description="Konsep pertunjukan Saduli Ragap Present di Hotel Harmoni Garut: 5 penari laki-laki, 7 perempuan, dan lima tarian Papua, Sumatera Barat, Bali, Jawa Tengah, Jawa Barat." path="/program/tahun-baru-budaya-garut" image={TAHUN_BARU_BUDAYA.sampul} noIndex />
      {terbuka ? (
        <Suspense fallback={<div className="tbb-deck grid min-h-[100dvh] place-items-center text-[var(--tbb-text)]">Membuka konsep…</div>}>
          <TahunBaruDeck onKunci={kunci} />
        </Suspense>
      ) : (
        <main className="tbb-deck psg-deck relative -mb-20 min-h-[100dvh] overflow-hidden lg:mb-0" data-no-deer>
          <img src={TAHUN_BARU_BUDAYA.sampul} alt="Pertunjukan budaya Nusantara" className="absolute inset-0 h-full w-full object-cover" />
          <div className="tbb-shade-content" />
          <div className="relative mx-auto flex min-h-[100dvh] max-w-5xl flex-col px-5 py-6 sm:px-8">
            <Button asChild variant="ghost" className="w-fit text-[var(--tbb-text)]"><Link href="/program"><ChevronLeft /> Program</Link></Button>
            <div className="flex-1 py-8 sm:py-14">
              <p className="text-sm font-semibold text-[var(--tbb-gold)]">{TAHUN_BARU_BUDAYA.mitra}</p>
              <h1 className="mt-3 max-w-3xl font-psg-display text-4xl font-black leading-tight text-[var(--tbb-text)] sm:text-5xl">{TAHUN_BARU_BUDAYA.judul}</h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--tbb-text)]">{TAHUN_BARU_BUDAYA.tagline}</p>
              <p className="mt-5 max-w-2xl text-sm leading-6 text-[var(--tbb-text)]/80">{PENJELASAN_KONSEP_TAHUN_BARU}</p>
              <p className="mt-4 text-sm text-[var(--tbb-gold)]">Rencana lokasi: Hotel Harmoni Garut · Konsep pertunjukan</p>
              <form onSubmit={kirim} className="mt-8 max-w-md rounded-lg border border-[var(--tbb-border)] bg-[var(--tbb-surface)] p-5 shadow-xl">
                <h2 className="flex items-center gap-2 text-lg font-bold text-[var(--tbb-text)]"><Lock className="h-4 w-4" /> Konsep terkunci</h2>
                <label htmlFor="tbb-kode" className="mt-4 block text-sm font-medium text-[var(--tbb-text)]">Kata sandi</label>
                <div className="mt-2 flex items-center gap-2 rounded-md border border-[var(--tbb-border)] px-3 text-[var(--tbb-gold)]">
                  <KeyRound className="h-4 w-4 shrink-0" />
                  <input id="tbb-kode" type="password" inputMode="numeric" autoComplete="off" maxLength={40} value={kode} onChange={(e) => setKode(e.target.value)} aria-invalid={!!galat} aria-describedby={galat ? "tbb-galat" : undefined} className="h-12 min-w-0 flex-1 bg-transparent text-lg text-[var(--tbb-text)] outline-none" />
                </div>
                {galat && <p id="tbb-galat" role="alert" className="mt-2 text-sm text-[var(--tbb-gold)]">{galat}</p>}
                <Button type="submit" disabled={memeriksa} className="mt-4 h-12 w-full border-[var(--tbb-gold)] bg-[var(--tbb-gold)] text-[var(--tbb-bg)]">{memeriksa ? <Loader2 className="animate-spin" /> : <Lock />}{memeriksa ? "Memeriksa…" : "Buka konsep"}</Button>
              </form>
            </div>
            <p className="pb-4 text-xs leading-5 text-[var(--tbb-text)]/75">{TAHUN_BARU_BUDAYA.statusUsulan}</p>
          </div>
        </main>
      )}
    </Layout>
  );
}

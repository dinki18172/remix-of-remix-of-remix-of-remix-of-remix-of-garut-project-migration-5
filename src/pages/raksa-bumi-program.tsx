import { ArrowLeft, ArrowUpRight, Check, MapPin, Sprout } from "lucide-react";
import { SEO } from "@/components/seo";
import { Link, useLocation } from "@/lib/wouter";
import { AppShellRaksa } from "@/components/raksa-bumi/app-shell";
import RaksaBumiMenuPage from "@/pages/raksa-bumi-menu";
import { cariHalamanRaksa } from "@/data/raksa-bumi-menu";
import { RAKSA_BUMI, raksaBumiProgramWaUrl } from "@/data/raksa-bumi";
import { DETAIL_PROGRAM } from "@/data/raksa-leuweung";
import raksaBumiLogo from "@/assets/raksa-bumi-logo.jpg";
import { RAKSA_DEFAULT_KEYWORDS, RAKSA_SITE_NAME, RAKSA_THEME_COLOR } from "@/lib/raksa-bumi-seo";

export default function RaksaBumiProgramPage() {
  const [lokasi] = useLocation();
  const program = lokasi.split("/")[2] ?? "";
  const p = RAKSA_BUMI.program.find((x) => x.id === program);
  const lain = RAKSA_BUMI.program.filter((x) => x.id !== program);
  if (cariHalamanRaksa(program)) return <RaksaBumiMenuPage key={program} halaman={program} />;

  return (
    <AppShellRaksa>
      <header className="sticky top-0 z-30 border-b backdrop-blur-md" style={{ borderColor: "var(--na-border)", backgroundColor: "color-mix(in oklab, var(--na-bg) 88%, transparent)" }}>
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link href="/raksa-bumi" className="inline-flex items-center gap-2 text-sm font-bold">
            <ArrowLeft className="h-4 w-4" />
            <img src={raksaBumiLogo} alt="" width={28} height={28} className="h-7 w-7 rounded-md object-cover" />
            {RAKSA_BUMI.nama}
          </Link>
        </div>
      </header>

      {!p ? (
        <main className="mx-auto max-w-xl px-4 py-24 text-center">
          <h1 className="na-display text-2xl">Program tidak ditemukan</h1>
          <Link href="/raksa-bumi" className="na-btn-primary mt-6 inline-flex rounded-full px-5 py-2.5 text-sm font-bold">Kembali ke Raksa Bumi</Link>
        </main>
      ) : (
        <main>
          <SEO
            siteName={RAKSA_SITE_NAME}
            themeColor={RAKSA_THEME_COLOR}
            title={`${p.namaSunda} — ${RAKSA_SITE_NAME}`}
            description={p.ringkas}
            keywords={`${p.namaSunda}, ${p.judul}, ${p.lokasiGarut}, ${RAKSA_DEFAULT_KEYWORDS}`}
            path={`/raksa-bumi/${p.id}`}
          />
          <section className="relative flex h-[min(62vh,520px)] min-h-[380px] items-end overflow-hidden">
            <img src={p.foto} alt={p.fotoAlt} className="absolute inset-0 h-full w-full object-cover" />
            <div className="na-hero-scrim absolute inset-0" />
            <div className="relative mx-auto w-full max-w-6xl px-4 pb-10 sm:px-6">
              <p className="na-mono text-[11px] uppercase tracking-[0.2em]" style={{ color: "var(--na-warm)" }}>Program Raksa Bumi</p>
              <h1 className="na-display mt-2 text-2xl uppercase leading-tight sm:text-3xl" style={{ color: "var(--na-hero-ink)" }}>{p.namaSunda}</h1>
              <p className="mt-2 text-sm font-semibold sm:text-base" style={{ color: "var(--na-hero-muted)" }}>{p.judul}</p>
            </div>
          </section>

          <section className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
            <div className="min-w-0">
              <p className="inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color: "var(--na-accent)" }}>
                <MapPin className="h-4 w-4 shrink-0" /> {p.lokasiGarut}
              </p>
              <p className="mt-4 text-sm leading-relaxed sm:text-base">{p.ringkas}</p>
              <h2 className="na-display mt-8 text-xl">Kegiatan</h2>
              <ul className="mt-3 space-y-2.5">
                {p.kegiatan.map((k) => (
                  <li key={k} className="flex items-start gap-2.5 text-sm"><Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--na-accent)" }} />{k}</li>
                ))}
              </ul>
            </div>
            <aside className="h-fit rounded-3xl border p-6" style={{ borderColor: "var(--na-border)" }}>
              <h2 className="na-display text-lg">Ikut atau Jadi Mitra</h2>
              <p className="mt-2 text-sm" style={{ color: "var(--na-muted)" }}>Terbuka untuk relawan, komunitas, sekolah, dan mitra CSR.</p>
              <a href={raksaBumiProgramWaUrl(p.namaSunda)} target="_blank" rel="noopener noreferrer" className="na-btn-primary mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold">
                Hubungi via WhatsApp <ArrowUpRight className="h-4 w-4" />
              </a>
            </aside>
          </section>

          {DETAIL_PROGRAM[p.id] && <DetailProgram L={DETAIL_PROGRAM[p.id]!} foto={p.foto} waUrl={raksaBumiProgramWaUrl(p.namaSunda)} />}

          <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
            <h2 className="na-display text-xl">Program Lainnya</h2>
            <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {lain.map((x) => (
                <Link key={x.id} href={`/raksa-bumi/${x.id}`} className="rb-menu-card shadow-md" >
                  <img src={x.foto} alt={x.fotoAlt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                  <div className="na-hero-scrim absolute inset-0" />
                  <p className="na-display absolute inset-x-0 bottom-0 p-3 text-sm" style={{ color: "var(--na-hero-ink)" }}>{x.namaSunda}</p>
                </Link>
              ))}
            </div>
          </section>
        </main>
      )}
    </AppShellRaksa>
  );
}

function DetailProgram({ L, foto, waUrl }: { L: (typeof DETAIL_PROGRAM)[string]; foto: string; waUrl: string }) {
  return <div className="mx-auto max-w-6xl space-y-14 px-4 pb-16 sm:px-6">
    <blockquote className="rb-cerita relative overflow-hidden rounded-3xl p-6 sm:p-10">
      <img src={foto} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" loading="lazy" />
      <div className="relative max-w-2xl">
        <p className="na-display text-[clamp(1.25rem,4.5vw,2rem)] leading-snug" style={{ color: "var(--na-forest-ink)" }}>“{L.kutipan}”</p>
        <p className="mt-3 text-sm" style={{ color: "var(--na-forest-muted)" }}>{L.artiKutipan}</p>
      </div>
    </blockquote>

    <section>
      <h2 className="na-display text-xl">{L.judulAlasan}</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        {L.alasan.map(({ Icon, judul, isi }) => <div key={judul} className="rb-card rounded-2xl p-5"><span className="rb-ikon-bulat"><Icon className="h-5 w-5" /></span><h3 className="mt-4 text-base font-bold">{judul}</h3><p className="mt-1 text-sm leading-relaxed" style={{ color: "var(--na-muted)" }}>{isi}</p></div>)}
      </div>
    </section>

    <section>
      <h2 className="na-display text-xl">{L.judulFokus}</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        {L.fokus.map((b) => <div key={b.nama} className="relative overflow-hidden rounded-2xl border p-5" style={{ borderColor: "var(--na-border)", background: "linear-gradient(160deg, color-mix(in oklab, var(--na-accent) 10%, transparent), transparent 60%)" }}>
          <Sprout className="absolute -right-3 -top-3 h-20 w-20 opacity-10" />
          <h3 className="text-lg font-bold">{b.nama}</h3><p className="text-xs italic" style={{ color: "var(--na-accent)" }}>{b.sub}</p>
          <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--na-muted)" }}>{b.peran}</p>
        </div>)}
      </div>
    </section>

    <section className="grid gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      <div>
        <h2 className="na-display text-xl">{L.judulAlur}</h2>
        <ol className="mt-5 space-y-0">
          {L.alur.map((a) => <li key={a.judul} className="relative border-l-2 pb-6 pl-6 last:pb-0" style={{ borderColor: "var(--na-accent)" }}>
            <span className="absolute -left-[7px] top-1 h-3 w-3 rounded-full" style={{ background: "var(--na-accent)" }} />
            <h3 className="text-base font-bold">{a.judul}</h3><p className="mt-1 text-sm leading-relaxed" style={{ color: "var(--na-muted)" }}>{a.isi}</p>
          </li>)}
        </ol>
      </div>
      <div className="h-fit rounded-3xl border p-6" style={{ borderColor: "var(--na-border)" }}>
        <h2 className="text-base font-bold">Yang perlu dibawa</h2>
        <ul className="mt-3 space-y-2">{L.bawa.map((x) => <li key={x} className="flex items-start gap-2 text-sm"><Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--na-accent)" }} />{x}</li>)}</ul>
        <p className="mt-4 text-xs" style={{ color: "var(--na-muted)" }}>{L.catatanBawa}</p>
      </div>
    </section>

    <section>
      <h2 className="na-display text-xl">Pilih cara ikut</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        {L.jalur.map(({ Icon, judul, isi }) => <a key={judul} href={waUrl} target="_blank" rel="noopener noreferrer" className="rb-card group flex flex-col rounded-2xl p-5">
          <span className="rb-ikon-bulat"><Icon className="h-5 w-5" /></span><h3 className="mt-4 text-base font-bold">{judul}</h3><p className="mt-1 flex-1 text-sm leading-relaxed" style={{ color: "var(--na-muted)" }}>{isi}</p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold" style={{ color: "var(--na-accent)" }}>Tanya via WhatsApp <ArrowUpRight className="h-4 w-4" /></span>
        </a>)}
      </div>
    </section>
  </div>;
}

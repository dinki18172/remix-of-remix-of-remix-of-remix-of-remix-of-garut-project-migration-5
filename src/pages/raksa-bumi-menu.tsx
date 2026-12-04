import { useState } from "react";
import { ArrowLeft, ArrowUpRight, HandHeart, MapPin, Sprout, Users } from "lucide-react";
import { Link } from "@/lib/wouter";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/seo";
import { AppShellRaksa, KepalaHalaman } from "@/components/raksa-bumi/app-shell";
import { PetaBentangGarut } from "@/components/raksa-bumi/peta-bentang-garut";
import { SimulasiAksiGarut } from "@/components/raksa-bumi/simulasi-aksi";
import { RAKSA_BUMI, ZONA_FILTER, filterProgramGarut, raksaBumiConsultUrl, type ZonaGarut } from "@/data/raksa-bumi";
import { cariHalamanRaksa } from "@/data/raksa-bumi-menu";
import logo from "@/assets/raksa-bumi-logo.jpg";
import { PetaTitikSampah } from "@/components/raksa-bumi/peta-titik-sampah";
import { ProdukDaurUlang } from "@/components/raksa-bumi/produk-daur-ulang";
import { JualSampahRaksa } from "@/components/raksa-bumi/jual-sampah";
import { PahlawanBumi } from "@/components/raksa-bumi/pahlawan-bumi";
import { JadwalKegiatanRaksa } from "@/components/raksa-bumi/jadwal-kegiatan";
import { RAKSA_DEFAULT_KEYWORDS, RAKSA_SITE_NAME, RAKSA_THEME_COLOR } from "@/lib/raksa-bumi-seo";

export default function RaksaBumiMenuPage({ halaman }: { halaman: string }) {
  const [zona, setZona] = useState<ZonaGarut>("semua");
  const info = cariHalamanRaksa(halaman);
  if (!info) return null;
  return (
    <AppShellRaksa>
      <SEO
        siteName={RAKSA_SITE_NAME}
        themeColor={RAKSA_THEME_COLOR}
        title={`${info.judul} — ${RAKSA_SITE_NAME}`}
        description={info.deskripsi}
        keywords={`${info.judul}, ${RAKSA_DEFAULT_KEYWORDS}`}
        path={`/raksa-bumi/${halaman}`}
      />
      <header data-no-deer={halaman === "pahlawan-bumi" ? true : undefined} className="rb-section-header">
        <Button asChild variant="ghost" size="icon"><Link href="/raksa-bumi" aria-label="Kembali ke beranda Raksa Bumi"><ArrowLeft /></Link></Button>
        <Link href="/raksa-bumi" className="flex items-center gap-2 text-sm font-bold"><img src={logo} width={36} height={36} className="rounded-md" alt="Logo Raksa Bumi Garut" />Raksa Bumi Garut</Link>
      </header>
      <div data-no-deer={halaman === "pahlawan-bumi" ? true : undefined}><KepalaHalaman judul={info.judul} label="Raksa Bumi Garut" /></div>
      {halaman === "jual-sampah" && <JualSampahRaksa />}
      {halaman === "pahlawan-bumi" && <PahlawanBumi />}
      {halaman === "titik-sampah" && <PetaTitikSampah />}
      {halaman === "produk" && <ProdukDaurUlang />}
      {halaman === "jadwal" && <JadwalKegiatanRaksa />}

      {halaman === "program" && <main>
        <div className="mb-5 flex flex-wrap gap-2" aria-label="Wilayah program">
          {ZONA_FILTER.map((z) => <Button key={z.id} variant="ghost" className="na-pill text-xs" data-aktif={zona === z.id} aria-pressed={zona === z.id} onClick={() => setZona(z.id)}>{z.label}</Button>)}
        </div>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filterProgramGarut(zona).map((p) => <Link key={p.id} href={`/raksa-bumi/${p.id}`} className="rb-card overflow-hidden rounded-lg">
            <img src={p.foto} alt={p.fotoAlt} className="aspect-video w-full object-cover" loading="lazy" />
            <div className="p-5"><p className="rb-section-kicker">{p.namaSunda}</p><h2 className="na-display mt-2 text-lg">{p.judul}</h2><p className="rb-section-muted mt-3 text-sm leading-relaxed">{p.ringkas}</p><p className="rb-section-kicker mt-4 flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0" />{p.lokasiGarut}</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-bold">Buka program<ArrowUpRight className="h-4 w-4" /></span></div>
          </Link>)}
        </div>
      </main>}

      {halaman === "peta" && <main className="rb-section-content"><PetaBentangGarut /><div className="mt-6"><Button asChild className="na-btn-primary"><Link href="/raksa-bumi/program">Lihat program di wilayah ini<ArrowUpRight /></Link></Button></div></main>}
      {halaman === "rancang" && <main className="rb-section-content"><SimulasiAksiGarut /></main>}

      {halaman === "gabung" && <main>
        <p className="rb-section-muted mb-6 max-w-2xl text-sm leading-relaxed">Satu tujuan, banyak cara untuk ikut merawat alam Garut.</p>
        <div className="grid gap-5 lg:grid-cols-3">
          {RAKSA_BUMI.kolaborasi.map((k, i) => {
            const Icon = [HandHeart, Sprout, Users][i] ?? HandHeart;
            return <section key={k.id} className="rb-card flex flex-col rounded-lg p-6"><span className="rb-ikon-bulat"><Icon className="h-5 w-5" /></span><h2 className="na-display mt-5 text-lg">{k.judul}</h2><p className="rb-section-muted mb-6 mt-3 flex-1 text-sm leading-relaxed">{k.ringkas}</p><Button asChild className="na-btn-primary"><a href={raksaBumiConsultUrl(k.id)} target="_blank" rel="noopener noreferrer">{k.aksi}<ArrowUpRight /></a></Button></section>;
          })}
        </div>
      </main>}

      {halaman === "tentang" && <main>
        <section className="rb-about-cover relative overflow-hidden rounded-lg">
          <img src={RAKSA_BUMI.heroFoto} alt={RAKSA_BUMI.heroAlt} className="absolute inset-0 h-full w-full object-cover" />
          <div className="na-hero-scrim absolute inset-0" />
          <div className="relative max-w-2xl px-6 py-12 sm:px-10"><img src={logo} alt="Logo Raksa Bumi Garut" width={88} height={88} className="rounded-lg" /><h2 className="na-display mt-6 text-xl sm:text-2xl">{RAKSA_BUMI.semboyan}</h2><p className="mt-4 text-sm leading-relaxed">{RAKSA_BUMI.subjudul}</p></div>
        </section>
        <section className="py-8"><h2 className="na-display text-xl">Dari hulu sampai hilir</h2><div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{RAKSA_BUMI.bentang.map((b) => <div key={b.id}><p className="rb-section-kicker">{b.wilayah}</p><h3 className="mt-2 text-base font-bold">{b.judul}</h3><p className="rb-section-muted mt-2 text-sm leading-relaxed">{b.aksi}</p></div>)}</div></section>
        <Button asChild className="na-btn-primary"><Link href="/raksa-bumi/gabung">Jadi bagian dari gerakan<ArrowUpRight /></Link></Button>
      </main>}
    </AppShellRaksa>
  );
}
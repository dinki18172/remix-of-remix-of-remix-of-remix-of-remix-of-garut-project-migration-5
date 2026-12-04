import { useState } from "react";
import { ArrowUpRight, CalendarDays, Droplets, Footprints, HandHeart, Info, Leaf, Map, MapPin, MapPinned, MessageCircle, Recycle, Search, Camera, ShoppingBag, Sprout, Trees, Users, Waves, type LucideIcon } from "lucide-react";
import { SEO } from "@/components/seo";
import { PembukaRaksa } from "@/components/raksa-bumi/pembuka-raksa";
import { AppShellRaksa } from "@/components/raksa-bumi/app-shell";
import { BannerGeserRaksa } from "@/components/raksa-bumi/banner-geser";
import { RAKSA_BUMI, ZONA_FILTER, filterProgramGarut, raksaBumiConsultUrl, type ZonaGarut } from "@/data/raksa-bumi";
import { Link, navigate } from "@/lib/wouter";
import raksaBumiLogo from "@/assets/raksa-bumi-logo.jpg";
import raksaPelajarPoster from "@/assets/raksa-pelajar-poster.webp";
import { KartuPahlawanBumi } from "@/components/raksa-bumi/pahlawan-bumi";
import { RingkasanJadwalRaksa } from "@/components/raksa-bumi/jadwal-kegiatan";
import { MenuPaginatedRaksa } from "@/components/raksa-bumi/menu-paginated";
import { KalenderSampahRaksa } from "@/components/raksa-bumi/kalender-sampah";
import { PRODUK_DAUR_ULANG, beliProdukWaUrl, labelHargaProduk } from "@/data/raksa-produk";
import { MitraKerjaSamaRaksa } from "@/components/raksa-bumi/mitra-kerja-sama";
import { RAKSA_DEFAULT_KEYWORDS, RAKSA_SITE_NAME, RAKSA_THEME_COLOR } from "@/lib/raksa-bumi-seo";

const MENU: { href: string; label: string; Icon: LucideIcon }[] = [
  { href: "/donasi-bibit", label: "Donasi Bibit", Icon: HandHeart },
  { href: "/raksa-bumi/raksa-leuweung", label: "Leuweung", Icon: Trees },
  { href: "/raksa-bumi/raksa-cai", label: "Cai", Icon: Droplets },
  { href: "/raksa-bumi/raksa-basisir", label: "Basisir", Icon: Waves },
  { href: "/raksa-bumi/raksa-runtah", label: "Runtah", Icon: Recycle },
  { href: "/raksa-bumi/jual-sampah", label: "Jual Sampah", Icon: Recycle },
  { href: "/raksa-bumi/titik-sampah", label: "Titik Sampah", Icon: MapPinned },
  { href: "/raksa-bumi/produk", label: "Produk", Icon: ShoppingBag },
  { href: "/raksa-bumi/jejak-plogging", label: "Plogging", Icon: Footprints },
  { href: "/raksa-bumi/program", label: "Program", Icon: Leaf },
  { href: "/raksa-bumi/peta", label: "Peta", Icon: Map },
  { href: "/raksa-bumi/rancang", label: "Rancang", Icon: Sprout },
  { href: "/raksa-bumi/gabung", label: "Gabung", Icon: HandHeart },
  { href: "/raksa-bumi/pahlawan-bumi", label: "Pahlawan Bumi", Icon: Users },
  { href: "/raksa-bumi/jadwal", label: "Jadwal", Icon: CalendarDays },
  { href: "/raksa-bumi/tentang", label: "Tentang", Icon: Info },
];

export default function RaksaBumiPage() {
  const [cari, setCari] = useState("");
  const [zona, setZona] = useState<ZonaGarut>("semua");
  const hasil = filterProgramGarut(zona).filter((p) =>
    `${p.namaSunda} ${p.judul} ${p.lokasiGarut}`.toLowerCase().includes(cari.trim().toLowerCase()),
  );

  return (
    <AppShellRaksa>
      <SEO
        siteName={RAKSA_SITE_NAME}
        themeColor={RAKSA_THEME_COLOR}
        title="Raksa Bumi Garut — Gerakan Lingkungan & Aksi Hijau Garut"
        description={RAKSA_BUMI.subjudul}
        keywords={RAKSA_DEFAULT_KEYWORDS}
        path="/raksa-bumi"
      />
      <PembukaRaksa logo={raksaBumiLogo} />

      {/* Sampul bermerek: bentuk sama dengan sampul Garut Beans, tanpa blok warna di atas gambar */}
      <section className="rb-hero -mx-3.5 -mt-3 sm:-mx-6 lg:-mx-10 lg:-mt-5">
        <img src={raksaPelajarPoster} alt="Ilustrasi pelajar SMA Garut memilah sampah ke tempat daur ulang, membersihkan halaman sekolah, dan membuat kerajinan dari botol serta kardus bekas" width={1600} height={900} fetchPriority="high" className="rb-hero-img" />
        <div className="rb-hero-brand">
          <img src={raksaBumiLogo} alt="Logo Raksa Bumi Garut" width={56} height={56} className="rb-hero-logo" />
          <h1 className="sr-only">Raksa Bumi Garut</h1>
        </div>
        <div className="rb-hero-aksi">
          <div className="flex flex-wrap gap-2">
            <Link href="/raksa-bumi/program" className="rb-hero-btn rb-hero-btn-isi">Mulai aksi <ArrowUpRight className="h-3.5 w-3.5" /></Link>
            <Link href="/raksa-bumi/jual-sampah" className="rb-hero-btn rb-hero-btn-kaca"><Recycle className="h-3.5 w-3.5" />Jual sampah</Link>
            <Link href="/donasi-bibit" className="rb-hero-btn rb-hero-btn-kaca"><HandHeart className="h-3.5 w-3.5" />Donasi bibit</Link>
          </div>
        </div>
      </section>

      <div>
      {/* Pencarian */}
      <label className="rb-search mt-4 flex items-center gap-3 rounded-2xl px-4 py-3">
        <Search className="h-5 w-5 shrink-0" style={{ color: "var(--na-warm)" }} />
        <span className="sr-only">Cari program</span>
        <input
          value={cari}
          onChange={(e) => setCari(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") document.getElementById("program-slider")?.scrollIntoView({ behavior: "smooth" }); }}
          placeholder="Cari program, lokasi, atau aksi"
          className="min-w-0 flex-1 bg-transparent text-sm outline-hidden placeholder:opacity-75"
          style={{ color: "var(--na-forest-ink)" }}
        />
      </label>

      {/* Kartu relawan */}
      <section className="rb-card mt-4 rounded-3xl p-4">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <span className="rb-ikon-bulat"><Users className="h-5 w-5" /></span>
            <div className="min-w-0">
              <p className="na-mono text-[9px] uppercase tracking-[0.15em]" style={{ color: "var(--na-muted)" }}>Raksa Bumi Relawan</p>
              <p className="truncate text-sm font-bold">Gerakan Warga Garut</p>
            </div>
          </div>
          <div className="rb-poin rounded-2xl px-3 py-2 text-right">
            <p className="na-mono text-[9px] uppercase" style={{ color: "var(--na-accent)" }}>Program aktif</p>
            <p className="na-display text-xl leading-none">{RAKSA_BUMI.program.length}</p>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-3 rounded-2xl border p-3" style={{ borderColor: "var(--na-border)" }}>
          <span className="rb-ikon-bulat"><MapPin className="h-4 w-4" /></span>
          <div className="min-w-0">
            <p className="na-mono text-[9px] uppercase tracking-[0.15em]" style={{ color: "var(--na-muted)" }}>Wilayah aksi</p>
            <p className="truncate text-sm font-bold">Hulu · Sungai · Pesisir Selatan</p>
          </div>
        </div>
        <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1" role="tablist" aria-label="Filter wilayah">
          {ZONA_FILTER.map((z) => (
            <button key={z.id} type="button" role="tab" aria-selected={zona === z.id} data-aktif={zona === z.id} onClick={() => setZona(z.id)} className="na-pill shrink-0 rounded-full px-3 py-1.5 text-[11px] font-bold">
              {z.label}
            </button>
          ))}
        </div>
      </section>
      </div>

      {/* Banner geser */}
      <div className="mt-4">
        <BannerGeserRaksa logo={raksaBumiLogo} />
      </div>

      {/* Menu grid */}
      <MenuPaginatedRaksa items={MENU} />

      {/* Sorotan Donasi Bibit */}
      <Link href="/donasi-bibit" className="rb-card mt-7 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-3xl p-4">
        <span className="rb-ikon-bulat"><HandHeart className="h-5 w-5" /></span>
        <span className="min-w-0">
          <span className="na-mono block text-[9px] uppercase tracking-[0.15em]" style={{ color: "var(--na-accent)" }}>Program unggulan · Donasi Bibit</span>
          <span className="block text-sm font-bold">Donasi bibit apa saja, berapa saja</span>
          <span className="block text-xs" style={{ color: "var(--na-muted)" }}>Disalurkan ke Dinas Lingkungan Hidup · sertifikat · progres tanam</span>
        </span>
        <ArrowUpRight className="h-5 w-5 shrink-0" style={{ color: "var(--na-accent)" }} />
      </Link>

      <section className="mt-7" aria-labelledby="produk-home-title">
        <div className="flex flex-wrap items-center justify-between gap-3 px-1">
          <h2 id="produk-home-title" className="na-display text-lg">Produk daur ulang</h2>
          <Link href="/raksa-bumi/produk" className="inline-flex items-center gap-1 text-xs font-bold">
            Lihat semua <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <ul className="mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3 lg:gap-4" aria-label="Pilihan produk daur ulang">
          {PRODUK_DAUR_ULANG.map((produk) => (
            <li key={produk.id} className="rb-card flex w-[68%] shrink-0 snap-start flex-col overflow-hidden rounded-lg sm:w-[38%] lg:w-[26%] xl:w-[22%]">
              <Link href="/raksa-bumi/produk" aria-label={`Lihat ${produk.nama}`}>
                <img src={produk.foto} alt={produk.fotoAlt} width={800} height={800} loading="lazy" className="aspect-square w-full object-cover" />
              </Link>
              <div className="flex flex-1 flex-col p-3">
                <p className="rb-section-kicker text-[10px]">Dari {produk.bahan}</p>
                <h3 className="mt-1 flex-1 text-sm font-bold leading-snug">{produk.nama}</h3>
                <p className="rb-section-muted mt-2 line-clamp-3 text-[11px] leading-snug"><span className="font-bold">Tahu tidak?</span> {produk.fakta}</p>
                <p className="rb-section-muted mt-2 text-xs">{labelHargaProduk(produk.hargaRp)}</p>
                <a href={beliProdukWaUrl(produk, 1)} target="_blank" rel="noopener noreferrer" aria-label={`Beli ${produk.nama} via WhatsApp`} className="na-btn-primary mt-3 inline-flex items-center justify-center gap-2 rounded-full px-3 py-2 text-xs font-bold">
                  <MessageCircle className="h-4 w-4" /> Beli via WA
                </a>
              </div>
            </li>
          ))}
        </ul>
        <p className="rb-section-muted mt-1 px-1 text-xs">Foto contoh; harga dan ketersediaan dikonfirmasi tim.</p>
      </section>

      <KalenderSampahRaksa />

      <div className="mt-7"><KartuPahlawanBumi /></div>
      <RingkasanJadwalRaksa />

      {/* Sorotan Jual Sampah + AI */}
      <Link href="/raksa-bumi/jual-sampah" className="rb-card mt-7 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-3xl p-4">
        <span className="rb-ikon-bulat"><Camera className="h-5 w-5" /></span>
        <span className="min-w-0">
          <span className="na-mono block text-[9px] uppercase tracking-[0.15em]" style={{ color: "var(--na-accent)" }}>Baru · Jual Sampah</span>
          <span className="block text-sm font-bold">Foto sampahmu, kami bantu pilah</span>
          <span className="block text-xs" style={{ color: "var(--na-muted)" }}>Saran kategori daur ulang & cara menyiapkannya</span>
        </span>
        <ArrowUpRight className="h-5 w-5 shrink-0" style={{ color: "var(--na-accent)" }} />
      </Link>

      {/* Bentang hulu ke hilir */}
      <section className="mt-7">
        <div className="flex items-end justify-between px-1">
          <h2 className="na-display text-lg">Dari hulu sampai hilir</h2>
          <Link href="/raksa-bumi/peta" className="text-xs font-bold" style={{ color: "var(--na-accent)" }}>Buka peta</Link>
        </div>
        <ol className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {RAKSA_BUMI.bentang.map((b) => (
            <li key={b.id} className="rb-card relative rounded-2xl p-4">
              <p className="na-mono text-[9px] uppercase tracking-[0.15em]" style={{ color: "var(--na-accent)" }}>{b.wilayah}</p>
              <p className="mt-1 text-sm font-bold">{b.judul}</p>
              <p className="mt-1 text-xs leading-relaxed" style={{ color: "var(--na-muted)" }}>{b.aksi}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Kartu cerita */}
      <section className="rb-cerita relative mt-7 overflow-hidden rounded-3xl p-5">
        <img src="/media/raksa-bumi/aksi-sungai-bersih.webp" alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" loading="lazy" />
        <div className="relative">
          <span className="rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em]" style={{ borderColor: "var(--na-warm)", color: "var(--na-warm)" }}>Asal Gerakan</span>
          <p className="na-mono mt-10 text-[10px] uppercase tracking-[0.2em]" style={{ color: "var(--na-forest-muted)" }}>Cerita dari lereng Garut</p>
          <h2 className="na-display mt-1 text-[clamp(1.3rem,5vw,1.6rem)] leading-tight" style={{ color: "var(--na-forest-ink)" }}>“{RAKSA_BUMI.semboyan}”</h2>
          <p className="mt-2 text-xs leading-relaxed" style={{ color: "var(--na-forest-muted)" }}>{RAKSA_BUMI.subjudul}</p>
          <Link href="/raksa-bumi/tentang" className="mt-4 inline-flex items-center gap-1 text-xs font-bold" style={{ color: "var(--na-warm)" }}>
            Kenali Raksa Bumi <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      {/* Kartu ajakan ganda (seperti kupon) */}
      <div className="mt-4 grid grid-cols-2 gap-3 lg:gap-4">
        <a href={raksaBumiConsultUrl()} target="_blank" rel="noopener noreferrer" className="rb-kupon rb-kupon-a rounded-2xl p-4">
          <p className="na-mono text-[9px] uppercase tracking-[0.15em] opacity-80">Relawan</p>
          <p className="na-display mt-1 text-2xl leading-none" style={{ color: "var(--na-warm)" }}>Ikut</p>
          <p className="mt-1 text-xs font-bold">Turun langsung</p>
          <p className="text-[10px] opacity-75">Daftar via WhatsApp</p>
        </a>
        <Link href="/raksa-bumi/gabung" className="rb-kupon rb-kupon-b rounded-2xl p-4">
          <p className="na-mono text-[9px] uppercase tracking-[0.15em] opacity-80">Mitra & CSR</p>
          <p className="na-display mt-1 text-2xl leading-none" style={{ color: "var(--na-warm)" }}>Kolab</p>
          <p className="mt-1 text-xs font-bold">Program bersama</p>
          <p className="text-[10px] opacity-75">Lihat jalur kerja sama</p>
        </Link>
      </div>

      {/* Geser program */}
      <section id="program-slider" className="mt-8">
        <div className="flex items-end justify-between px-1">
          <h2 className="na-display text-lg">Untuk aksi pertamamu</h2>
          <Link href="/raksa-bumi/program" className="text-xs font-bold" style={{ color: "var(--na-accent)" }}>Lihat semua</Link>
        </div>
        {hasil.length === 0 ? (
          <p className="mt-4 rounded-2xl border p-5 text-center text-sm" style={{ borderColor: "var(--na-border)", color: "var(--na-muted)" }}>Tidak ada program yang cocok.</p>
        ) : (
          <div className="-mx-3.5 mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto px-3.5 pb-3 sm:-mx-6 sm:px-6 lg:-mx-10 lg:gap-4 lg:px-10">
            {hasil.map((p) => (
              <button key={p.id} type="button" onClick={() => navigate(`/raksa-bumi/${p.id}`)} className="rb-card w-[72%] shrink-0 snap-center sm:w-[44%] lg:w-[31%] xl:w-[23%] overflow-hidden rounded-3xl text-left">
                <img src={p.foto} alt={p.fotoAlt} loading="lazy" className="h-40 w-full object-cover" />
                <div className="p-4">
                  <p className="na-mono text-[9px] uppercase tracking-[0.15em]" style={{ color: "var(--na-accent)" }}>{p.lokasiGarut}</p>
                  <p className="na-display mt-1 text-base">{p.namaSunda}</p>
                  <p className="mt-0.5 line-clamp-2 text-xs" style={{ color: "var(--na-muted)" }}>{p.judul}</p>
                  <span className="na-btn-primary mt-3 flex w-full justify-center rounded-full py-2.5 text-xs font-bold">Lihat Program</span>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      <section className="rb-card mt-6 flex items-center gap-3 rounded-3xl p-4">
        <span className="rb-ikon-bulat"><CalendarDays className="h-5 w-5" /></span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold">Rancang aksi untuk timmu</p>
          <p className="text-xs" style={{ color: "var(--na-muted)" }}>Pilih program dan jumlah peserta.</p>
        </div>
        <Link href="/raksa-bumi/rancang" className="na-btn-primary shrink-0 rounded-full px-4 py-2 text-xs font-bold">Mulai</Link>
      </section>

      {/* Mitra & kerja sama */}
      <MitraKerjaSamaRaksa />

    </AppShellRaksa>
  );
}

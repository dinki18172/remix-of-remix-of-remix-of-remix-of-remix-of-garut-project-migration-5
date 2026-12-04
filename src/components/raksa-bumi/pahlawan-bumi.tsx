import { ArrowUpRight, Camera, Check, HandHeart, Recycle, Sprout } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@/lib/wouter";
import { PAHLAWAN_BUMI as P, CONTOH_PAHLAWAN_BUMI } from "@/data/pahlawan-bumi";
import { raksaBumiProgramWaUrl } from "@/data/raksa-bumi";
import logo from "@/assets/raksa-bumi-logo.jpg";

export function KartuPahlawanBumi() {
  return <section data-no-deer className="rb-volunteer-people" aria-label="Pahlawan Bumi">
    <header className="mb-3 flex items-center justify-between gap-3">
      <div className="flex min-w-0 items-center gap-2.5">
        <img src={logo} alt="" width={36} height={36} className="shrink-0 rounded-md" />
        <div><p className="rb-section-kicker text-[11px]">Relawan Raksa Bumi</p><h2 className="text-lg font-bold">{P.nama}</h2></div>
      </div>
      <Button asChild variant="ghost" size="sm" className="rb-section-kicker shrink-0"><Link href="/raksa-bumi/pahlawan-bumi">Lihat semua<ArrowUpRight className="h-4 w-4" /></Link></Button>
    </header>
    <div className="rb-volunteer-strip" tabIndex={0} aria-label="Foto dan nama Pahlawan Bumi">
      {CONTOH_PAHLAWAN_BUMI.map((orang) => <Link key={orang.nama} href="/raksa-bumi/pahlawan-bumi" className="rb-volunteer-card rb-volunteer-person group rounded-lg" aria-label={`Kenali Pahlawan Bumi — ${orang.nama}`}>
        <img src={orang.foto} alt={`Potret ilustrasi ${orang.nama}`} width={240} height={320} loading="lazy" className="aspect-[3/4] w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]" />
        <p className="relative px-2 py-2 text-center text-xs font-semibold">{orang.nama}</p>
      </Link>)}
    </div>
    <p className="rb-section-muted mt-2 text-[11px]">Foto ilustrasi · nama contoh sementara</p>
  </section>;
}

export function PahlawanBumi() {
  return <main data-no-deer>
    <section className="rb-volunteer-cover relative -mx-3.5 overflow-hidden sm:-mx-6 lg:-mx-10">
      <img src={P.foto} alt={P.fotoAlt} width={1536} height={1024} className="h-[420px] w-full object-cover sm:h-[480px]" />
      <div className="na-hero-scrim absolute inset-0" />
      <div className="rb-volunteer-cover-copy absolute inset-x-0 bottom-0 mx-auto max-w-6xl p-6 sm:p-10">
        <p className="rb-volunteer-cover-label flex items-center gap-2 text-sm font-semibold"><HandHeart className="h-4 w-4" />Relawan Raksa Bumi Garut</p>
        <h2 className="mt-3 text-2xl font-bold leading-tight sm:text-4xl">Alam terjaga.<br />Karena kita bergerak bersama.</h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed">{P.ringkas}</p>
        <Button asChild className="na-btn-primary mt-5"><a href={raksaBumiProgramWaUrl(P.nama)} target="_blank" rel="noopener noreferrer">Saya ingin jadi relawan<ArrowUpRight /></a></Button>
      </div>
    </section>
    <section className="mx-auto max-w-6xl py-10">
      <p className="rb-section-kicker">Bukan harus hebat. Cukup mau terlibat.</p><h2 className="mt-2 text-xl font-bold sm:text-2xl">Ada tempat untuk kontribusimu</h2>
      <p className="rb-section-muted mt-3 max-w-2xl text-sm leading-relaxed">Pahlawan Bumi adalah ruang relawan Raksa Bumi untuk warga yang ingin ikut merawat lingkungan. Pilih kontribusi sesuai minatmu, lalu bicarakan kebutuhan kegiatan dengan tim.</p>
      <div className="mt-6 grid gap-4 md:grid-cols-3">{P.peran.map((p) => {
        const Icon = p.ikon === "tanam" ? Sprout : p.ikon === "pilah" ? Recycle : Camera;
        return <article key={p.judul} className="rb-card rounded-lg p-5"><span className="rb-ikon-bulat"><Icon className="h-5 w-5" /></span><h3 className="mt-4 text-base font-bold">{p.judul}</h3><p className="rb-section-muted mt-2 text-sm leading-relaxed">{p.isi}</p></article>;
      })}</div>
    </section>
    <section className="rb-volunteer-band -mx-3.5 px-3.5 py-9 sm:-mx-6 sm:px-6 lg:-mx-10 lg:px-10"><div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
      <div><p className="rb-section-kicker">Langkah pertama</p><h2 className="mt-2 text-xl font-bold">Dari niat baik, jadi aksi nyata</h2><div className="mt-5 space-y-5">{P.alur.map((a) => <div key={a.judul} className="flex gap-3"><Check className="rb-section-kicker mt-1 h-4 w-4 shrink-0" /><div><h3 className="text-sm font-bold">{a.judul}</h3><p className="rb-section-muted mt-1 text-sm leading-relaxed">{a.isi}</p></div></div>)}</div></div>
      <div><h2 className="text-xl font-bold">Datang dengan semangat, pulang dengan cerita</h2><p className="rb-section-muted mt-3 text-sm leading-relaxed">Kenali teman baru, belajar dari lapangan, dan lihat langsung bagaimana aksi bersama membuat lingkungan lebih terawat.</p><h3 className="mt-5 text-sm font-bold">Sebelum turun ke lapangan</h3><ul className="rb-section-muted mt-3 space-y-2 text-sm"><li>Bawa botol minum isi ulang dan perlengkapan pribadi.</li><li>Gunakan pakaian serta alas kaki yang sesuai medan.</li><li>Ikuti arahan koordinator dan jaga keselamatan bersama.</li></ul><p className="rb-section-muted mt-4 text-xs leading-relaxed">Perlengkapan khusus, titik kumpul, dan jadwal mengikuti konfirmasi kegiatan dari tim.</p></div>
    </div></section>
    <section className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-5 py-9 sm:flex-row sm:items-center"><div><h2 className="text-xl font-bold">Siap jadi Pahlawan Bumi?</h2><p className="rb-section-muted mt-2 text-sm">Kenalan dulu. Kita cari aksi yang cocok untukmu.</p></div><Button asChild className="na-btn-primary"><a href={raksaBumiProgramWaUrl(P.nama)} target="_blank" rel="noopener noreferrer">Gabung lewat WhatsApp<ArrowUpRight /></a></Button></section>
  </main>;
}
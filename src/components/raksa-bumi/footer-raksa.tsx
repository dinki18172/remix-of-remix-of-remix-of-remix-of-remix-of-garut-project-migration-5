import { ArrowUpRight, Instagram, MessageCircle } from "lucide-react";
import { Link } from "@/lib/wouter";
import { RAKSA_BUMI } from "@/data/raksa-bumi";
import { NEMPO_INSTAGRAM_URL, NEMPO_WA_URL } from "@/lib/contact";
import logo from "@/assets/raksa-bumi-logo.jpg";

const KOLOM = [
  { judul: "Program", tautan: RAKSA_BUMI.program.map((p) => ({ href: `/raksa-bumi/${p.id}`, label: p.namaSunda })) },
  { judul: "Ikut Bergerak", tautan: [
    { href: "/donasi-bibit", label: "Donasi Bibit" },
    { href: "/raksa-bumi/pahlawan-bumi", label: "Pahlawan Bumi" },
    { href: "/raksa-bumi/jadwal", label: "Jadwal Kegiatan" },
    { href: "/raksa-bumi/jual-sampah", label: "Jual Sampah" },
    { href: "/raksa-bumi/titik-sampah", label: "Titik Buang Sampah" },
    { href: "/raksa-bumi/produk", label: "Produk Daur Ulang" },
    { href: "/raksa-bumi/rancang", label: "Rancang Aksi" },
    { href: "/raksa-bumi/peta", label: "Peta Bentang Alam" },
    { href: "/raksa-bumi/gabung", label: "Relawan & Mitra" },
    { href: "/raksa-bumi/tentang", label: "Tentang Kami" },
  ] },
];

export function FooterRaksa() {
  return (
    <footer className="rb-cerita relative mt-12 overflow-hidden rounded-3xl p-6 sm:p-8" style={{ color: "var(--na-forest-ink)" }}>
      <img src={RAKSA_BUMI.heroFoto} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-15" />
      <div className="relative grid grid-cols-2 gap-8 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1fr)]">
        <div className="col-span-2 md:col-span-1">
          <Link href="/raksa-bumi" className="flex items-center gap-3">
            <img src={logo} alt="Logo Raksa Bumi Garut" width={48} height={48} className="h-12 w-12 rounded-xl object-cover" />
            <span><span className="block text-lg font-bold leading-tight">Raksa Bumi Garut</span><span className="block text-xs" style={{ color: "var(--na-warm)" }}>{RAKSA_BUMI.semboyan}</span></span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed" style={{ color: "var(--na-forest-muted)" }}>Gerakan warga, sekolah, dan mitra untuk merawat alam Garut dari hulu sampai pesisir.</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <a href={NEMPO_WA_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold" style={{ background: "var(--na-warm)", color: "var(--na-forest)" }}><MessageCircle className="h-4 w-4" />WhatsApp</a>
            <a href={NEMPO_INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold" style={{ borderColor: "var(--na-warm)" }}><Instagram className="h-4 w-4" />Instagram</a>
          </div>
        </div>
        {KOLOM.map((k) => (
          <nav key={k.judul} aria-label={k.judul}>
            <p className="text-sm font-bold" style={{ color: "var(--na-warm)" }}>{k.judul}</p>
            <ul className="mt-3 space-y-2">
              {k.tautan.map((t) => <li key={t.href}><Link href={t.href} className="group inline-flex items-center gap-1 text-sm hover:underline" style={{ color: "var(--na-forest-muted)" }}>{t.label}<ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" /></Link></li>)}
            </ul>
          </nav>
        ))}
      </div>
      <div className="relative mt-8 border-t pt-4 text-center text-xs" style={{ borderColor: "color-mix(in oklab, var(--na-forest-ink) 20%, transparent)", color: "var(--na-forest-muted)" }}>
        Raksa Bumi Garut · <Link href="/program" className="font-bold underline">Program Nempo × Kala Muda</Link>
      </div>
    </footer>
  );
}

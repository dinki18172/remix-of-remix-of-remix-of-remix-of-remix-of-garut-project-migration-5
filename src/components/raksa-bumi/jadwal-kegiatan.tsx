import { useState } from "react";
import { ArrowUpRight, CalendarDays, Clock, MapPin, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@/lib/wouter";
import { FILTER_JADWAL, JADWAL_RAKSA, filterJadwalRaksa, jadwalRaksaWaUrl, tanggalKegiatanRaksa, type KegiatanRaksa } from "@/data/raksa-jadwal";

function KartuKegiatan({ kegiatan: k, ringkas = false }: { kegiatan: KegiatanRaksa; ringkas?: boolean }) {
  const [terbuka, setTerbuka] = useState(false);
  return <article className="rb-card flex min-w-0 flex-col overflow-hidden rounded-lg">
    <img src={k.foto} alt="" loading="lazy" className="h-28 w-full object-cover" />
    <div className="flex flex-1 flex-col p-4">
      <div className="flex flex-wrap items-center gap-2"><span className="rb-section-kicker text-[11px]">{k.jenis}</span><span className="na-pill rounded-md px-2 py-1 text-[10px]">{k.status === "terkonfirmasi" ? "Terjadwal" : "Rencana kegiatan"}</span></div>
      <h3 className="mt-3 text-base font-bold leading-snug">{k.judul}</h3>
      <p className="rb-section-muted mt-2 flex items-start gap-2 text-xs"><CalendarDays className="h-4 w-4 shrink-0" /><span>{k.status === "rencana" && k.tanggal ? "Usulan: " : ""}{tanggalKegiatanRaksa(k)}</span></p>
      {!ringkas && <><p className="rb-section-muted mt-2 flex items-start gap-2 text-xs"><Clock className="h-4 w-4 shrink-0" />{k.waktu ?? "Jam kegiatan belum ditetapkan"}</p><p className="rb-section-muted mt-2 flex items-start gap-2 text-xs leading-relaxed"><MapPin className="h-4 w-4 shrink-0" />{k.lokasi}</p><p className="rb-section-muted mb-4 mt-3 text-sm leading-relaxed">{k.ringkas}</p></>}
      <div className="mt-auto pt-4">
        {ringkas ? <Button asChild variant="ghost" size="sm" className="rb-section-kicker px-0"><Link href="/raksa-bumi/jadwal">Lihat kegiatan<ArrowUpRight className="h-4 w-4" /></Link></Button> : <>
          <Button variant="ghost" size="sm" className="rb-section-kicker mb-2 px-0" aria-expanded={terbuka} onClick={() => setTerbuka(!terbuka)}>{terbuka ? "Tutup persiapan" : "Persiapan peserta"}</Button>
          {terbuka && <ul className="rb-section-muted mb-4 list-inside list-disc space-y-1 text-xs">{k.bawa.map((b) => <li key={b}>{b}</li>)}<li>Ikuti arahan tim dan konfirmasi perlengkapan sebelum berangkat.</li></ul>}
          <Button asChild className="na-btn-primary w-full text-xs"><a href={jadwalRaksaWaUrl(k)} target="_blank" rel="noopener noreferrer">{k.status === "terkonfirmasi" ? "Tanya cara ikut" : "Tanya rencana kegiatan"}<ArrowUpRight className="h-4 w-4" /></a></Button>
        </>}
      </div>
    </div>
  </article>;
}

export function RingkasanJadwalRaksa() {
  return <section data-no-deer className="mt-7" aria-label="Jadwal kegiatan Raksa Bumi"><header className="mb-3 flex items-center justify-between gap-3"><h2 className="text-lg font-bold">Agenda pergerakan</h2><Button asChild variant="ghost" size="sm" className="rb-section-kicker"><Link href="/raksa-bumi/jadwal">Semua jadwal<ArrowUpRight className="h-4 w-4" /></Link></Button></header><p className="rb-section-muted mb-4 text-xs">Usulan aksi Desember. Tanggal, lokasi, dan pelaksanaan menunggu konfirmasi tim.</p><div className="grid gap-3 sm:grid-cols-3">{JADWAL_RAKSA.slice(0, 3).map((k) => <KartuKegiatan key={k.id} kegiatan={k} ringkas />)}</div></section>;
}

export function JadwalKegiatanRaksa() {
  const [jenis, setJenis] = useState<(typeof FILTER_JADWAL)[number]>("Semua");
  const [cari, setCari] = useState("");
  const hasil = filterJadwalRaksa(jenis, cari);
  return <main data-no-deer>
    <p className="rb-section-muted max-w-2xl text-sm leading-relaxed">Bersih lingkungan, tanam pohon, kelas warga, dan pertemuan relawan. Kenali aksi yang ingin kamu ikuti.</p>
    <div className="rb-volunteer-band my-5 flex items-start gap-3 rounded-md p-4"><CalendarDays className="rb-section-kicker mt-0.5 h-5 w-5 shrink-0" /><div><h2 className="text-sm font-bold">Rencana aksi Desember 2026</h2><p className="rb-section-muted mt-1 text-xs leading-relaxed">Tanggal, jam, dan wilayah berikut merupakan usulan, bukan pengumuman pelaksanaan. Tim masih perlu memastikan izin, cuaca, dan titik kumpul. Hubungi kami sebelum merencanakan keberangkatan.</p></div></div>
    <label className="rb-sale-label relative mb-4"><span className="sr-only">Cari kegiatan</span><Search className="rb-section-muted absolute left-3 top-3.5 h-4 w-4" /><input value={cari} onChange={(e) => setCari(e.target.value)} placeholder="Cari kegiatan atau wilayah" className="pl-10!" /></label>
    <div className="mb-5 flex flex-wrap gap-2" aria-label="Jenis kegiatan">{FILTER_JADWAL.map((j) => <Button key={j} variant="ghost" size="sm" className="na-pill text-xs" data-aktif={jenis === j} aria-pressed={jenis === j} onClick={() => setJenis(j)}>{j}</Button>)}</div>
    {hasil.length ? <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{hasil.map((k) => <KartuKegiatan key={k.id} kegiatan={k} />)}</div> : <div className="py-12 text-center"><p className="rb-section-muted text-sm">Tidak ada kegiatan yang cocok.</p><Button variant="ghost" className="rb-section-kicker mt-3" onClick={() => { setCari(""); setJenis("Semua"); }}>Tampilkan semua kegiatan</Button></div>}
  </main>;
}
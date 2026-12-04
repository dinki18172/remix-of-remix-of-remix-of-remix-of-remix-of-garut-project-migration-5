import { useEffect, useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight, Leaf, Milk, Package, Recycle, Trash2, Wine, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { bulanKalender, jenisTanggalKalender, KATEGORI_KALENDER, type JenisKalender } from "@/data/raksa-kalender";

const IKON: Record<JenisKalender, LucideIcon> = { organik: Leaf, plastik: Milk, kertas: Package, "kaca-logam": Wine, residu: Trash2, rawat: Recycle };
const HARI = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];
export function KalenderSampahRaksa() {
  const [bulan, setBulan] = useState({ tahun: 2026, index: 11 });
  const [pilihan, setPilihan] = useState("2026-12-02");
  const [hariIni, setHariIni] = useState("");
  useEffect(() => {
    const now = new Date();
    const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(now);
    const tahun = Number(parts.find((p) => p.type === "year")?.value);
    const index = Number(parts.find((p) => p.type === "month")?.value) - 1;
    const day = parts.find((p) => p.type === "day")?.value;
    const iso = `${tahun}-${String(index + 1).padStart(2, "0")}-${day}`;
    setBulan({ tahun, index }); setPilihan(iso); setHariIni(iso);
  }, []);
  const cells = bulanKalender(bulan.tahun, bulan.index);
  const namaBulan = new Intl.DateTimeFormat("id-ID", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(Date.UTC(bulan.tahun, bulan.index, 1)));
  const jenis = jenisTanggalKalender(pilihan);
  const detail = KATEGORI_KALENDER[jenis];
  const Icon = IKON[jenis];
  function pindah(delta: number) {
    const d = new Date(Date.UTC(bulan.tahun, bulan.index + delta, 1));
    setBulan({ tahun: d.getUTCFullYear(), index: d.getUTCMonth() });
    setPilihan(`${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}-01`);
  }
  return <section data-no-deer aria-label="Kalender sampah" className="rb-calendar mt-7 border-y py-5">
    <header className="flex flex-wrap items-center justify-between gap-2"><div><p className="rb-section-kicker text-xs">Pilah sedikit, rutin setiap hari</p><h2 className="mt-1 flex items-center gap-2 text-lg font-bold"><CalendarDays className="h-5 w-5" />Kalender sampah</h2></div><span className="na-pill rounded-md px-2 py-1 text-[11px]">Pola contoh</span></header>
    <p className="rb-section-muted mt-2 text-xs leading-relaxed">Rutinitas pemilahan di rumah, terinspirasi kalender sampah Jepang. Bukan jadwal penjemputan atau pengangkutan resmi.</p>
    <div className="my-4 flex items-center justify-between"><h3 className="text-base font-bold">{namaBulan}</h3><div className="flex gap-1"><Button variant="ghost" size="icon" aria-label="Bulan sebelumnya" title="Bulan sebelumnya" onClick={() => pindah(-1)}><ChevronLeft className="h-4 w-4" /></Button><Button variant="ghost" size="icon" aria-label="Bulan berikutnya" title="Bulan berikutnya" onClick={() => pindah(1)}><ChevronRight className="h-4 w-4" /></Button></div></div>
    <div className="rb-calendar-grid grid grid-cols-7 gap-px overflow-hidden rounded-md border">
      {HARI.map((h) => <div key={h} className="rb-calendar-weekday py-2 text-center text-[11px] font-semibold">{h}</div>)}
      {cells.map((date, i) => {
        if (!date) return <div key={`blank-${i}`} className="rb-calendar-empty" />;
        const k = jenisTanggalKalender(date); const I = IKON[k];
        return <Button key={date} variant="ghost" className="rb-calendar-day h-auto min-w-0 flex-col gap-1 rounded-none px-0 py-2" data-jenis={k} data-terpilih={date === pilihan} aria-pressed={date === pilihan} aria-label={`${Number(date.slice(-2))} ${namaBulan}, ${KATEGORI_KALENDER[k].nama}${date === hariIni ? ", hari ini" : ""}`} onClick={() => setPilihan(date)}><span className="text-xs font-semibold">{Number(date.slice(-2))}</span><I className="h-4 w-4" /><span className="rb-calendar-today" data-hari-ini={date === hariIni} /></Button>;
      })}
    </div>
    <div className="mt-3 flex flex-wrap gap-x-3 gap-y-2">{Object.entries(KATEGORI_KALENDER).map(([key, value]) => <span key={key} data-jenis={key} className="rb-calendar-legend flex items-center gap-1 text-[10px]"><span className="h-2 w-2 rounded-full" />{value.nama}</span>)}</div>
    <div role="status" aria-label="Persiapan sampah tanggal pilihan" className="rb-calendar-detail mt-4 border-l-4 pl-4" data-jenis={jenis}><p className="rb-section-muted text-xs">{new Intl.DateTimeFormat("id-ID", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(`${pilihan}T12:00:00Z`))}</p><h3 className="mt-1 flex items-center gap-2 text-base font-bold"><Icon className="h-5 w-5" />{detail.nama}</h3><p className="rb-section-muted mt-1 text-xs">{detail.ringkas}</p><ul className="mt-3 list-disc space-y-1 pl-4 text-xs leading-relaxed">{detail.persiapan.map((p) => <li key={p}>{p}</li>)}</ul></div>
  </section>;
}
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { ChevronDown, RefreshCw, Search, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { semuaPenjualanGgs } from "@/lib/ggs-admin.functions";
import { formatPoin, peringkatPoin } from "@/lib/ggs-poin";
import { poinPelanggan, KETERANGAN_POIN } from "@/lib/ggs-struk";
import { periodeDashboard, rupiah, type PeriodeDashboard } from "@/lib/ggs-kasir";
import { formatWaktuTransaksi } from "@/lib/ggs-transaksi";
import { jakartaToday } from "../../scripts/ggs-hair-studio/diskon";

export function PoinGgs() {
  const daftar = useServerFn(semuaPenjualanGgs);
  const [periode, setPeriode] = useState<"semua" | PeriodeDashboard>("semua");
  const [studio, setStudio] = useState<"semua" | "pria" | "wanita">("semua");
  const [cari, setCari] = useState("");
  const rentang = periode === "semua" ? {} : periodeDashboard(periode, jakartaToday());
  const q = useQuery({ queryKey: ["ggs-sales", "poin", rentang], queryFn: () => daftar({ data: rentang }), refetchInterval: 30000 });
  const r = peringkatPoin((q.data ?? []).filter((s) => studio === "semua" || s.studio === studio));
  const kata = cari.trim().toLowerCase();
  const tampil = r.daftar.filter((p) => `${p.nama} ${p.id}`.toLowerCase().includes(kata));

  return <section className="mt-5 min-w-0 space-y-5" data-testid="ggs-poin">
    <div className="flex flex-wrap gap-2" role="group" aria-label="Periode poin">
      {([ ["semua", "Semua waktu"], ["hari", "Hari ini"], ["7", "7 hari"], ["30", "30 hari"], ["bulan", "Bulan ini"] ] as const).map(([id, label]) =>
        <Button key={id} variant={periode === id ? "default" : "outline"} aria-pressed={periode === id} onClick={() => setPeriode(id)}>{label}</Button>)}
    </div>
    <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {[["Pelanggan dengan poin", String(r.daftar.length)], ["Total poin", formatPoin(r.totalPoin)], ["Transaksi tanpa WA", String(r.tanpaWa)]].map(([label, value]) =>
        <div key={label} className="min-w-0 rounded-lg border border-border bg-card p-4 text-card-foreground"><dt className="text-xs text-muted-foreground">{label}</dt><dd className="mt-1 break-words text-xl font-bold tabular-nums">{value}</dd></div>)}
    </dl>
    <div className="flex flex-wrap items-center gap-2">
      <div className="relative min-w-0 basis-full sm:flex-1 sm:basis-auto"><Search className="absolute left-3 top-3 size-4 text-muted-foreground" /><Input aria-label="Cari pelanggan poin" placeholder="Cari nama atau nomor WA…" value={cari} onChange={(e) => setCari(e.target.value)} className="h-10 bg-card pl-9" /></div>
      <div className="flex gap-1" role="group" aria-label="Studio poin">
        {([["semua", "Semua"], ["pria", "Cowok"], ["wanita", "Cewek"]] as const).map(([id, label]) => <Button key={id} size="sm" variant={studio === id ? "default" : "outline"} aria-pressed={studio === id} onClick={() => setStudio(id)}>{label}</Button>)}
      </div>
      <Button variant="outline" size="icon" title="Segarkan poin" aria-label="Segarkan poin" disabled={q.isFetching} onClick={() => void q.refetch()}><RefreshCw className={q.isFetching ? "animate-spin motion-reduce:animate-none" : ""} /></Button>
    </div>
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3"><h2 className="flex items-center gap-2 text-lg font-semibold"><Trophy className="size-5 text-primary" />Peringkat pelanggan</h2><span className="text-xs text-muted-foreground">{KETERANGAN_POIN}</span></div>
    {q.isLoading ? <p role="status">Memuat poin pelanggan…</p> : q.isError ? <div role="alert" className="space-y-2"><p>Poin belum bisa dimuat.</p><Button variant="outline" onClick={() => void q.refetch()}>Coba lagi</Button></div> : !tampil.length ? <p className="py-8 text-center text-sm text-muted-foreground">{cari ? "Pelanggan tidak ditemukan." : "Belum ada transaksi dengan nomor WA pada pilihan ini."}</p> :
      <ol className="space-y-3">
        {tampil.map((p) => <li key={p.id} className="rounded-lg border border-border bg-card text-card-foreground" data-testid={`poin-pelanggan-${p.id}`}>
          <details>
            <summary className="grid cursor-pointer grid-cols-[36px_minmax(0,1fr)_auto] items-center gap-3 p-4">
              <span className="grid size-9 place-items-center rounded-lg bg-muted text-sm font-bold text-muted-foreground">{p.rank}</span>
              <span className="min-w-0"><span className="block break-words font-semibold">{p.nama}</span><span className="block break-all text-xs text-muted-foreground">+{p.id}</span><span className="mt-1 block text-xs text-muted-foreground">{p.sales.length} transaksi</span></span>
              <span className="flex items-center gap-2"><span className="text-right"><span className="block text-lg font-bold tabular-nums text-primary" data-testid="poin-total">{formatPoin(p.poin)}</span><span className="block text-xs text-muted-foreground">poin</span></span><ChevronDown className="size-4 text-muted-foreground" /></span>
            </summary>
            <ul className="divide-y divide-border border-t border-border px-4">{p.sales.map((s) => <li key={s.id} className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 py-3 text-sm"><span className="min-w-0"><span className="block text-xs text-muted-foreground">{formatWaktuTransaksi(s.createdAt)} · {s.studio === "pria" ? "Cowok" : "Cewek"}</span><span className="block break-words">{s.items.map((i) => `${i.name} ×${i.qty}`).join(", ")}</span><span className="text-xs text-muted-foreground">{rupiah(s.total)}</span></span><span className="font-semibold tabular-nums">+{formatPoin(poinPelanggan(s.total, s.customerWa))}</span></li>)}</ul>
          </details>
        </li>)}
      </ol>}
    <p className="text-xs text-muted-foreground">Tanpa nomor WA: 0 poin. Poin pelanggan digabung berdasarkan nomor WA yang sama.</p>
  </section>;
}
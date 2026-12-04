// GGS admin CMS, menu "Dashboard": takings and transactions for a chosen period, for both studios
// or one of them. Reads the same saved transactions as the cashier.
import { useMemo, useState, type CSSProperties } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { rekapPenjualanGgs } from "@/lib/ggs-admin.functions";
import { dashboardPenjualan, periodeDashboard, rupiah, type PeriodeDashboard } from "@/lib/ggs-kasir";
import { jakartaToday } from "../../scripts/ggs-hair-studio/diskon";
import { TEAM_GROUPS } from "../../scripts/ggs-hair-studio/team-data";

type Filter = "semua" | "pria" | "wanita";
export const WARNA_STUDIO = { pria: "#111111", wanita: "#d81b72" } as const;
const FILTER: { id: Filter; label: string; warna: string }[] = [
  { id: "semua", label: "Semua", warna: "#8a5a2b" },
  { id: "pria", label: "Cowok", warna: WARNA_STUDIO.pria },
  { id: "wanita", label: "Cewek", warna: WARNA_STUDIO.wanita },
];
const PERIODE: { id: PeriodeDashboard; label: string }[] = [
  { id: "hari", label: "Hari ini" }, { id: "7", label: "7 hari" }, { id: "30", label: "30 hari" }, { id: "bulan", label: "Bulan ini" },
];
const namaStaf = (id: string) => {
  for (const g of TEAM_GROUPS) { const m = g.members.find((x) => x.id === id); if (m) return m.name ?? m.role; }
  return id;
};
const waktu = (iso: string) => new Intl.DateTimeFormat("id-ID", { timeZone: "Asia/Jakarta", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }).format(new Date(iso));
const tgl = (date: string) => new Intl.DateTimeFormat("id-ID", { timeZone: "UTC", day: "numeric", month: "short" }).format(new Date(`${date}T00:00:00Z`));
const persen = (part: number, whole: number) => (whole ? Math.round((part / whole) * 100) : 0);
const kartu = "min-w-0 rounded-xl bg-white p-4";
const judul = "text-base font-semibold";

export function DashboardGgs() {
  const rekap = useServerFn(rekapPenjualanGgs);
  const [filter, setFilter] = useState<Filter>("semua");
  const [periode, setPeriode] = useState<PeriodeDashboard | "">("7");
  const [rentang, setRentang] = useState(() => periodeDashboard("7", jakartaToday()));
  const pilihPeriode = (id: PeriodeDashboard) => { setPeriode(id); setRentang(periodeDashboard(id, jakartaToday())); };
  const ubahTanggal = (patch: Partial<typeof rentang>) => {
    const next = { ...rentang, ...patch };
    setPeriode("");
    setRentang(next.from <= next.to ? next : patch.from ? { from: next.from, to: next.from } : { from: next.to, to: next.to });
  };

  const q = useQuery({ queryKey: ["ggs-sales", "rekap", rentang.from, rentang.to], queryFn: () => rekap({ data: rentang }), refetchInterval: 30000 });
  const sales = useMemo(() => (q.data ?? []).filter((s) => filter === "semua" || s.studio === filter), [q.data, filter]);
  const d = useMemo(() => dashboardPenjualan(sales, rentang.from, rentang.to), [sales, rentang]);
  const puncak = Math.max(1, ...d.grafik.map((g) => g.pria + g.wanita));
  const selang = Math.ceil(d.grafik.length / 10);
  const aksen = FILTER.find((f) => f.id === filter)?.warna ?? "#8a5a2b";
  const chip = (on: boolean) => `shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-semibold ${on ? "border-(--ggs-aksen) bg-(--ggs-aksen) text-white" : "border-[#d8c9b8] bg-white text-[#6b5a4a]"}`;

  return (
    <section className="mt-5" data-testid="ggs-dashboard" style={{ "--ggs-aksen": aksen } as CSSProperties}>
      <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
        <div className="grid w-full max-w-sm grid-cols-3 gap-1 rounded-full bg-white p-1" role="tablist" aria-label="Studio">
          {FILTER.map((f) => (
            <button key={f.id} type="button" role="tab" aria-selected={filter === f.id} onClick={() => setFilter(f.id)} data-testid={`dash-filter-${f.id}`}
              style={filter === f.id ? { backgroundColor: f.warna, color: "#fff" } : { color: f.warna }}
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold">
              <span className="size-2.5 rounded-full" style={{ backgroundColor: filter === f.id ? "#fff" : f.warna }} aria-hidden="true" />{f.label}
            </button>
          ))}
        </div>
        <div className="flex max-w-full gap-1.5 overflow-x-auto" role="group" aria-label="Periode">
          {PERIODE.map((p) => (
            <button key={p.id} type="button" aria-pressed={periode === p.id} onClick={() => pilihPeriode(p.id)} className={chip(periode === p.id)}>{p.label}</button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <label className="text-xs text-[#6b5a4a]">Dari<Input type="date" value={rentang.from} max={rentang.to} onChange={(e) => e.target.value && ubahTanggal({ from: e.target.value })} className="mt-1 h-9 w-40 bg-white" /></label>
          <label className="text-xs text-[#6b5a4a]">Sampai<Input type="date" value={rentang.to} onChange={(e) => e.target.value && ubahTanggal({ to: e.target.value })} className="mt-1 h-9 w-40 bg-white" /></label>
        </div>
      </div>

      {q.isError ? <p role="alert" className="mt-5 text-sm">Transaksi belum bisa dimuat. Muat ulang halaman.</p> : q.isLoading ? <p className="mt-5 text-sm">Memuat…</p> : (
        <>
          <dl className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              ["Omzet", rupiah(d.total), "dash-omzet"], ["Transaksi", String(d.jumlah), "dash-jumlah"],
              ["Rata-rata per transaksi", rupiah(d.rata), "dash-rata"], ["Layanan terjual", String(d.terjual), "dash-terjual"],
            ].map(([label, value, id], i) => (
              <div key={id} className={`${kartu} ${i === 0 ? "border-l-4 border-(--ggs-aksen)" : ""}`}>
                <dt className="truncate text-xs text-[#8a7b6c]">{label}</dt>
                <dd className={`mt-1 truncate text-xl font-bold sm:text-2xl ${i === 0 ? "text-(--ggs-aksen)" : ""}`} data-testid={id}>{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-3 grid grid-cols-[minmax(0,1fr)] gap-3 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
            <div className={kartu}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className={judul}>{d.satuHari ? `Omzet per jam · ${tgl(rentang.from)}` : `Omzet per hari · ${tgl(rentang.from)} – ${tgl(rentang.to)}`}</h2>
                <p className="flex gap-3 text-xs text-[#6b5a4a]">
                  <span className="inline-flex items-center gap-1.5"><span className="size-2.5 rounded-sm bg-[#111111]" />Cowok</span>
                  <span className="inline-flex items-center gap-1.5"><span className="size-2.5 rounded-sm bg-[#d81b72]" />Cewek</span>
                </p>
              </div>
              {d.total === 0 ? <p className="mt-6 pb-6 text-sm text-[#8a7b6c]">Belum ada transaksi di periode ini.</p> : (
                <ul className="mt-4 flex h-52 items-stretch gap-[3px]" data-testid="dash-grafik">
                  {d.grafik.map((g, i) => {
                    const nilai = g.pria + g.wanita;
                    const label = d.satuHari ? `${g.key}.00` : tgl(g.key);
                    return (
                      <li key={g.key} className="flex min-w-0 flex-1 flex-col" title={`${label}: ${rupiah(nilai)} (${g.jumlah} transaksi)`} aria-label={`${label}: ${rupiah(nilai)}, ${g.jumlah} transaksi`}>
                        <div className="flex flex-1 flex-col justify-end overflow-hidden rounded-t bg-[#f6f0e6]">
                          <div style={{ height: `${(g.wanita / puncak) * 100}%`, backgroundColor: WARNA_STUDIO.wanita }} />
                          <div style={{ height: `${(g.pria / puncak) * 100}%`, backgroundColor: WARNA_STUDIO.pria }} />
                        </div>
                        <span className="mt-1 h-4 overflow-visible whitespace-nowrap text-center text-[10px] text-[#8a7b6c]" aria-hidden="true">
                          {i % selang === 0 ? (d.satuHari ? g.key : g.key.slice(8)) : ""}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2 xl:grid-cols-1">
              <div className={kartu} data-testid="dash-studio">
                <h2 className={judul}>Cowok dan Cewek</h2>
                {(["pria", "wanita"] as const).map((id) => (
                  <div key={id} className="mt-3">
                    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-2 text-sm">
                      <span className="font-semibold" style={{ color: WARNA_STUDIO[id] }}>{id === "pria" ? "Cowok · GGS Barber" : "Cewek · GGS Beauty"}</span>
                      <span className="shrink-0 font-bold" data-testid={`dash-studio-${id}`}>{rupiah(d.perStudio[id].total)}</span>
                    </div>
                    <div className="mt-1 h-2 overflow-hidden rounded-full bg-[#f1e6d8]"><div className="h-full rounded-full" style={{ width: `${persen(d.perStudio[id].total, d.total)}%`, backgroundColor: WARNA_STUDIO[id] }} /></div>
                    <p className="mt-1 text-xs text-[#8a7b6c]">{d.perStudio[id].jumlah} transaksi · {persen(d.perStudio[id].total, d.total)}%</p>
                  </div>
                ))}
              </div>
              <div className={kartu}>
                <h2 className={judul}>Cara bayar</h2>
                {([["tunai", "Tunai"], ["qris", "QRIS"], ["transfer", "Transfer"]] as const).map(([id, label]) => (
                  <div key={id} className="mt-3">
                    <div className="flex items-baseline justify-between gap-2 text-sm"><span>{label}</span><span className="shrink-0 font-semibold">{rupiah(d.perBayar[id])}</span></div>
                    <div className="mt-1 h-2 overflow-hidden rounded-full bg-[#f1e6d8]"><div className="h-full rounded-full bg-(--ggs-aksen)" style={{ width: `${persen(d.perBayar[id], d.total)}%` }} /></div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-[minmax(0,1fr)] gap-3 lg:grid-cols-2 2xl:grid-cols-3">
            <div className={kartu} data-testid="dash-layanan">
              <h2 className={judul}>Layanan terlaris</h2>
              {!d.layanan.length ? <p className="mt-2 text-sm text-[#8a7b6c]">Belum ada layanan terjual.</p> : (
                <ol className="mt-2 divide-y divide-[#f1e6d8]">
                  {d.layanan.slice(0, 8).map((l, i) => (
                    <li key={l.name} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 py-2 text-sm">
                      <span className="grid size-6 place-items-center rounded-full bg-[#f6f0e6] text-xs font-bold">{i + 1}</span>
                      <span className="min-w-0"><span className="block truncate font-semibold">{l.name}</span><span className="block text-xs text-[#8a7b6c]">{l.qty}× terjual</span></span>
                      <span className="font-semibold">{rupiah(l.total)}</span>
                    </li>
                  ))}
                </ol>
              )}
            </div>
            <div className={kartu} data-testid="dash-staf">
              <h2 className={judul}>Karyawan</h2>
              {!d.staf.length ? <p className="mt-2 text-sm text-[#8a7b6c]">Belum ada transaksi yang mencatat karyawan.</p> : (
                <ol className="mt-2 divide-y divide-[#f1e6d8]">
                  {d.staf.slice(0, 8).map((s) => (
                    <li key={s.staffId} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-2 text-sm">
                      <span className="min-w-0"><span className="block truncate font-semibold">{namaStaf(s.staffId)}</span><span className="block text-xs text-[#8a7b6c]">{s.jumlah} transaksi</span></span>
                      <span className="font-semibold">{rupiah(s.total)}</span>
                    </li>
                  ))}
                </ol>
              )}
            </div>
            <div className={`${kartu} lg:col-span-2 2xl:col-span-1`} data-testid="dash-terbaru">
              <h2 className={judul}>Transaksi terbaru</h2>
              {!sales.length ? <p className="mt-2 text-sm text-[#8a7b6c]">Belum ada transaksi di periode ini.</p> : (
                <ul className="mt-2 divide-y divide-[#f1e6d8]">
                  {sales.slice(0, 8).map((s) => (
                    <li key={s.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 py-2 text-sm">
                      <span className="size-2.5 rounded-full" style={{ backgroundColor: WARNA_STUDIO[s.studio] }} role="img" aria-label={s.studio === "pria" ? "Cowok" : "Cewek"} />
                      <span className="min-w-0">
                        <span className="block truncate font-semibold">{s.customer || "Pelanggan"} · {s.items.map((i) => `${i.name}${i.qty > 1 ? ` ×${i.qty}` : ""}`).join(", ")}</span>
                        <span className="block truncate text-xs text-[#8a7b6c]">{waktu(s.createdAt)} · {s.payment.toUpperCase()}</span>
                      </span>
                      <span className="font-semibold">{rupiah(s.total)}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </>
      )}
    </section>
  );
}

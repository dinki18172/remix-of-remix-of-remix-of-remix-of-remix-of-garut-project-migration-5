// GGS admin CMS, menu "Bagi hasil karyawan": each employee's share from cashier transactions in a period.
// The share is typed by the admin at the cashier and is never part of the customer's bill.
import { useState } from "react";
import { Pencil, RefreshCw, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useServerFn } from "@tanstack/react-start";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Studio } from "@/components/ggs-admin-kasir";
import { rekapPenjualanGgs, ubahBagiHasilGgs } from "@/lib/ggs-admin.functions";
import { bagiHasil, hitungUlangBagiHasil, periodeDashboard, rekapBagiHasil, rupiah, type GgsSale, type GgsShare, type PeriodeDashboard } from "@/lib/ggs-kasir";
import { formatWaktuTransaksi } from "@/lib/ggs-transaksi";
import { jakartaToday } from "../../scripts/ggs-hair-studio/diskon";
import { TEAM_GROUPS } from "../../scripts/ggs-hair-studio/team-data";

const PERIODE: { id: PeriodeDashboard; label: string }[] = [
  { id: "hari", label: "Hari ini" }, { id: "7", label: "7 hari" }, { id: "30", label: "30 hari" }, { id: "bulan", label: "Bulan ini" },
];
const namaStaf = (id: string) => {
  for (const g of TEAM_GROUPS) { const m = g.members.find((x) => x.id === id); if (m) return m.name ?? m.role; }
  return id;
};

/** One saved transaction: shows its share, and lets the admin retype the percent or rupiah to recompute it. */
function BarisBagiHasil({ t }: { t: GgsSale }) {
  const ubah = useServerFn(ubahBagiHasilGgs);
  const qc = useQueryClient();
  const [buka, setBuka] = useState(false);
  const [type, setType] = useState<GgsShare["type"]>("persen");
  const [teks, setTeks] = useState("");
  const share: GgsShare = { type, value: Number(teks.replace(",", ".")) || 0 };
  const cek = hitungUlangBagiHasil(t.total, t.staffId, share);
  const simpan = useMutation({
    mutationFn: () => ubah({ data: { id: t.id, share } }),
    onSuccess: async () => { await qc.invalidateQueries({ queryKey: ["ggs-sales"] }); setBuka(false); },
  });
  const mulai = () => { setType(t.share?.type ?? "persen"); setTeks(t.share ? String(t.share.value) : ""); simpan.reset(); setBuka(true); };

  return (
    <li className="py-2 text-sm" data-testid={`bagi-transaksi-${t.id}`}>
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 sm:grid-cols-[minmax(0,1fr)_auto_auto]">
        <span className="col-span-2 min-w-0 sm:col-span-1">
          <span className="block truncate">{t.items.map((i) => `${i.name}${i.qty > 1 ? ` ×${i.qty}` : ""}`).join(", ")}</span>
          <span className="block truncate text-xs text-[#8a7b6c]">{formatWaktuTransaksi(t.createdAt)} · tagihan {rupiah(t.total)}{t.share?.type === "persen" ? ` · ${t.share.value}%` : ""}</span>
        </span>
        <span className="font-semibold" data-testid="bagi-nilai">{t.share ? rupiah(t.share.amount) : "—"}</span>
        {!buka && <Button type="button" variant="outline" size="sm" onClick={mulai}><Pencil />Ubah</Button>}
      </div>
      {buka && (
        <form className="mt-2 rounded-lg bg-[#faf5ee] p-3" onSubmit={(e) => { e.preventDefault(); if (cek.ok) simpan.mutate(); }}>
          <p className="text-xs font-semibold text-[#6b5a4a]">Ubah bagi hasil transaksi ini</p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <div className="flex overflow-hidden rounded-full border border-[#d8c9b8] bg-white text-xs font-semibold" role="group" aria-label="Jenis bagi hasil">
              {(["persen", "rupiah"] as const).map((j) => (
                <button key={j} type="button" aria-pressed={type === j} onClick={() => { setType(j); setTeks(""); }}
                  className={`px-3 py-2 ${type === j ? "bg-(--ggs-aksen) text-white" : "text-[#6b5a4a]"}`}>{j === "persen" ? "Persen (%)" : "Rupiah (Rp)"}</button>
              ))}
            </div>
            <input aria-label={type === "persen" ? "Persen bagi hasil" : "Rupiah bagi hasil"} inputMode="decimal" autoFocus value={teks}
              onChange={(e) => setTeks(e.target.value.replace(type === "persen" ? /[^0-9.,]/g : /[^0-9]/g, ""))}
              placeholder={type === "persen" ? "mis. 40" : "mis. 25000"} className="w-28 min-w-0 rounded-lg border border-[#d8c9b8] bg-white px-3 py-2" />
          </div>
          <p className="mt-2 text-xs" data-testid="bagi-pratinjau">
            {cek.ok
              ? <>Tagihan {rupiah(t.total)} → bagian karyawan <strong>{rupiah(bagiHasil(t.total, share))}</strong>, untuk studio <strong>{rupiah(t.total - bagiHasil(t.total, share))}</strong>.{share.value <= 0 ? " Isi 0 berarti tanpa bagi hasil." : ""}</>
              : <span role="alert" className="text-red-700">{cek.pesan}</span>}
          </p>
          {simpan.isError && <p role="alert" className="mt-1 text-xs text-red-700">{simpan.error instanceof Error ? simpan.error.message : "Bagi hasil gagal disimpan. Coba lagi."}</p>}
          <div className="mt-2 flex flex-wrap gap-2">
            <Button type="submit" size="sm" disabled={!cek.ok || simpan.isPending}>{simpan.isPending ? "Menyimpan…" : "Simpan & hitung ulang"}</Button>
            <Button type="button" variant="outline" size="sm" onClick={() => setBuka(false)}>Batal</Button>
          </div>
        </form>
      )}
    </li>
  );
}

export function BagiHasilGgs({ studio }: { studio: Studio }) {
  const rekap = useServerFn(rekapPenjualanGgs);
  const [periode, setPeriode] = useState<PeriodeDashboard>("hari");
  const [cari, setCari] = useState("");
  const { from, to } = periodeDashboard(periode, jakartaToday());
  const q = useQuery({ queryKey: ["ggs-sales", "bagi-hasil", from, to], queryFn: () => rekap({ data: { from, to } }), refetchInterval: 60000 });
  const r = rekapBagiHasil((q.data ?? []).filter((s) => s.studio === studio));
  const tampil = r.staf.filter((s) => namaStaf(s.staffId).toLowerCase().includes(cari.trim().toLowerCase()));

  return (
    <section>
      <div className="mb-4 flex gap-1.5 overflow-x-auto pb-1" role="tablist" aria-label="Periode">
        {PERIODE.map((p) => (
          <button key={p.id} type="button" role="tab" aria-selected={periode === p.id} onClick={() => setPeriode(p.id)}
            className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold ${periode === p.id ? "border-(--ggs-aksen) bg-(--ggs-aksen) text-white" : "border-[#d8c9b8] bg-white text-[#6b5a4a]"}`}>{p.label}</button>
        ))}
      </div>
      <div className="mb-4 grid grid-cols-[minmax(0,1fr)_auto] gap-2">
        <div className="relative min-w-0"><Search className="absolute left-3 top-3 size-4 text-muted-foreground" /><Input aria-label="Cari bagi hasil karyawan" placeholder="Cari nama karyawan…" value={cari} onChange={(e) => setCari(e.target.value)} className="h-10 bg-card pl-9" /></div>
        <Button type="button" variant="outline" size="icon" title="Segarkan bagi hasil" aria-label="Segarkan bagi hasil" disabled={q.isFetching} onClick={() => void q.refetch()}><RefreshCw className={q.isFetching ? "animate-spin motion-reduce:animate-none" : ""} /></Button>
      </div>
      {q.isLoading ? <p>Memuat…</p> : q.isError ? <p role="alert">Data belum bisa dimuat. Muat ulang halaman.</p> : (
        <>
          <dl className="grid gap-2 sm:grid-cols-3" data-testid="bagi-ringkasan">
            {[["Total tagihan pelanggan", rupiah(r.omzet)], ["Bagian karyawan", rupiah(r.bagian)], ["Untuk studio", rupiah(r.studio)]].map(([label, value]) => (
              <div key={label} className="rounded-xl bg-white px-4 py-3"><dt className="text-xs text-[#8a7b6c]">{label}</dt><dd className="mt-0.5 truncate text-lg font-bold">{value}</dd></div>
            ))}
          </dl>
          <ul className="mt-3 space-y-2" data-testid="bagi-daftar">
            {!r.staf.length && <li className="text-sm text-[#8a7b6c]">Belum ada transaksi yang mencatat karyawan di periode ini. Pilih karyawan dan isi bagi hasil saat menyimpan transaksi di Kasir.</li>}
            {tampil.map((s) => (
              <li key={s.staffId} className="rounded-xl bg-white" data-testid={`bagi-staf-${s.staffId}`}>
                <details>
                  <summary className="grid cursor-pointer grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3">
                    <span className="min-w-0">
                      <span className="block truncate font-semibold">{namaStaf(s.staffId)}</span>
                      <span className="block truncate text-xs text-[#6b5a4a]">{s.jumlah} transaksi · tagihan {rupiah(s.omzet)}</span>
                    </span>
                    <span className="text-right"><span className="block text-xs text-[#8a7b6c]">Bagi hasil</span><span className="block text-lg font-bold text-(--ggs-aksen)">{rupiah(s.bagian)}</span></span>
                  </summary>
                  <ul className="divide-y divide-[#f1e6d8] border-t border-[#f1e6d8] px-4">
                    {s.sales.map((t) => <BarisBagiHasil key={t.id} t={t} />)}
                  </ul>
                </details>
              </li>
            ))}
          </ul>
          {r.staf.length > 0 && !tampil.length && <p className="py-6 text-center text-sm text-muted-foreground">Karyawan tidak ditemukan.</p>}
          <p className="mt-3 text-xs text-[#8a7b6c]">Tekan nama karyawan untuk melihat rincian transaksinya. Tekan Ubah pada transaksi untuk mengganti persen atau rupiahnya; bagian karyawan dihitung ulang. Bagi hasil tidak menambah tagihan pelanggan.</p>
        </>
      )}
    </section>
  );
}

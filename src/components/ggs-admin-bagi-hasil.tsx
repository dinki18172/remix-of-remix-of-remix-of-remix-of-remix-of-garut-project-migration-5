// GGS admin CMS, menu "Bagi hasil karyawan": each employee's share from cashier transactions in a period.
// The share is typed by the admin at the cashier and is never part of the customer's bill.
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import type { Studio } from "@/components/ggs-admin-kasir";
import { rekapPenjualanGgs } from "@/lib/ggs-admin.functions";
import { periodeDashboard, rekapBagiHasil, rupiah, type PeriodeDashboard } from "@/lib/ggs-kasir";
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

export function BagiHasilGgs({ studio }: { studio: Studio }) {
  const rekap = useServerFn(rekapPenjualanGgs);
  const [periode, setPeriode] = useState<PeriodeDashboard>("hari");
  const { from, to } = periodeDashboard(periode, jakartaToday());
  const q = useQuery({ queryKey: ["ggs-sales", "bagi-hasil", from, to], queryFn: () => rekap({ data: { from, to } }), refetchInterval: 60000 });
  const r = rekapBagiHasil((q.data ?? []).filter((s) => s.studio === studio));

  return (
    <section>
      <div className="mb-4 flex gap-1.5 overflow-x-auto pb-1" role="tablist" aria-label="Periode">
        {PERIODE.map((p) => (
          <button key={p.id} type="button" role="tab" aria-selected={periode === p.id} onClick={() => setPeriode(p.id)}
            className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold ${periode === p.id ? "border-(--ggs-aksen) bg-(--ggs-aksen) text-white" : "border-[#d8c9b8] bg-white text-[#6b5a4a]"}`}>{p.label}</button>
        ))}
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
            {r.staf.map((s) => (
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
                    {s.sales.map((t) => (
                      <li key={t.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-2 text-sm">
                        <span className="min-w-0">
                          <span className="block truncate">{t.items.map((i) => `${i.name}${i.qty > 1 ? ` ×${i.qty}` : ""}`).join(", ")}</span>
                          <span className="block truncate text-xs text-[#8a7b6c]">{formatWaktuTransaksi(t.createdAt)} · tagihan {rupiah(t.total)}{t.share?.type === "persen" ? ` · ${t.share.value}%` : ""}</span>
                        </span>
                        <span className="font-semibold">{t.share ? rupiah(t.share.amount) : "—"}</span>
                      </li>
                    ))}
                  </ul>
                </details>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-[#8a7b6c]">Tekan nama karyawan untuk melihat rincian transaksinya. Bagi hasil tidak menambah tagihan pelanggan.</p>
        </>
      )}
    </section>
  );
}

// GGS admin CMS, menu "Transaksi": the complete register for both studios, with corrections,
// permanent deletion and a spreadsheet-friendly download. Backdated sales keep their real date.
import { useMemo, useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Download, Eye, Pencil, Plus, Search, Trash2, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { batalkanPenjualanGgs, semuaPenjualanGgs, ubahPenjualanGgs } from "@/lib/ggs-admin.functions";
import { kembalian, rupiah, totalPenjualan, type GgsSale, type GgsSaleItem } from "@/lib/ggs-kasir";
import { formatWaktuTransaksi, gabungWaktuJakarta, waktuTransaksiJakarta } from "@/lib/ggs-transaksi";
import { deliverFile } from "@/lib/download";
import { discountDateAllowed, jakartaToday, type GgsDiscount } from "../../scripts/ggs-hair-studio/diskon";
import { TEAM_GROUPS } from "../../scripts/ggs-hair-studio/team-data";
import type { Studio } from "./ggs-admin-kasir";

type FilterStudio = "semua" | Studio;
type FilterBayar = "semua" | GgsSale["payment"];
type Draft = {
  id: string; date: string; time: string; studio: Studio; customer: string; staffId: string;
  customerWa: string;
  items: GgsSaleItem[]; payment: GgsSale["payment"]; paid: string; note: string; discountId: string;
};

const namaStaf = (id: string) => {
  if (!id) return "";
  for (const g of TEAM_GROUPS) { const m = g.members.find((x) => x.id === id); if (m) return m.name ?? m.role; }
  return id;
};
const angka = (value: string) => Math.max(0, Math.round(Number(value) || 0));
const draftDari = (s: GgsSale): Draft => ({
  id: s.id, ...waktuTransaksiJakarta(s.createdAt), studio: s.studio, customer: s.customer, staffId: s.staffId,
  customerWa: s.customerWa ?? "",
  items: s.items.map((i) => ({ ...i })), payment: s.payment, paid: String(s.paid), note: s.note, discountId: s.discountId ?? "",
});
const labelStudio = (studio: Studio) => studio === "pria" ? "Cowok · GGS Barber" : "Cewek · GGS Beauty";
const kartu = "rounded-xl border border-[#eadfce] bg-white";

export function TransaksiGgs({ diskon }: { diskon: GgsDiscount[] }) {
  const qc = useQueryClient();
  const daftar = useServerFn(semuaPenjualanGgs);
  const ubah = useServerFn(ubahPenjualanGgs);
  const hapus = useServerFn(batalkanPenjualanGgs);
  const [cari, setCari] = useState("");
  const [studio, setStudio] = useState<FilterStudio>("semua");
  const [bayar, setBayar] = useState<FilterBayar>("semua");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [draft, setDraft] = useState<Draft | null>(null);
  const [targetHapus, setTargetHapus] = useState<GgsSale | null>(null);
  const [detail, setDetail] = useState<GgsSale | null>(null);
  const [pesan, setPesan] = useState("");

  const q = useQuery({
    queryKey: ["ggs-sales", "semua", from, to],
    queryFn: () => daftar({ data: { ...(from ? { from } : {}), ...(to ? { to } : {}) } }),
    refetchInterval: 30000,
  });
  const semua = q.data ?? [];
  const kata = cari.trim().toLowerCase();
  const sales = useMemo(() => semua.filter((s) => {
    if (studio !== "semua" && s.studio !== studio) return false;
    if (bayar !== "semua" && s.payment !== bayar) return false;
    if (!kata) return true;
    const isi = [s.customer, s.customerWa ?? "", s.note, namaStaf(s.staffId), s.discountId ?? "", ...s.items.map((i) => i.name)].join(" ").toLowerCase();
    return isi.includes(kata);
  }), [semua, studio, bayar, kata]);
  const total = sales.reduce((sum, s) => sum + s.total, 0);

  const segarkan = () => { void qc.invalidateQueries({ queryKey: ["ggs-sales"] }); };
  const simpan = useMutation({
    mutationFn: () => {
      if (!draft) throw new Error("Pilih transaksi terlebih dahulu.");
      return ubah({ data: {
        id: draft.id, createdAt: gabungWaktuJakarta(draft.date, draft.time),
        sale: {
          studio: draft.studio, customer: draft.customer.trim(), customerWa: draft.customerWa, staffId: draft.staffId, items: draft.items,
          payment: draft.payment, paid: draft.payment === "tunai" ? angka(draft.paid) : totalPenjualan(draft.items),
          note: draft.note.trim(), ...(draft.discountId ? { discountId: draft.discountId } : {}),
        },
      } });
    },
    onSuccess: () => { setDraft(null); setPesan("Perubahan transaksi tersimpan."); segarkan(); },
    onError: (e) => setPesan(e instanceof Error ? e.message : "Perubahan gagal disimpan."),
  });
  const hapusMutasi = useMutation({
    mutationFn: (id: string) => hapus({ data: { id } }),
    onSuccess: () => { setTargetHapus(null); setPesan("Transaksi dihapus permanen."); segarkan(); },
    onError: () => setPesan("Transaksi gagal dihapus. Coba lagi."),
  });

  const [menyiapkan, setMenyiapkan] = useState<"" | "excel" | "pdf">("");
  const unduh = async (jenis: "excel" | "pdf") => {
    const rentang = from || to ? `${from || "awal"}-sampai-${to || jakartaToday()}` : "semua";
    const periode = from || to ? `${from || "awal"} s.d. ${to || jakartaToday()}` : "Semua transaksi";
    setMenyiapkan(jenis); setPesan("");
    try {
      const { transaksiKeExcel, transaksiKePdf } = await import("@/lib/ggs-ekspor");
      const blob = jenis === "excel" ? await transaksiKeExcel(sales, { namaStaf, periode }) : await transaksiKePdf(sales, { namaStaf, periode });
      setSiapUnduh({ blob, nama: `transaksi-ggs-${rentang}.${jenis === "excel" ? "xlsx" : "pdf"}` });
    } catch { setPesan("File belum berhasil dibuat. Coba lagi."); } finally { setMenyiapkan(""); }
  };
  const [siapUnduh, setSiapUnduh] = useState<{ blob: Blob; nama: string } | null>(null);
  const simpanFile = () => {
    if (!siapUnduh) return;
    void deliverFile(siapUnduh.blob, siapUnduh.nama)
      .then(() => { setPesan(`${sales.length} transaksi diunduh sebagai ${siapUnduh.nama}.`); setSiapUnduh(null); })
      .catch(() => setPesan("Unduhan belum berhasil. Coba lagi."));
  };
  const reset = () => { setCari(""); setStudio("semua"); setBayar("semua"); setFrom(""); setTo(""); };
  const bukaEdit = (s: GgsSale) => { setPesan(""); setDraft(draftDari(s)); };

  return (
    <section className="mt-5" data-testid="ggs-transaksi">
      <dl className="mb-4 grid grid-cols-2 gap-2 lg:grid-cols-4">
        {[["Transaksi", String(sales.length)], ["Total tagihan", rupiah(total)], ["Tunai", rupiah(sales.filter((s) => s.payment === "tunai").reduce((n, s) => n + s.total, 0))], ["Non tunai", rupiah(sales.filter((s) => s.payment !== "tunai").reduce((n, s) => n + s.total, 0))]].map(([label, value]) => <div key={label} className="min-w-0 rounded-lg bg-card p-4 text-card-foreground"><dt className="text-xs opacity-70">{label}</dt><dd className="mt-1 break-words text-lg font-bold tabular-nums">{value}</dd></div>)}
      </dl>
      <div className={`${kartu} p-4`}>
        <div className="grid min-w-0 gap-3 md:grid-cols-2 2xl:grid-cols-[minmax(240px,1fr)_auto_auto_auto] 2xl:items-end">
          <label className="text-xs font-medium text-[#6b5a4a]">Cari transaksi
            <span className="relative mt-1 block"><Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#8a7b6c]" />
              <Input value={cari} onChange={(e) => setCari(e.target.value)} placeholder="Pelanggan, layanan, karyawan, keterangan…" className="h-10 bg-white pl-9" />
            </span>
          </label>
          <div className="flex gap-1 rounded-full bg-[#f5f1e9] p-1" role="group" aria-label="Filter studio transaksi">
            {([["semua", "Semua"], ["pria", "Cowok"], ["wanita", "Cewek"]] as const).map(([id, label]) => (
              <button key={id} type="button" aria-pressed={studio === id} onClick={() => setStudio(id)} data-testid={`transaksi-filter-${id}`}
                className={`rounded-full px-3.5 py-2 text-sm font-semibold ${studio === id ? id === "wanita" ? "bg-[#d81b72] text-white" : "bg-[#111111] text-white" : "text-[#6b5a4a]"}`}>{label}</button>
            ))}
          </div>
          <label className="text-xs font-medium text-[#6b5a4a]">Cara bayar
            <select value={bayar} onChange={(e) => setBayar(e.target.value as FilterBayar)} className="mt-1 h-10 w-full rounded-md border border-[#d8c9b8] bg-white px-3 text-sm xl:w-32">
              <option value="semua">Semua</option><option value="tunai">Tunai</option><option value="qris">QRIS</option><option value="transfer">Transfer</option>
            </select>
          </label>
          <div className="flex flex-wrap items-end gap-2">
            <label className="text-xs font-medium text-[#6b5a4a]">Dari<Input type="date" value={from} max={to || undefined} onChange={(e) => setFrom(e.target.value)} className="mt-1 h-10 w-40 bg-white" /></label>
            <label className="text-xs font-medium text-[#6b5a4a]">Sampai<Input type="date" value={to} min={from || undefined} onChange={(e) => setTo(e.target.value)} className="mt-1 h-10 w-40 bg-white" /></label>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#f1e6d8] pt-3">
          <p className="text-sm text-[#6b5a4a]"><strong className="text-[#2b2118]">{sales.length}</strong> transaksi · <strong className="text-[#2b2118]">{rupiah(total)}</strong>{sales.length !== semua.length ? ` · difilter dari ${semua.length}` : ""}</p>
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="outline" size="icon" title="Segarkan transaksi" aria-label="Segarkan transaksi" disabled={q.isFetching} onClick={() => void q.refetch()}><RefreshCw className={q.isFetching ? "animate-spin motion-reduce:animate-none" : ""} /></Button>
            <Button type="button" variant="outline" size="sm" onClick={reset}>Atur ulang filter</Button>
            <Button type="button" size="sm" variant="outline" onClick={() => void unduh("excel")} disabled={!sales.length || !!menyiapkan}><Download />{menyiapkan === "excel" ? "Menyiapkan…" : "Excel"}</Button>
            <Button type="button" size="sm" variant="outline" onClick={() => void unduh("pdf")} disabled={!sales.length || !!menyiapkan}><Download />{menyiapkan === "pdf" ? "Menyiapkan…" : "PDF"}</Button>
            {siapUnduh && <Button type="button" size="sm" onClick={simpanFile} data-testid="transaksi-unduh"><Download />Unduh file siap</Button>}
          </div>
        </div>
      </div>

      {pesan && <p role="status" className="mt-3 rounded-lg bg-white px-4 py-3 text-sm">{pesan}</p>}
      {q.isLoading ? <p className="mt-5 text-sm">Memuat semua transaksi…</p> : q.isError ? (
        <div role="alert" className="mt-5 rounded-xl bg-white p-4 text-sm">Transaksi belum bisa dimuat. <button type="button" className="font-semibold underline" onClick={() => void q.refetch()}>Coba lagi</button></div>
      ) : !sales.length ? <p className="mt-5 rounded-xl bg-white p-6 text-sm text-[#8a7b6c]">Tidak ada transaksi yang cocok dengan filter.</p> : (
        <>
          <div className={`${kartu} mt-4 hidden overflow-x-auto 2xl:block`}>
            <div className="grid grid-cols-[155px_minmax(240px,1fr)_155px_110px_130px_150px] gap-3 border-b border-[#eadfce] bg-[#faf7f1] px-4 py-3 text-xs font-semibold text-[#8a7b6c]">
              <span>Tanggal & jam</span><span>Pelanggan & layanan</span><span>Studio</span><span>Pembayaran</span><span className="text-right">Total</span><span className="text-center">Aksi</span>
            </div>
            <ul data-testid="transaksi-list-desktop" className="divide-y divide-[#f1e6d8]">
              {sales.map((s) => <BarisDesktop key={s.id} sale={s} diskon={diskon} onDetail={() => setDetail(s)} onEdit={() => bukaEdit(s)} onDelete={() => setTargetHapus(s)} />)}
            </ul>
          </div>
          <ul className="mt-4 space-y-3 2xl:hidden" data-testid="transaksi-list">
            {sales.map((s) => <BarisPonsel key={s.id} sale={s} diskon={diskon} onDetail={() => setDetail(s)} onEdit={() => bukaEdit(s)} onDelete={() => setTargetHapus(s)} />)}
          </ul>
        </>
      )}

      <Dialog open={!!draft} onOpenChange={(open) => { if (!open && !simpan.isPending) setDraft(null); }}>
        <DialogContent className="max-h-[92dvh] max-w-3xl overflow-y-auto bg-[#fffdf9] p-4 sm:p-6" data-testid="transaksi-edit-dialog">
          {draft && <FormEdit draft={draft} setDraft={setDraft} diskon={diskon} pending={simpan.isPending} onSubmit={(e) => { e.preventDefault(); setPesan(""); simpan.mutate(); }} />}
        </DialogContent>
      </Dialog>

      <Dialog open={!!detail} onOpenChange={(open) => { if (!open) setDetail(null); }}>
        <DialogContent className="max-h-[92dvh] max-w-lg overflow-y-auto bg-[#fffdf9]">
          {detail && <DetailTransaksi sale={detail} diskon={diskon} onEdit={() => { const d = detail; setDetail(null); bukaEdit(d); }} onDelete={() => { const d = detail; setDetail(null); setTargetHapus(d); }} />}
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!targetHapus} onOpenChange={(open) => { if (!open) setTargetHapus(null); }}>
        <AlertDialogContent className="bg-white">
          <AlertDialogHeader><AlertDialogTitle>Hapus transaksi permanen?</AlertDialogTitle><AlertDialogDescription>
            {targetHapus ? `${formatWaktuTransaksi(targetHapus.createdAt)} · ${targetHapus.customer || "Pelanggan"} · ${rupiah(targetHapus.total)}. Data tidak bisa dikembalikan.` : ""}
          </AlertDialogDescription></AlertDialogHeader>
          <AlertDialogFooter><AlertDialogCancel>Batal</AlertDialogCancel><AlertDialogAction disabled={hapusMutasi.isPending} onClick={() => { if (targetHapus) hapusMutasi.mutate(targetHapus.id); }} className="bg-red-700 text-white hover:bg-red-800">{hapusMutasi.isPending ? "Menghapus…" : "Hapus permanen"}</AlertDialogAction></AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  );
}

function InfoTransaksi({ sale, diskon }: { sale: GgsSale; diskon: GgsDiscount[] }) {
  const promo = diskon.find((d) => d.id === sale.discountId);
  return <>
    <p className="mt-1 break-words text-sm text-[#6b5a4a]">{sale.items.map((i) => `${i.name}${i.qty > 1 ? ` ×${i.qty}` : ""}`).join(", ")}</p>
    <p className="mt-1 text-xs text-[#8a7b6c]">{namaStaf(sale.staffId) || "Karyawan belum diisi"}{sale.discountId ? ` · Diskon: ${promo?.title ?? sale.discountId}` : ""}</p>
    {sale.note && <p className="mt-1.5 break-words rounded-md bg-[#f8f3eb] px-2 py-1 text-xs text-[#6b5a4a]">Catatan: {sale.note}</p>}
  </>;
}

function TombolAksi({ sale, onDetail, onEdit, onDelete }: { sale: GgsSale; onDetail: () => void; onEdit: () => void; onDelete: () => void }) {
  return <div className="flex items-center justify-center gap-1">
    <button type="button" aria-label={`Detail transaksi ${sale.customer || formatWaktuTransaksi(sale.createdAt)}`} onClick={onDetail} className="grid size-9 place-items-center rounded-lg border border-[#d8c9b8] text-[#6b5a4a]"><Eye className="size-4" /></button>
    <button type="button" aria-label={`Edit transaksi ${sale.customer || formatWaktuTransaksi(sale.createdAt)}`} data-testid={`transaksi-edit-${sale.id}`} onClick={onEdit} className="grid size-9 place-items-center rounded-lg border border-[#d8c9b8] text-[#6b5a4a]"><Pencil className="size-4" /></button>
    <button type="button" aria-label={`Hapus transaksi ${sale.customer || formatWaktuTransaksi(sale.createdAt)}`} onClick={onDelete} className="grid size-9 place-items-center rounded-lg border border-red-200 text-red-700"><Trash2 className="size-4" /></button>
  </div>;
}

function BarisDesktop({ sale: s, diskon, onDetail, onEdit, onDelete }: { sale: GgsSale; diskon: GgsDiscount[]; onDetail: () => void; onEdit: () => void; onDelete: () => void }) {
  return <li className="grid grid-cols-[155px_minmax(240px,1fr)_155px_110px_130px_150px] items-center gap-3 px-4 py-3" data-testid={`transaksi-row-${s.id}`}>
    <p className="text-xs font-medium">{formatWaktuTransaksi(s.createdAt)}</p>
    <div className="min-w-0"><p className="truncate text-sm font-semibold">{s.customer || "Pelanggan"}</p><InfoTransaksi sale={s} diskon={diskon} /></div>
    <p className={`text-xs font-semibold ${s.studio === "wanita" ? "text-[#d81b72]" : "text-[#111111]"}`}>{labelStudio(s.studio)}</p>
    <p className="text-xs uppercase">{s.payment}<span className="mt-0.5 block normal-case text-[#8a7b6c]">Diterima {rupiah(s.paid)}</span></p>
    <p className="text-right text-sm font-bold">{rupiah(s.total)}</p><TombolAksi sale={s} onDetail={onDetail} onEdit={onEdit} onDelete={onDelete} />
  </li>;
}

function BarisPonsel({ sale: s, diskon, onDetail, onEdit, onDelete }: { sale: GgsSale; diskon: GgsDiscount[]; onDetail: () => void; onEdit: () => void; onDelete: () => void }) {
  return <li className={`${kartu} p-4`} data-testid={`transaksi-row-${s.id}`}>
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3"><div className="min-w-0"><p className="text-xs text-[#8a7b6c]">{formatWaktuTransaksi(s.createdAt)}</p><p className="mt-0.5 break-words font-semibold">{s.customer || "Pelanggan"}</p></div><p className="shrink-0 font-bold">{rupiah(s.total)}</p></div>
    <InfoTransaksi sale={s} diskon={diskon} />
    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#f1e6d8] pt-3">
      <p className={`text-xs font-semibold ${s.studio === "wanita" ? "text-[#d81b72]" : "text-[#111111]"}`}>{labelStudio(s.studio)} · {s.payment.toUpperCase()}</p><TombolAksi sale={s} onDetail={onDetail} onEdit={onEdit} onDelete={onDelete} />
    </div>
  </li>;
}

function FormEdit({ draft, setDraft, diskon, pending, onSubmit }: { draft: Draft; setDraft: (d: Draft) => void; diskon: GgsDiscount[]; pending: boolean; onSubmit: (e: FormEvent) => void }) {
  const total = totalPenjualan(draft.items);
  const dibayar = angka(draft.paid);
  const anggota = TEAM_GROUPS.find((g) => g.id === draft.studio)?.members ?? [];
  const promo = diskon.filter((d) => d.audience === draft.studio && discountDateAllowed(d, draft.date));
  const patch = (p: Partial<Draft>) => setDraft({ ...draft, ...p });
  const ubahItem = (index: number, p: Partial<GgsSaleItem>) => patch({ items: draft.items.map((item, i) => i === index ? { ...item, ...p } : item) });
  const kurang = draft.payment === "tunai" && dibayar < total;
  return <form onSubmit={onSubmit}>
    <DialogHeader><DialogTitle>Detail & edit transaksi</DialogTitle><DialogDescription>Ubah tanggal untuk memasukkan data lama, lalu lengkapi layanan, pembayaran, dan keterangan.</DialogDescription></DialogHeader>
    <div className="mt-2 grid gap-3 sm:grid-cols-2">
      <label className="text-sm">Tanggal transaksi<Input required type="date" value={draft.date} onChange={(e) => patch({ date: e.target.value })} className="mt-1 bg-white" data-testid="edit-tanggal" /></label>
      <label className="text-sm">Jam transaksi<Input required type="time" value={draft.time} onChange={(e) => patch({ time: e.target.value })} className="mt-1 bg-white" data-testid="edit-jam" /></label>
      <label className="text-sm">Studio<select value={draft.studio} onChange={(e) => patch({ studio: e.target.value as Studio, staffId: "", discountId: "" })} className="mt-1 h-9 w-full rounded-md border bg-white px-2"><option value="pria">Cowok · GGS Barber</option><option value="wanita">Cewek · GGS Beauty</option></select></label>
      <label className="text-sm">Nama pelanggan<Input value={draft.customer} maxLength={80} onChange={(e) => patch({ customer: e.target.value })} className="mt-1 bg-white" data-testid="edit-pelanggan" /></label>
      <label className="text-sm">Nomor WA (opsional untuk poin)<Input type="tel" value={draft.customerWa} maxLength={30} onChange={(e) => patch({ customerWa: e.target.value })} className="mt-1" /><span className="text-xs text-muted-foreground">Kosong = 0 poin</span></label>
      <label className="text-sm">Dikerjakan oleh<select value={draft.staffId} onChange={(e) => patch({ staffId: e.target.value })} className="mt-1 h-9 w-full rounded-md border bg-white px-2"><option value="">Belum diisi</option>{draft.staffId && !anggota.some((m) => m.id === draft.staffId) && <option value={draft.staffId}>{draft.staffId}</option>}{anggota.map((m) => <option key={m.id} value={m.id}>{m.name ?? m.role}</option>)}</select></label>
      <label className="text-sm">Cara bayar<select value={draft.payment} onChange={(e) => patch({ payment: e.target.value as GgsSale["payment"] })} className="mt-1 h-9 w-full rounded-md border bg-white px-2" data-testid="edit-bayar"><option value="tunai">Tunai</option><option value="qris">QRIS</option><option value="transfer">Transfer</option></select></label>
    </div>

    <div className="mt-5"><div className="flex items-center justify-between gap-2"><h3 className="text-sm font-semibold">Layanan</h3><Button type="button" variant="outline" size="sm" onClick={() => patch({ items: [...draft.items, { name: "", price: 0, qty: 1 }] })}><Plus />Tambah item</Button></div>
      <div className="mt-2 space-y-2">{draft.items.map((item, i) => <div key={i} className="grid grid-cols-[minmax(0,1fr)_64px_36px] items-end gap-2 rounded-lg bg-white p-2 sm:grid-cols-[minmax(0,1fr)_140px_80px_36px]">
        <label className="col-span-3 min-w-0 text-xs sm:col-span-1">Nama<Input required value={item.name} maxLength={120} onChange={(e) => ubahItem(i, { name: e.target.value })} className="mt-1 h-9" /></label>
        <label className="text-xs">Harga<Input required type="number" min={0} max={100000000} value={item.price} onChange={(e) => ubahItem(i, { price: angka(e.target.value) })} className="mt-1 h-9" /></label>
        <label className="text-xs">Jumlah<Input required type="number" min={1} max={99} value={item.qty} onChange={(e) => ubahItem(i, { qty: Math.max(1, Math.min(99, angka(e.target.value))) })} className="mt-1 h-9" /></label>
        <button type="button" aria-label={`Hapus item ${item.name || i + 1}`} disabled={draft.items.length === 1} onClick={() => patch({ items: draft.items.filter((_, k) => k !== i) })} className="grid size-9 place-items-center text-red-700 disabled:opacity-30"><Trash2 className="size-4" /></button>
      </div>)}</div>
    </div>

    <div className="mt-4 grid gap-3 sm:grid-cols-2">
      <label className="text-sm">Diskon<select value={draft.discountId} onChange={(e) => patch({ discountId: e.target.value })} className="mt-1 h-9 w-full rounded-md border bg-white px-2"><option value="">Tanpa diskon</option>{draft.discountId && !promo.some((d) => d.id === draft.discountId) && <option value={draft.discountId}>Diskon tersimpan · {draft.discountId}</option>}{promo.map((d) => <option key={d.id} value={d.id}>{d.title} · {rupiah(d.promoPrice)}</option>)}</select></label>
      {draft.payment === "tunai" && <label className="text-sm">Uang diterima<Input required type="number" min={0} value={draft.paid} onChange={(e) => patch({ paid: e.target.value })} className="mt-1 bg-white" data-testid="edit-diterima" /></label>}
      <label className="text-sm sm:col-span-2">Keterangan / catatan<Textarea value={draft.note} maxLength={200} onChange={(e) => patch({ note: e.target.value })} placeholder="Mis. pelanggan langganan, titipan, atau koreksi pembayaran" className="mt-1 min-h-20 bg-white" data-testid="edit-catatan" /></label>
    </div>
    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white p-4"><div><p className="text-xs text-[#8a7b6c]">Total setelah perubahan</p><p className="text-xl font-bold" data-testid="edit-total">{rupiah(total)}</p>{draft.payment === "tunai" && <p className="text-xs text-[#6b5a4a]">Kembalian {rupiah(kembalian(total, dibayar))}</p>}</div><Button type="submit" disabled={pending || !total || kurang || !draft.date || !draft.time} data-testid="edit-simpan">{pending ? "Menyimpan…" : "Simpan perubahan"}</Button></div>
    {kurang && <p className="mt-2 text-xs text-red-700">Uang diterima minimal sebesar total.</p>}
  </form>;
}

function DetailTransaksi({ sale: s, diskon, onEdit, onDelete }: { sale: GgsSale; diskon: GgsDiscount[]; onEdit: () => void; onDelete: () => void }) {
  const promo = diskon.find((d) => d.id === s.discountId);
  const baris: [string, string][] = [
    ["Tanggal & jam", formatWaktuTransaksi(s.createdAt)], ["Studio", labelStudio(s.studio)], ["Pelanggan", s.customer || "-"],
    ["Nomor WA", s.customerWa ? `+${s.customerWa}` : "Tanpa nomor · tidak mendapat poin"],
    ["Karyawan", namaStaf(s.staffId) || "-"], ["Cara bayar", s.payment.toUpperCase()], ["Uang diterima", rupiah(s.paid)],
    ["Kembalian", rupiah(kembalian(s.total, s.paid))], ["Diskon", s.discountId ? promo?.title ?? s.discountId : "-"],
    ["Bagi hasil karyawan", s.share?.amount ? `${rupiah(s.share.amount)}${s.share.type === "persen" ? ` (${s.share.value}%)` : ""} — tidak masuk tagihan` : "-"],
    ["Keterangan", s.note || "-"], ["ID transaksi", s.id],
  ];
  return <>
    <DialogHeader><DialogTitle>Detail transaksi</DialogTitle><DialogDescription>{s.customer || "Pelanggan"} · {rupiah(s.total)}</DialogDescription></DialogHeader>
    <div className="rounded-xl border border-[#eadfce] bg-white">
      <ul className="divide-y divide-[#f1e6d8]">
        {s.items.map((i, k) => <li key={k} className="flex justify-between gap-3 px-3 py-2 text-sm"><span className="min-w-0">{i.name}{i.qty > 1 ? ` ×${i.qty}` : ""}</span><span className="shrink-0">{rupiah(i.price * i.qty)}</span></li>)}
      </ul>
      <p className="flex justify-between border-t border-[#eadfce] px-3 py-2 font-bold"><span>Total tagihan</span><span>{rupiah(s.total)}</span></p>
    </div>
    <dl className="grid grid-cols-[minmax(0,10rem)_minmax(0,1fr)] gap-x-3 gap-y-2 text-sm">
      {baris.map(([l, v]) => <div key={l} className="contents"><dt className="text-[#8a7b6c]">{l}</dt><dd className="break-words">{v}</dd></div>)}
    </dl>
    <div className="flex justify-end gap-2"><Button variant="outline" onClick={onEdit}><Pencil />Edit</Button><Button variant="outline" className="text-red-700" onClick={onDelete}><Trash2 />Hapus</Button></div>
  </>;
}

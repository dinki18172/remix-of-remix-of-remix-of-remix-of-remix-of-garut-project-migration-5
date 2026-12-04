import { KonfirmasiHapus } from "@/components/ggs-konfirmasi-hapus";
// GGS admin CMS, menu "Kasir": pick services from the studio's price list, take payment, and keep
// the day's transactions (saved in Lovable Cloud, so every device signed in as admin sees the same list).
import { useMemo, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Banknote, CheckCircle2, Minus, Plus, Printer, QrCode, Receipt, Search, ShoppingBag, Trash2, Wallet } from "lucide-react";
import { KertasStruk, StrukDialog, TombolStruk } from "@/components/ggs-struk";
import { buatStruk, poinPelanggan, type Struk } from "@/lib/ggs-struk";
import { normalisasiWa } from "@/lib/ggs-wa";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import CONTENT from "@/data/ggs-hair-studio-content.json";
import { batalkanPenjualanGgs, catatPenjualanGgs, daftarPenjualanGgs } from "@/lib/ggs-admin.functions";
import { bagiHasil, kembalian, ringkasanPenjualan, rupiah, totalPenjualan, type GgsSale, type GgsShare } from "@/lib/ggs-kasir";
import { activeDiscounts, discountDateAllowed, discountOfferPrice, discountPrice, jakartaToday, type GgsDiscount } from "../../scripts/ggs-hair-studio/diskon";
import { TEAM_GROUPS } from "../../scripts/ggs-hair-studio/team-data";

export type Studio = "pria" | "wanita";
type Baris = { key: string; name: string; price: number; qty: number; discountId?: string; discountMin?: number };
type Bayar = GgsSale["payment"];

const LAYANAN = CONTENT.services
  .filter((s) => s.active)
  .map((s) => ({ key: `s${s.id}`, name: s.name, category: s.category, price: s.price, audience: s.audience as Studio }));
const BAYAR: { id: Bayar; label: string }[] = [{ id: "tunai", label: "Tunai" }, { id: "qris", label: "QRIS" }, { id: "transfer", label: "Transfer" }];
const namaStaf = (id: string) => {
  for (const g of TEAM_GROUPS) { const m = g.members.find((x) => x.id === id); if (m) return m.name ?? m.role; }
  return "";
};
const jam = (iso: string) => new Intl.DateTimeFormat("id-ID", { timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit" }).format(new Date(iso));
const angka = (v: string) => Math.max(0, Math.round(Number(v) || 0));
const kartu = "rounded-2xl border border-black/5 bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,.04),0_8px_24px_-12px_rgba(0,0,0,.12)] sm:p-5";

export function KasirGgs({ studio, diskon }: { studio: Studio; diskon: GgsDiscount[] }) {
  const qc = useQueryClient();
  const catat = useServerFn(catatPenjualanGgs);
  const daftar = useServerFn(daftarPenjualanGgs);
  const batalkan = useServerFn(batalkanPenjualanGgs);
  const [keranjang, setKeranjang] = useState<Record<Studio, Baris[]>>({ pria: [], wanita: [] });
  const [cari, setCari] = useState("");
  const [kategori, setKategori] = useState<Record<Studio, string>>({ pria: "", wanita: "" });
  const [pelanggan, setPelanggan] = useState("");
  const [pakaiWa, setPakaiWa] = useState(false);
  const [nomorWa, setNomorWa] = useState("");
  const customerWa = pakaiWa ? normalisasiWa(nomorWa) : "";
  const waSalah = pakaiWa && !customerWa;
  const [staf, setStaf] = useState<Record<Studio, string>>({ pria: "", wanita: "" });
  const [bayar, setBayar] = useState<Bayar>("tunai");
  const [bagi, setBagi] = useState<{ type: GgsShare["type"]; value: string }>({ type: "persen", value: "" });
  const [diterima, setDiterima] = useState("");
  const [lain, setLain] = useState({ name: "", price: "" });
  const [pesan, setPesan] = useState("");
  const [struk, setStruk] = useState<Struk | null>(null);
  const today = jakartaToday();
  const [tanggal, setTanggal] = useState(today);

  const baris = keranjang[studio];
  const total = totalPenjualan(baris);
  const uang = angka(diterima);
  // Employee share: typed by the admin, taken from the studio's takings, never added to the bill.
  const nilaiBagi = bagi.type === "persen" ? Math.min(100, Math.max(0, Number(bagi.value) || 0)) : Math.min(total, angka(bagi.value));
  const share: GgsShare | undefined = staf[studio] && nilaiBagi > 0 ? { type: bagi.type, value: nilaiBagi } : undefined;
  const bagian = bagiHasil(total, share);
  const anggota = TEAM_GROUPS.find((g) => g.id === studio)?.members ?? [];
  const diskonAktif = activeDiscounts(diskon, today).filter((d) => d.audience === studio && discountDateAllowed(d, today));
  const layanan = useMemo(() => LAYANAN.filter((s) => s.audience === studio), [studio]);
  const daftarKategori = useMemo(() => [...new Set(layanan.map((s) => s.category))], [layanan]);
  const kata = cari.trim().toLowerCase();
  const tampil = layanan.filter((s) => (!kategori[studio] || s.category === kategori[studio]) && (!kata || `${s.name} ${s.category}`.toLowerCase().includes(kata)));

  const ubahBaris = (fn: (cur: Baris[]) => Baris[]) => { setPesan(""); setKeranjang((k) => ({ ...k, [studio]: fn(k[studio]) })); };
  const tambah = (item: { key: string; name: string; price: number }) =>
    ubahBaris((cur) => (cur.some((b) => b.key === item.key) ? cur.map((b) => (b.key === item.key ? { ...b, qty: Math.min(99, b.qty + 1) } : b)) : [...cur, { ...item, qty: 1 }]));
  const tambahDiskon = (d: GgsDiscount) => {
    const item: Baris = {
      key: `diskon-${d.id}`, name: d.title, price: d.promoPrice, qty: 1, discountId: d.id,
      ...(d.priceFrom ? { discountMin: d.promoPrice } : {}),
    };
    ubahBaris((cur) => [item, ...cur.filter((b) => !b.discountId)]);
    setPesan(`Diskon ${d.title} dipakai di pesanan.`);
  };

  const q = useQuery({ queryKey: ["ggs-sales", tanggal], queryFn: () => daftar({ data: { date: tanggal } }), refetchInterval: 30000 });
  const penjualan = (q.data ?? []).filter((s) => s.studio === studio);
  const ringkas = ringkasanPenjualan(penjualan);

  const simpan = useMutation({
    mutationFn: () => {
      const discountId = baris.find((b) => b.discountId)?.discountId;
      return catat({ data: {
        studio, customer: pelanggan, customerWa: pakaiWa ? nomorWa : "", staffId: staf[studio], payment: bayar, paid: bayar === "tunai" ? uang : total, note: "",
        ...(discountId ? { discountId } : {}),
        ...(share ? { share } : {}),
        items: baris.map(({ name, price, qty }) => ({ name, price, qty })),
      } });
    },
    onSuccess: (r) => {
      setStruk(buatStruk({ id: r.id, createdAt: r.createdAt, studio, customer: pelanggan, customerWa: r.customerWa, staffId: staf[studio], items: baris.map(({ name, price, qty }) => ({ name, price, qty })), total: r.total, paid: r.paid, payment: bayar, note: "" }, namaStaf(staf[studio])));
      setPesan(`Transaksi ${rupiah(r.total)} tersimpan.${bayar === "tunai" && uang > r.total ? ` Kembalian ${rupiah(kembalian(r.total, uang))}.` : ""}${r.bagian > 0 ? ` Bagi hasil ${namaStaf(staf[studio])} ${rupiah(r.bagian)} dicatat.` : ""}`);
      setKeranjang((k) => ({ ...k, [studio]: [] })); setPelanggan(""); setDiterima(""); setBagi((b) => ({ ...b, value: "" }));
      setTanggal(jakartaToday());
      setNomorWa(""); setPakaiWa(false);
      void qc.invalidateQueries({ queryKey: ["ggs-sales"] });
    },
    onError: () => setPesan("Transaksi gagal disimpan. Coba lagi."),
  });
  const hapus = useMutation({
    mutationFn: (id: string) => batalkan({ data: { id } }),
    onSuccess: () => void qc.invalidateQueries({ queryKey: ["ggs-sales"] }),
  });
  const kurang = bayar === "tunai" && uang < total;
  const draf: Struk = {
    no: "DRAF", waktu: new Intl.DateTimeFormat("id-ID", { timeZone: "Asia/Jakarta", dateStyle: "medium" }).format(new Date()),
    studio, pelanggan, customerWa, karyawan: namaStaf(staf[studio]), bayar, total,
    items: baris.map((b) => ({ name: b.name, qty: b.qty, price: b.price, subtotal: b.price * b.qty })),
    diterima: bayar === "tunai" ? uang : total, kembali: bayar === "tunai" ? kembalian(total, uang) : 0, poin: poinPelanggan(total, customerWa),
  };
  const jumlahItem = baris.reduce((n, b) => n + b.qty, 0);
  const cepat = [...new Set([total, Math.ceil(total / 50000) * 50000, Math.ceil(total / 100000) * 100000])].filter((v) => v > 0).slice(0, 3);

  return (
    <section className="pb-24 lg:pb-0">
      <div className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {[[Receipt, "Transaksi hari ini", String(ringkas.jumlah)], [Wallet, "Omzet hari ini", rupiah(ringkas.total)], [Banknote, "Tunai", rupiah(ringkas.perBayar.tunai)], [QrCode, "Non tunai", rupiah(ringkas.perBayar.qris + ringkas.perBayar.transfer)]].map(([Icon, l, v], n) => {
          const I = Icon as typeof Receipt;
          return (
            <div key={l as string} className={`flex items-center gap-3 rounded-2xl p-3 shadow-sm sm:p-4 ${n === 0 ? "bg-(--ggs-aksen) text-white" : "bg-white"}`}>
              <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${n === 0 ? "bg-white/15" : "bg-(--ggs-aksen-lembut) text-(--ggs-aksen)"}`}><I className="size-5" /></span>
              <div className="min-w-0"><p className="truncate text-[11px] opacity-75">{l as string}</p><p className="truncate text-base font-bold tabular-nums sm:text-lg">{v as string}</p></div>
            </div>
          );
        })}
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-4 lg:grid-cols-[minmax(0,1fr)_clamp(320px,32vw,460px)]">
        <div className={`${kartu} min-w-0`}>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="mr-auto flex items-center gap-2 text-base font-semibold"><ShoppingBag className="size-4 text-(--ggs-aksen)" />Pilih layanan</h2>
            <span className="rounded-full bg-(--ggs-aksen-lembut) px-2.5 py-1 text-xs font-semibold text-(--ggs-aksen)">{tampil.length} layanan</span>
          </div>
          <div className="relative mt-3">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 opacity-50" aria-hidden="true" />
            <Input value={cari} onChange={(e) => setCari(e.target.value)} placeholder="Cari layanan…" aria-label="Cari layanan" className="h-12 rounded-xl bg-black/[.02] pl-10 text-base focus-visible:ring-(--ggs-aksen)" />
          </div>
          <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none]">
            {["", ...daftarKategori].map((k) => {
              const on = kategori[studio] === k;
              return (
                <button key={k || "semua"} type="button" aria-pressed={on} onClick={() => setKategori({ ...kategori, [studio]: k })}
                  className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${on ? "border-(--ggs-aksen) bg-(--ggs-aksen) text-white shadow-sm" : "border-black/10 opacity-75 hover:opacity-100"}`}>
                  {k || "Semua"}
                </button>
              );
            })}
          </div>
          {!!diskonAktif.length && (
            <div className="mt-4" data-testid="kasir-diskon">
              <div className="flex flex-wrap items-baseline justify-between gap-1">
                <h2 className="text-sm font-semibold">Diskon aktif</h2>
                <p className="text-xs opacity-60">Klik untuk memakai di pesanan</p>
              </div>
              <div className="mt-2 flex gap-2 overflow-x-auto pb-2">
                {diskonAktif.map((d) => (
                  <button key={d.id} type="button" onClick={() => tambahDiskon(d)} data-testid={`kasir-diskon-${d.id}`}
                    aria-pressed={baris.some((b) => b.discountId === d.id)}
                    className="min-w-56 shrink-0 rounded-xl border border-dashed border-(--ggs-aksen) bg-(--ggs-aksen-lembut) p-3 text-left transition-transform hover:-translate-y-0.5 aria-pressed:border-solid aria-pressed:ring-2 aria-pressed:ring-(--ggs-aksen)">
                    <span className="block text-xs font-bold text-(--ggs-aksen)">{d.label}</span>
                    <span className="mt-0.5 block text-sm font-semibold">{d.title}</span>
                    <span className="mt-1 flex items-baseline gap-2">
                      <span className="font-bold text-(--ggs-aksen)">{discountOfferPrice(d)}</span>
                      {d.normalPrice && <span className="text-xs line-through opacity-60">{discountPrice(d.normalPrice)}</span>}
                    </span>
                    <span className="mt-1 block text-xs opacity-70">Dipakai {penjualan.filter((s) => s.discountId === d.id).length}× hari ini</span>
                  </button>
                ))}
              </div>
            </div>
          )}
          <div className="mt-3 grid max-h-[520px] grid-cols-[repeat(auto-fill,minmax(min(100%,200px),1fr))] gap-2 overflow-y-auto pr-1 lg:max-h-[max(480px,calc(100dvh-22rem))]" data-testid="kasir-layanan">
            {tampil.map((s) => {
              const qty = baris.find((b) => b.key === s.key)?.qty ?? 0;
              return (
                <button key={s.key} type="button" onClick={() => tambah(s)} data-testid={`kasir-layanan-${s.key}`}
                  className={`group relative flex flex-col justify-between gap-2 rounded-xl border p-3 text-left transition-all duration-150 hover:-translate-y-0.5 hover:border-(--ggs-aksen) hover:shadow-md active:scale-[.98] ${qty ? "border-(--ggs-aksen) bg-(--ggs-aksen-lembut)" : "border-black/10 bg-white"}`}>
                  {qty > 0 && <span className="absolute -right-1.5 -top-1.5 grid size-6 place-items-center rounded-full bg-(--ggs-aksen) text-xs font-bold text-white shadow">{qty}</span>}
                  <span className="min-w-0"><span className="line-clamp-2 text-sm font-semibold leading-snug">{s.name}</span><span className="mt-0.5 block truncate text-[11px] opacity-60">{s.category}</span></span>
                  <span className="flex items-center justify-between"><span className="text-sm font-bold tabular-nums text-(--ggs-aksen)">{rupiah(s.price)}</span><Plus className="size-4 opacity-40 transition-opacity group-hover:opacity-100" /></span>
                </button>
              );
            })}
            {!tampil.length && <p className="text-sm opacity-60">Layanan tidak ditemukan.</p>}
          </div>
        </div>

        <div id="kasir-pesanan" className={`${kartu} min-w-0 scroll-mt-20 lg:sticky lg:top-20`} data-testid="kasir-pesanan">
          <div className="-mx-4 -mt-4 mb-3 flex items-center justify-between rounded-t-2xl bg-(--ggs-aksen) px-4 py-3 text-white sm:-mx-5 sm:-mt-5 sm:px-5">
            <h2 className="text-lg font-semibold">Pesanan</h2>
            <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-semibold">{jumlahItem} item</span>
          </div>
          {!baris.length && <div className="grid place-items-center gap-2 rounded-xl border border-dashed border-black/15 py-8 text-center text-sm opacity-60"><ShoppingBag className="size-6" />Tekan layanan di daftar untuk menambahkannya.</div>}
          <ul className="space-y-2">
            {baris.map((b) => (
              <li key={b.key} className="rounded-xl bg-black/[.025] p-3 animate-in fade-in slide-in-from-right-2">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-semibold">{b.name} {b.discountId && <span className="ml-1 rounded-full bg-(--ggs-aksen-lembut) px-2 py-0.5 text-xs text-(--ggs-aksen)">Diskon</span>}</p>
                  <p className="shrink-0 text-sm font-bold tabular-nums">{rupiah(b.price * b.qty)}</p>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <Input type="number" min={b.discountMin ?? 0} value={b.price || ""} aria-label={`Harga ${b.name}`}
                    disabled={!!b.discountId && b.discountMin === undefined}
                    onChange={(e) => ubahBaris((cur) => cur.map((x) => (x.key === b.key ? { ...x, price: Math.max(x.discountMin ?? 0, angka(e.target.value)) } : x)))} className="h-9 min-w-0 flex-1 bg-white" />
                  {!b.discountId && <button type="button" aria-label={`Kurangi ${b.name}`} className="grid size-9 shrink-0 place-items-center rounded-full border border-black/10 bg-white hover:border-(--ggs-aksen)"
                    onClick={() => ubahBaris((cur) => cur.flatMap((x) => (x.key !== b.key ? [x] : x.qty > 1 ? [{ ...x, qty: x.qty - 1 }] : [])))}><Minus className="size-3.5" /></button>}
                  <span className="w-5 text-center text-sm font-semibold tabular-nums">{b.qty}</span>
                  {!b.discountId && <button type="button" aria-label={`Tambah ${b.name}`} className="grid size-9 shrink-0 place-items-center rounded-full border border-black/10 bg-white hover:border-(--ggs-aksen)"
                    onClick={() => ubahBaris((cur) => cur.map((x) => (x.key === b.key ? { ...x, qty: Math.min(99, x.qty + 1) } : x)))}><Plus className="size-3.5" /></button>}
                  <button type="button" aria-label={`Hapus ${b.name}`} className="grid size-9 shrink-0 place-items-center rounded-full text-destructive hover:bg-destructive/10"
                    onClick={() => ubahBaris((cur) => cur.filter((x) => x.key !== b.key))}><Trash2 className="size-4" /></button>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex flex-wrap gap-2">
            <Input value={lain.name} onChange={(e) => setLain({ ...lain, name: e.target.value })} placeholder="Item lain" aria-label="Nama item lain" maxLength={120} className="h-9 min-w-32 flex-1" />
            <Input type="number" min={0} value={lain.price} onChange={(e) => setLain({ ...lain, price: e.target.value })} placeholder="Harga" aria-label="Harga item lain" className="h-9 w-24" />
            <Button type="button" variant="outline" size="sm" className="h-9" disabled={!lain.name.trim() || angka(lain.price) <= 0}
              onClick={() => { tambah({ key: `x${lain.name.trim().toLowerCase()}`, name: lain.name.trim(), price: angka(lain.price) }); setLain({ name: "", price: "" }); }}><Plus />Tambah</Button>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <label className="text-sm font-medium">Nama pelanggan <span className="font-normal opacity-60">(opsional)</span><Input value={pelanggan} maxLength={80} onChange={(e) => setPelanggan(e.target.value)} className="mt-1 h-10" /></label>
            <label className="text-sm font-medium">Dikerjakan oleh
              <select value={staf[studio]} onChange={(e) => setStaf({ ...staf, [studio]: e.target.value })} className="mt-1 h-10 w-full rounded-md border border-input bg-white px-2 font-normal">
                <option value="">Pilih karyawan</option>
                {anggota.map((m) => <option key={m.id} value={m.id}>{m.name ?? m.role}</option>)}
              </select>
            </label>
          </div>
          <div className="mt-3 space-y-2 border-t border-border pt-3">
            <div className="flex items-center justify-between gap-3"><label htmlFor="kasir-pakai-wa" className="text-sm font-medium">Nomor WA untuk poin</label><Switch id="kasir-pakai-wa" checked={pakaiWa} onCheckedChange={setPakaiWa} /></div>
            {pakaiWa && <label className="block text-sm">Nomor WhatsApp<Input type="tel" inputMode="tel" autoComplete="tel" value={nomorWa} maxLength={30} onChange={(e) => setNomorWa(e.target.value)} placeholder="08… atau +62…" className="mt-1 h-10" aria-invalid={!!nomorWa && waSalah} /></label>}
            <p className="text-xs text-muted-foreground" role="status">{pakaiWa ? customerWa ? `Poin didapat: ${poinPelanggan(total, customerWa).toLocaleString("id-ID")} · WA +${customerWa}` : "Masukkan nomor WA yang valid untuk mendapat poin." : "Tanpa nomor WA · 0 poin"}</p>
          </div>
          <div className="mt-3" data-testid="kasir-bagi-hasil">
            <p className="text-sm font-medium">Bagi hasil karyawan <span className="text-xs font-normal opacity-60">(opsional, tidak masuk tagihan)</span></p>
            <div className="mt-1 flex gap-2">
              <div className="grid shrink-0 grid-cols-2 overflow-hidden rounded-lg border border-black/10" role="group" aria-label="Jenis bagi hasil">
                {([["persen", "%"], ["rupiah", "Rp"]] as const).map(([id, label]) => (
                  <button key={id} type="button" aria-pressed={bagi.type === id} aria-label={id === "persen" ? "Persen" : "Rupiah"} onClick={() => { setBagi({ type: id, value: "" }); setPesan(""); }}
                    className={`h-10 w-11 text-sm font-semibold ${bagi.type === id ? "bg-(--ggs-aksen) text-white" : "opacity-70"}`}>{label}</button>
                ))}
              </div>
              <Input type="number" min={0} max={bagi.type === "persen" ? 100 : undefined} value={bagi.value} disabled={!staf[studio]}
                onChange={(e) => { setBagi({ ...bagi, value: e.target.value }); setPesan(""); }}
                aria-label="Nilai bagi hasil karyawan" placeholder={bagi.type === "persen" ? "mis. 40" : "mis. 25000"} className="h-10 min-w-0 flex-1" />
            </div>
            {!staf[studio] && <p className="mt-1 text-xs opacity-60">Pilih karyawan dulu untuk mengisi bagi hasil.</p>}
          </div>
          <div className="mt-3">
            <p className="text-sm font-medium">Cara bayar</p>
            <div className="mt-1 grid grid-cols-3 gap-1.5">
              {BAYAR.map((b) => (
                <button key={b.id} type="button" aria-pressed={bayar === b.id} onClick={() => { setBayar(b.id); setPesan(""); }}
                  className={`rounded-lg border py-2.5 text-sm font-semibold transition-all ${bayar === b.id ? "border-(--ggs-aksen) bg-(--ggs-aksen) text-white shadow-sm" : "border-black/10 opacity-75 hover:opacity-100"}`}>{b.label}</button>
              ))}
            </div>
          </div>
          {bayar === "tunai" && (
            <div className="mt-3">
              <label className="block text-sm font-medium">Uang diterima<Input type="number" min={0} value={diterima} onChange={(e) => { setDiterima(e.target.value); setPesan(""); }} className="mt-1 h-10 text-base tabular-nums" /></label>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {cepat.map((v, n) => (
                  <Button key={v} type="button" variant="outline" size="sm" className="h-8 rounded-full" disabled={!total} onClick={() => { setDiterima(String(v)); setPesan(""); }}>{n === 0 ? "Uang pas" : rupiah(v)}</Button>
                ))}
              </div>
            </div>
          )}
          <div className="mt-4 rounded-xl bg-(--ggs-aksen-lembut) p-4" data-testid="kasir-kalkulator">
            <p className="text-[11px] font-bold uppercase tracking-wider opacity-60">Tagihan pelanggan</p>
            <dl className="mt-1.5 space-y-1">
              <div className="flex items-baseline justify-between gap-3 text-sm"><dt>{jumlahItem} item</dt><dd className="font-semibold tabular-nums">{rupiah(total)}</dd></div>
              <div className="grid gap-1 border-t border-black/10 pt-1.5"><dt className="text-sm font-semibold">Total dibayar pelanggan</dt><dd className="break-words text-2xl font-bold tabular-nums text-(--ggs-aksen) sm:text-3xl" data-testid="kasir-total">{rupiah(total)}</dd></div>
              {bayar === "tunai" && <>
                <div className="flex items-baseline justify-between gap-3 text-sm"><dt>Uang diterima</dt><dd className="font-semibold tabular-nums">{rupiah(uang)}</dd></div>
                <div className="flex items-baseline justify-between gap-3 text-sm"><dt>Kembalian</dt><dd className="text-lg font-bold tabular-nums" data-testid="kasir-kembalian">{rupiah(kembalian(total, uang))}</dd></div>
              </>}
            </dl>
          </div>
          {bagian > 0 && (
            <div className="mt-2 rounded-xl border border-dashed border-black/20 p-3" data-testid="kasir-pembagian">
              <p className="text-[11px] font-bold uppercase tracking-wider opacity-60">Pembagian hasil · di luar tagihan</p>
              <dl className="mt-1.5 space-y-1 text-sm">
                <div className="flex items-baseline justify-between gap-3"><dt className="min-w-0 truncate">{namaStaf(staf[studio])}{share?.type === "persen" ? ` (${share.value}%)` : ""}</dt><dd className="font-semibold" data-testid="kasir-bagian-karyawan">{rupiah(bagian)}</dd></div>
                <div className="flex items-baseline justify-between gap-3"><dt>Untuk studio</dt><dd className="font-semibold" data-testid="kasir-bagian-studio">{rupiah(total - bagian)}</dd></div>
              </dl>
              <p className="mt-1.5 text-xs opacity-60">Pelanggan tetap membayar {rupiah(total)}. Bagian karyawan tercatat di menu Bagi hasil karyawan.</p>
            </div>
          )}
          <Button type="button" className="mt-3 h-12 w-full rounded-xl bg-(--ggs-aksen) text-base text-white shadow-lg hover:bg-(--ggs-aksen-tua)" disabled={!baris.length || !total || kurang || waSalah || simpan.isPending} onClick={() => simpan.mutate()}>
            {simpan.isPending ? "Menyimpan…" : <><CheckCircle2 />Simpan transaksi</>}
          </Button>
          {kurang && !!baris.length && <p className="mt-2 text-xs opacity-60">Isi uang diterima minimal sebesar total.</p>}
          {pesan && <div role="status" className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-black/[.03] p-2.5 text-sm font-medium"><span>{pesan}</span>{struk && <Button type="button" size="sm" variant="outline" onClick={() => setStruk({ ...struk })}><Printer />Struk</Button>}</div>}
        </div>
      </div>

      <div className={`${kartu} mt-6`} data-testid="kasir-preview-bill">
        <div className="grid items-start gap-5 md:grid-cols-[260px_minmax(0,1fr)]">
          <KertasStruk struk={struk ?? draf} />
          <div className="min-w-0 space-y-3">
            <h2 className="text-lg font-semibold">Preview bill</h2>
            <p className="text-sm opacity-70">{struk ? `Struk transaksi terakhir (${struk.no}). Mulai pesanan baru untuk melihat draf berikutnya.` : "Bill ikut berubah saat Anda menambah layanan. Bisa dicetak, diunduh PDF, atau dikirim ke WhatsApp pelanggan."}</p>
            <TombolStruk struk={struk ?? draf} disabled={!struk && !baris.length} />
            {struk && baris.length > 0 && <Button type="button" variant="ghost" size="sm" onClick={() => setStruk(null)}>Tampilkan draf pesanan sekarang</Button>}
            <p className="text-xs opacity-60">Bagi hasil karyawan tidak pernah tercetak di bill.</p>
          </div>
        </div>
      </div>

      <div className={`${kartu} mt-6`}>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-lg font-semibold">Transaksi</h2>
          <label className="text-sm">Tanggal<Input type="date" value={tanggal} onChange={(e) => e.target.value && setTanggal(e.target.value)} className="mt-1 h-9 w-44 bg-white" /></label>
        </div>
        <dl className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5" data-testid="kasir-ringkasan">
          {[["Transaksi", String(ringkas.jumlah)], ["Total", rupiah(ringkas.total)], ["Tunai", rupiah(ringkas.perBayar.tunai)], ["QRIS", rupiah(ringkas.perBayar.qris)], ["Transfer", rupiah(ringkas.perBayar.transfer)]].map(([label, value]) => (
            <div key={label} className="rounded-xl bg-(--ggs-aksen-lembut) px-4 py-3"><dt className="text-xs opacity-60">{label}</dt><dd className="mt-0.5 truncate text-base font-bold tabular-nums">{value}</dd></div>
          ))}
        </dl>
        <ul className="mt-3 divide-y divide-black/5" data-testid="kasir-riwayat">
          {q.isLoading ? <li className="py-3 text-sm">Memuat…</li> : q.isError ? <li role="alert" className="py-3 text-sm">Transaksi belum bisa dimuat.</li> : !penjualan.length ? <li className="py-3 text-sm opacity-60">Belum ada transaksi di tanggal ini.</li> : penjualan.map((s) => (
            <li key={s.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">{jam(s.createdAt)} · {s.customer || "Pelanggan"}{namaStaf(s.staffId) ? ` · ${namaStaf(s.staffId)}` : ""}</p>
                <p className="truncate text-xs opacity-70">{s.items.map((i) => `${i.name}${i.qty > 1 ? ` ×${i.qty}` : ""}`).join(", ")}</p>
              </div>
              <div className="flex max-w-full flex-wrap items-center justify-end gap-1 sm:gap-3">
                <div className="text-right"><p className="text-sm font-bold tabular-nums">{rupiah(s.total)}</p><p className="text-xs uppercase opacity-60">{s.payment}{s.discountId ? " · Diskon" : ""}</p>{!!s.share?.amount && <p className="text-xs opacity-60">Bagi hasil {rupiah(s.share.amount)}</p>}</div>
                <button type="button" aria-label={`Struk transaksi ${jam(s.createdAt)}`} onClick={() => setStruk(buatStruk(s, namaStaf(s.staffId)))} className="grid size-9 place-items-center rounded-full hover:bg-(--ggs-aksen-lembut)"><Printer className="size-4" /></button>
                <KonfirmasiHapus judul="Batalkan transaksi ini?" keterangan={`${jam(s.createdAt)} · ${s.customer || "Pelanggan"} · ${rupiah(s.total)}. Transaksi dihapus dan tidak bisa dikembalikan.`} tombol="Ya, batalkan" onHapus={() => hapus.mutate(s.id)}>
                  <button type="button" aria-label={`Batalkan transaksi ${jam(s.createdAt)}`} disabled={hapus.isPending} className="grid size-9 place-items-center rounded-full text-destructive hover:bg-destructive/10"><Trash2 className="size-4" /></button>
                </KonfirmasiHapus>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {!!baris.length && (
        <a href="#kasir-pesanan" className="fixed inset-x-3 bottom-3 z-30 flex items-center justify-between rounded-2xl bg-(--ggs-aksen) px-4 py-3 text-white shadow-2xl lg:hidden">
          <span className="text-sm"><span className="font-semibold">{jumlahItem} item</span> · Lihat pesanan</span>
          <span className="text-lg font-bold tabular-nums">{rupiah(total)}</span>
        </a>
      )}
      <StrukDialog struk={struk} onClose={() => setStruk(null)} />
    </section>
  );
}

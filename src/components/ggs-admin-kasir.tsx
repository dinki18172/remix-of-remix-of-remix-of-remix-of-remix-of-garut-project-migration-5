import { KonfirmasiHapus } from "@/components/ggs-konfirmasi-hapus";
// GGS admin CMS, menu "Kasir": pick services from the studio's price list, take payment, and keep
// the day's transactions (saved in Lovable Cloud, so every device signed in as admin sees the same list).
import { useMemo, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Minus, Plus, Search, Trash2 } from "lucide-react";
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
const kartu = "rounded-xl bg-white p-4";

export function KasirGgs({ studio, diskon }: { studio: Studio; diskon: GgsDiscount[] }) {
  const qc = useQueryClient();
  const catat = useServerFn(catatPenjualanGgs);
  const daftar = useServerFn(daftarPenjualanGgs);
  const batalkan = useServerFn(batalkanPenjualanGgs);
  const [keranjang, setKeranjang] = useState<Record<Studio, Baris[]>>({ pria: [], wanita: [] });
  const [cari, setCari] = useState("");
  const [kategori, setKategori] = useState<Record<Studio, string>>({ pria: "", wanita: "" });
  const [pelanggan, setPelanggan] = useState("");
  const [staf, setStaf] = useState<Record<Studio, string>>({ pria: "", wanita: "" });
  const [bayar, setBayar] = useState<Bayar>("tunai");
  const [bagi, setBagi] = useState<{ type: GgsShare["type"]; value: string }>({ type: "persen", value: "" });
  const [diterima, setDiterima] = useState("");
  const [lain, setLain] = useState({ name: "", price: "" });
  const [pesan, setPesan] = useState("");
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
        studio, customer: pelanggan, staffId: staf[studio], payment: bayar, paid: bayar === "tunai" ? uang : total, note: "",
        ...(discountId ? { discountId } : {}),
        ...(share ? { share } : {}),
        items: baris.map(({ name, price, qty }) => ({ name, price, qty })),
      } });
    },
    onSuccess: (r) => {
      setPesan(`Transaksi ${rupiah(r.total)} tersimpan.${bayar === "tunai" && uang > r.total ? ` Kembalian ${rupiah(kembalian(r.total, uang))}.` : ""}${r.bagian > 0 ? ` Bagi hasil ${namaStaf(staf[studio])} ${rupiah(r.bagian)} dicatat.` : ""}`);
      setKeranjang((k) => ({ ...k, [studio]: [] })); setPelanggan(""); setDiterima(""); setBagi((b) => ({ ...b, value: "" }));
      setTanggal(jakartaToday());
      void qc.invalidateQueries({ queryKey: ["ggs-sales"] });
    },
    onError: () => setPesan("Transaksi gagal disimpan. Coba lagi."),
  });
  const hapus = useMutation({
    mutationFn: (id: string) => batalkan({ data: { id } }),
    onSuccess: () => void qc.invalidateQueries({ queryKey: ["ggs-sales"] }),
  });
  const kurang = bayar === "tunai" && uang < total;

  return (
    <section>
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-4 lg:grid-cols-[minmax(0,1fr)_clamp(300px,30vw,440px)]">
        <div className={`${kartu} min-w-0`}>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#8a7b6c]" aria-hidden="true" />
            <Input value={cari} onChange={(e) => setCari(e.target.value)} placeholder="Cari layanan…" aria-label="Cari layanan" className="h-11 pl-9" />
          </div>
          <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1">
            {["", ...daftarKategori].map((k) => {
              const on = kategori[studio] === k;
              return (
                <button key={k || "semua"} type="button" aria-pressed={on} onClick={() => setKategori({ ...kategori, [studio]: k })}
                  className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-semibold ${on ? "border-(--ggs-aksen) bg-(--ggs-aksen) text-white" : "border-[#d8c9b8] text-[#6b5a4a]"}`}>
                  {k || "Semua"}
                </button>
              );
            })}
          </div>
          {!!diskonAktif.length && (
            <div className="mt-4" data-testid="kasir-diskon">
              <div className="flex flex-wrap items-baseline justify-between gap-1">
                <h2 className="text-sm font-semibold">Diskon aktif</h2>
                <p className="text-xs text-[#8a7b6c]">Klik untuk memakai di pesanan</p>
              </div>
              <div className="mt-2 flex gap-2 overflow-x-auto pb-2">
                {diskonAktif.map((d) => (
                  <button key={d.id} type="button" onClick={() => tambahDiskon(d)} data-testid={`kasir-diskon-${d.id}`}
                    aria-pressed={baris.some((b) => b.discountId === d.id)}
                    className="min-w-56 shrink-0 rounded-xl border border-(--ggs-aksen) bg-(--ggs-aksen-lembut) p-3 text-left">
                    <span className="block text-xs font-bold text-(--ggs-aksen)">{d.label}</span>
                    <span className="mt-0.5 block text-sm font-semibold">{d.title}</span>
                    <span className="mt-1 flex items-baseline gap-2">
                      <span className="font-bold text-(--ggs-aksen)">{discountOfferPrice(d)}</span>
                      {d.normalPrice && <span className="text-xs line-through opacity-60">{discountPrice(d.normalPrice)}</span>}
                    </span>
                    <span className="mt-1 block text-xs text-[#6b5a4a]">Dipakai {penjualan.filter((s) => s.discountId === d.id).length}× hari ini</span>
                  </button>
                ))}
              </div>
            </div>
          )}
          <div className="mt-3 grid max-h-[480px] grid-cols-[repeat(auto-fill,minmax(min(100%,230px),1fr))] gap-2 overflow-y-auto pr-1 lg:max-h-[max(480px,calc(100dvh-21rem))]" data-testid="kasir-layanan">
            {tampil.map((s) => (
              <button key={s.key} type="button" onClick={() => tambah(s)} data-testid={`kasir-layanan-${s.key}`}
                className="flex items-center gap-3 rounded-lg border border-[#eadfce] px-3 py-2.5 text-left transition-colors hover:border-(--ggs-aksen) hover:bg-(--ggs-aksen-lembut)">
                <span className="min-w-0 flex-1"><span className="block truncate text-sm font-semibold">{s.name}</span><span className="block truncate text-xs text-[#8a7b6c]">{s.category}</span></span>
                <span className="shrink-0 text-sm font-semibold text-(--ggs-aksen)">{rupiah(s.price)}</span>
              </button>
            ))}
            {!tampil.length && <p className="text-sm text-[#8a7b6c]">Layanan tidak ditemukan.</p>}
          </div>
        </div>

        <div className={`${kartu} min-w-0 lg:sticky lg:top-20`} data-testid="kasir-pesanan">
          <h2 className="text-lg font-semibold">Pesanan</h2>
          {!baris.length && <p className="mt-2 text-sm text-[#8a7b6c]">Tekan layanan di daftar untuk menambahkannya.</p>}
          <ul className="mt-3 space-y-3">
            {baris.map((b) => (
              <li key={b.key} className="border-b border-[#f1e6d8] pb-3">
                <p className="text-sm font-semibold">{b.name} {b.discountId && <span className="ml-1 rounded-full bg-(--ggs-aksen-lembut) px-2 py-0.5 text-xs text-(--ggs-aksen)">Diskon</span>}</p>
                <div className="mt-1.5 flex items-center gap-2">
                  <Input type="number" min={b.discountMin ?? 0} value={b.price || ""} aria-label={`Harga ${b.name}`}
                    disabled={!!b.discountId && b.discountMin === undefined}
                    onChange={(e) => ubahBaris((cur) => cur.map((x) => (x.key === b.key ? { ...x, price: Math.max(x.discountMin ?? 0, angka(e.target.value)) } : x)))} className="h-9 min-w-0 flex-1" />
                  {!b.discountId && <button type="button" aria-label={`Kurangi ${b.name}`} className="grid size-8 shrink-0 place-items-center rounded-full border border-[#d8c9b8]"
                    onClick={() => ubahBaris((cur) => cur.flatMap((x) => (x.key !== b.key ? [x] : x.qty > 1 ? [{ ...x, qty: x.qty - 1 }] : [])))}><Minus className="size-3.5" /></button>}
                  <span className="w-5 text-center text-sm font-semibold">{b.qty}</span>
                  {!b.discountId && <button type="button" aria-label={`Tambah ${b.name}`} className="grid size-8 shrink-0 place-items-center rounded-full border border-[#d8c9b8]"
                    onClick={() => ubahBaris((cur) => cur.map((x) => (x.key === b.key ? { ...x, qty: Math.min(99, x.qty + 1) } : x)))}><Plus className="size-3.5" /></button>}
                  <button type="button" aria-label={`Hapus ${b.name}`} className="grid size-8 shrink-0 place-items-center text-red-700"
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
          <div className="mt-4 grid gap-3">
            <label className="text-sm">Nama pelanggan (opsional)<Input value={pelanggan} maxLength={80} onChange={(e) => setPelanggan(e.target.value)} className="mt-1 h-9" /></label>
            <label className="text-sm">Dikerjakan oleh
              <select value={staf[studio]} onChange={(e) => setStaf({ ...staf, [studio]: e.target.value })} className="mt-1 h-9 w-full rounded-md border px-2">
                <option value="">Pilih karyawan</option>
                {anggota.map((m) => <option key={m.id} value={m.id}>{m.name ?? m.role}</option>)}
              </select>
            </label>
            <div data-testid="kasir-bagi-hasil">
              <p className="text-sm">Bagi hasil karyawan <span className="text-xs text-[#8a7b6c]">(opsional, tidak masuk tagihan)</span></p>
              <div className="mt-1 flex gap-2">
                <div className="grid shrink-0 grid-cols-2 overflow-hidden rounded-lg border border-[#d8c9b8]" role="group" aria-label="Jenis bagi hasil">
                  {([["persen", "%"], ["rupiah", "Rp"]] as const).map(([id, label]) => (
                    <button key={id} type="button" aria-pressed={bagi.type === id} aria-label={id === "persen" ? "Persen" : "Rupiah"} onClick={() => { setBagi({ type: id, value: "" }); setPesan(""); }}
                      className={`h-9 w-11 text-sm font-semibold ${bagi.type === id ? "bg-(--ggs-aksen) text-white" : "text-[#6b5a4a]"}`}>{label}</button>
                  ))}
                </div>
                <Input type="number" min={0} max={bagi.type === "persen" ? 100 : undefined} value={bagi.value} disabled={!staf[studio]}
                  onChange={(e) => { setBagi({ ...bagi, value: e.target.value }); setPesan(""); }}
                  aria-label="Nilai bagi hasil karyawan" placeholder={bagi.type === "persen" ? "mis. 40" : "mis. 25000"} className="h-9 min-w-0 flex-1" />
              </div>
              {!staf[studio] && <p className="mt-1 text-xs text-[#8a7b6c]">Pilih karyawan dulu untuk mengisi bagi hasil.</p>}
            </div>
            <div>
              <p className="text-sm">Cara bayar</p>
              <div className="mt-1 grid grid-cols-3 gap-1.5">
                {BAYAR.map((b) => (
                  <button key={b.id} type="button" aria-pressed={bayar === b.id} onClick={() => { setBayar(b.id); setPesan(""); }}
                    className={`rounded-lg border py-2 text-sm font-semibold ${bayar === b.id ? "border-[#2f7a4d] bg-[#2f7a4d] text-white" : "border-[#d8c9b8] text-[#6b5a4a]"}`}>{b.label}</button>
                ))}
              </div>
            </div>
            {bayar === "tunai" && (
              <div className="flex items-end gap-2">
                <label className="min-w-0 flex-1 text-sm">Uang diterima<Input type="number" min={0} value={diterima} onChange={(e) => { setDiterima(e.target.value); setPesan(""); }} className="mt-1 h-9" /></label>
                <Button type="button" variant="outline" size="sm" className="h-9" disabled={!total} onClick={() => setDiterima(String(total))}>Uang pas</Button>
              </div>
            )}
          </div>
          <div className="mt-4 rounded-xl border border-[#eadfce] bg-[#fbf7f0] p-3" data-testid="kasir-kalkulator">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#8a7b6c]">Tagihan pelanggan</p>
            <dl className="mt-1.5 space-y-1">
              <div className="flex items-baseline justify-between gap-3 text-sm"><dt>{baris.reduce((n, b) => n + b.qty, 0)} item</dt><dd className="font-semibold">{rupiah(total)}</dd></div>
              <div className="flex items-baseline justify-between gap-3 border-t border-[#eadfce] pt-1.5"><dt className="text-sm font-semibold">Total dibayar pelanggan</dt><dd className="text-2xl font-bold text-(--ggs-aksen)" data-testid="kasir-total">{rupiah(total)}</dd></div>
              {bayar === "tunai" && <>
                <div className="flex items-baseline justify-between gap-3 text-sm"><dt>Uang diterima</dt><dd className="font-semibold">{rupiah(uang)}</dd></div>
                <div className="flex items-baseline justify-between gap-3 text-sm"><dt>Kembalian</dt><dd className="font-semibold" data-testid="kasir-kembalian">{rupiah(kembalian(total, uang))}</dd></div>
              </>}
            </dl>
          </div>
          {bagian > 0 && (
            <div className="mt-2 rounded-xl border border-dashed border-[#c9b79f] p-3" data-testid="kasir-pembagian">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#8a7b6c]">Pembagian hasil · di luar tagihan</p>
              <dl className="mt-1.5 space-y-1 text-sm">
                <div className="flex items-baseline justify-between gap-3"><dt className="min-w-0 truncate">{namaStaf(staf[studio])}{share?.type === "persen" ? ` (${share.value}%)` : ""}</dt><dd className="font-semibold" data-testid="kasir-bagian-karyawan">{rupiah(bagian)}</dd></div>
                <div className="flex items-baseline justify-between gap-3"><dt>Untuk studio</dt><dd className="font-semibold" data-testid="kasir-bagian-studio">{rupiah(total - bagian)}</dd></div>
              </dl>
              <p className="mt-1.5 text-xs text-[#8a7b6c]">Pelanggan tetap membayar {rupiah(total)}. Bagian karyawan tercatat di menu Bagi hasil karyawan.</p>
            </div>
          )}
          <Button type="button" className="mt-3 h-11 w-full bg-(--ggs-aksen) text-white hover:bg-(--ggs-aksen-tua)" disabled={!baris.length || !total || kurang || simpan.isPending} onClick={() => simpan.mutate()}>
            {simpan.isPending ? "Menyimpan…" : "Simpan transaksi"}
          </Button>
          {kurang && !!baris.length && <p className="mt-2 text-xs text-[#8a7b6c]">Isi uang diterima minimal sebesar total.</p>}
          {pesan && <p role="status" className="mt-2 text-sm font-medium">{pesan}</p>}
        </div>
      </div>

      <div className="mt-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-lg font-semibold">Transaksi</h2>
          <label className="text-sm">Tanggal<Input type="date" value={tanggal} onChange={(e) => e.target.value && setTanggal(e.target.value)} className="mt-1 h-9 w-44 bg-white" /></label>
        </div>
        <dl className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5" data-testid="kasir-ringkasan">
          {[["Transaksi", String(ringkas.jumlah)], ["Total", rupiah(ringkas.total)], ["Tunai", rupiah(ringkas.perBayar.tunai)], ["QRIS", rupiah(ringkas.perBayar.qris)], ["Transfer", rupiah(ringkas.perBayar.transfer)]].map(([label, value]) => (
            <div key={label} className="rounded-xl bg-white px-4 py-3"><dt className="text-xs text-[#8a7b6c]">{label}</dt><dd className="mt-0.5 truncate text-base font-bold">{value}</dd></div>
          ))}
        </dl>
        <ul className="mt-3 space-y-2" data-testid="kasir-riwayat">
          {q.isLoading ? <li className="text-sm">Memuat…</li> : q.isError ? <li role="alert" className="text-sm">Transaksi belum bisa dimuat.</li> : !penjualan.length ? <li className="text-sm text-[#8a7b6c]">Belum ada transaksi di tanggal ini.</li> : penjualan.map((s) => (
            <li key={s.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl bg-white px-4 py-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">{jam(s.createdAt)} · {s.customer || "Pelanggan"}{namaStaf(s.staffId) ? ` · ${namaStaf(s.staffId)}` : ""}</p>
                <p className="truncate text-xs text-[#6b5a4a]">{s.items.map((i) => `${i.name}${i.qty > 1 ? ` ×${i.qty}` : ""}`).join(", ")}</p>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <div className="text-right"><p className="text-sm font-bold">{rupiah(s.total)}</p><p className="text-xs uppercase text-[#8a7b6c]">{s.payment}{s.discountId ? " · Diskon" : ""}</p>{!!s.share?.amount && <p className="text-xs text-[#8a7b6c]">Bagi hasil {rupiah(s.share.amount)}</p>}</div>
                <KonfirmasiHapus judul="Batalkan transaksi ini?" keterangan={`${jam(s.createdAt)} · ${s.customer || "Pelanggan"} · ${rupiah(s.total)}. Transaksi dihapus dan tidak bisa dikembalikan.`} tombol="Ya, batalkan" onHapus={() => hapus.mutate(s.id)}>
                  <button type="button" aria-label={`Batalkan transaksi ${jam(s.createdAt)}`} disabled={hapus.isPending} className="grid size-8 place-items-center text-red-700"><Trash2 className="size-4" /></button>
                </KonfirmasiHapus>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

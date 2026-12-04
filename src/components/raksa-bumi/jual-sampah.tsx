import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Plus, Recycle, Scale, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { KATALOG_SAMPAH, LANGKAH_JUAL_SAMPAH, tambahJenisKeItems, SARAN_JENIS_SAMPAH, pengajuanSampahWaUrl, totalBeratSampah, validasiPengajuanSampah, type ItemSampah } from "@/data/raksa-jual-sampah";
import { SaranAiSampah } from "@/components/raksa-bumi/saran-ai";
import logo from "@/assets/raksa-bumi-logo.jpg";

const itemBaru = (): ItemSampah => ({ jenis: "", berat: "", kondisi: "Sudah dipilah" });

export function JualSampahRaksa() {
  const [items, setItems] = useState<ItemSampah[]>([itemBaru()]);
  const [nama, setNama] = useState("");
  const [lokasi, setLokasi] = useState("");
  const [catatan, setCatatan] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [review, setReview] = useState(false);
  const data = { nama, lokasi, catatan, items };
  const url = pengajuanSampahWaUrl(data);
  const total = totalBeratSampah(items).toLocaleString("id-ID", { maximumFractionDigits: 3 });
  function ubah(index: number, key: keyof ItemSampah, value: string) {
    setItems((prev) => prev.map((item, i) => i === index ? { ...item, [key]: value } : item));
    setReview(false);
  }
  function periksa(event: FormEvent) {
    event.preventDefault();
    const pesan = validasiPengajuanSampah(data);
    setError(pesan);
    setReview(!pesan);
  }
  return <main data-no-deer className="rb-sale mx-auto max-w-5xl">
    <div className="rb-sale-intro mb-7 flex items-center gap-4 border-b pb-6">
      <img src={logo} width={72} height={72} className="h-16 w-16 shrink-0 rounded-lg object-cover" alt="Raksa Bumi Garut" />
      <div><p className="rb-section-kicker flex items-center gap-2"><Recycle className="h-4 w-4" /> Semua jenis daur ulang</p><p className="mt-2 text-sm leading-relaxed">Raksa Bumi menerima semua sampah yang bisa didaur ulang.</p></div>
    </div>
    <SaranAiSampah onPakai={(k) => { setItems((prev) => prev.some((i) => i.jenis === k) ? prev : tambahJenisKeItems(prev, k)); setReview(false); }} />
    <section aria-labelledby="rb-katalog" className="mb-8">
      <h2 id="rb-katalog" className="na-display text-lg">Jenis sampah yang diterima</h2>
      <p className="rb-section-muted mt-1 text-xs">Ketuk jenis untuk menambahkannya ke formulir. Bahan daur ulang lain tetap boleh diajukan.</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {KATALOG_SAMPAH.map((k) => { const dipilih = items.some((item) => item.jenis === k.jenis); return <button key={k.jenis} type="button" aria-pressed={dipilih} onClick={() => { if (!dipilih) { setItems((prev) => tambahJenisKeItems(prev, k.jenis)); setReview(false); } }} className="rb-card rounded-lg p-4 text-left transition-transform active:scale-[.98] aria-pressed:ring-2 aria-pressed:ring-current">
          <span className="flex items-center justify-between gap-2 font-bold">{k.jenis}{dipilih ? <Check className="h-4 w-4 shrink-0" /> : <Plus className="h-4 w-4 shrink-0" />}</span>
          <span className="rb-section-muted mt-1 block text-xs leading-relaxed">{k.contoh}</span>
        </button>; })}
      </div>
      <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {LANGKAH_JUAL_SAMPAH.map((l) => <li key={l.judul} className="border-l-2 pl-3"><p className="text-sm font-bold">{l.judul}</p><p className="rb-section-muted mt-1 text-xs leading-relaxed">{l.isi}</p></li>)}
      </ol>
    </section>
    <form onSubmit={periksa} className="grid gap-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
      <div className="min-w-0">
        <h2 className="na-display text-lg">Sampah yang ingin dijual</h2>
        <p className="rb-section-muted mt-2 text-xs leading-relaxed">Plastik, kertas, kardus, logam, kaca, tekstil, karet, dan bahan lain yang bisa didaur ulang.</p>
        <datalist id="rb-jenis-sampah">{SARAN_JENIS_SAMPAH.map((jenis) => <option key={jenis} value={jenis} />)}</datalist>
        <div className="mt-4 space-y-3">
          {items.map((item, i) => <fieldset key={i} className="rb-card rounded-lg p-4">
            <legend className="sr-only">Sampah {i + 1}</legend>
            <div className="mb-3 flex items-center justify-between"><p className="rb-section-kicker text-xs">Jenis {i + 1}</p><Button type="button" variant="ghost" size="icon" disabled={items.length === 1} aria-label={`Hapus sampah ${i + 1}`} title="Hapus jenis sampah" onClick={() => { setItems((prev) => prev.filter((_, index) => index !== i)); setReview(false); }}><Trash2 /></Button></div>
            <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_7rem]">
              <label className="rb-sale-label">Jenis sampah<input list="rb-jenis-sampah" aria-label={`Jenis sampah ${i + 1}`} maxLength={100} value={item.jenis} onChange={(e) => ubah(i, "jenis", e.target.value)} placeholder="Contoh: botol plastik" required /></label>
              <label className="rb-sale-label">Berat (kg)<input aria-label={`Berat sampah ${i + 1}`} inputMode="decimal" value={item.berat} onChange={(e) => ubah(i, "berat", e.target.value)} placeholder="0" required /></label>
            </div>
            <label className="rb-sale-label mt-3">Kondisi<select aria-label={`Kondisi sampah ${i + 1}`} value={item.kondisi} onChange={(e) => ubah(i, "kondisi", e.target.value)}><option>Sudah dipilah</option><option>Bersih & kering</option><option>Belum dipilah</option></select></label>
          </fieldset>)}
        </div>
        <Button type="button" variant="outline" className="mt-3 w-full" onClick={() => { setItems((prev) => [...prev, itemBaru()]); setReview(false); }}><Plus />Tambah jenis sampah</Button>
        <div className="mt-7 border-t pt-5"><h2 className="na-display text-lg">Data pengaju</h2>
          <label className="rb-sale-label mt-4">Nama<input maxLength={100} autoComplete="name" value={nama} onChange={(e) => { setNama(e.target.value); setReview(false); }} required /></label>
          <label className="rb-sale-label mt-3">Lokasi sampah<textarea maxLength={500} autoComplete="street-address" value={lokasi} onChange={(e) => { setLokasi(e.target.value); setReview(false); }} placeholder="Alamat, kelurahan, kecamatan" rows={2} required /></label>
          <label className="rb-sale-label mt-3">Catatan (opsional)<textarea maxLength={1000} value={catatan} onChange={(e) => { setCatatan(e.target.value); setReview(false); }} placeholder="Rincian bahan atau waktu yang diinginkan" rows={2} /></label>
        </div>
      </div>
      <aside className="h-fit border-t pt-5 lg:sticky lg:top-6 lg:border-t-0 lg:border-l lg:pl-7 lg:pt-0">
        <p className="rb-section-kicker flex items-center gap-2"><Scale className="h-4 w-4" /> Perkiraan berat</p>
        <p className="na-display mt-3 text-3xl">{total} <span className="text-base">kg</span></p>
        <p className="rb-section-muted mt-2 text-xs">{items.length} jenis sampah · berat akhir setelah penimbangan</p>
        <div className="mt-5 space-y-2 border-y py-4">{items.map((item, i) => <div key={i} className="flex items-start justify-between gap-3 text-sm"><span className="min-w-0 break-words">{item.jenis || `Jenis ${i + 1}`}</span><span className="shrink-0">{item.berat || "0"} kg</span></div>)}</div>
        <p className="rb-section-muted my-5 text-xs leading-relaxed">Pengajuan bukan konfirmasi pembelian. Kelayakan daur ulang, harga, dan penyerahan dikonfirmasi oleh tim.</p>
        {error && <p role="alert" className="mb-4 text-sm font-semibold">{error}</p>}
        {review && url ? <div role="status"><p className="mb-3 flex items-center gap-2 text-sm font-semibold"><Check className="h-4 w-4" />Rincian siap diajukan</p><Button asChild className="na-btn-primary w-full"><a href={url} target="_blank" rel="noopener noreferrer">Ajukan via WhatsApp<ArrowUpRight /></a></Button></div> : <Button type="submit" className="na-btn-primary w-full"><Check />Periksa pengajuan</Button>}
      </aside>
    </form>
  </main>;
}
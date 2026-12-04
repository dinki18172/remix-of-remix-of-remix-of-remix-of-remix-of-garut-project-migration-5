import { useState } from "react";
import { MessageCircle, Minus, Plus, Sparkles } from "lucide-react";
import { PRODUK_DAUR_ULANG, beliProdukWaUrl, labelHargaProduk, ringkasKomposisi, tanyaEdukasiWaUrl } from "@/data/raksa-produk";

export function ProdukDaurUlang() {
  const [jumlah, setJumlah] = useState<Record<string, number>>({});
  const ubah = (id: string, selisih: number) => setJumlah((j) => ({ ...j, [id]: Math.min(99, Math.max(1, (j[id] ?? 1) + selisih)) }));
  return (
    <main>
      <p className="rb-section-muted max-w-2xl text-sm leading-relaxed">Kerajinan dan hasil olahan dari sampah yang dipilah warga. Setiap kartu menjelaskan bahan penyusunnya, cara membuatnya, dan pelajaran memilah di baliknya. Pilih jumlahnya, lalu lanjutkan pembelian lewat WhatsApp.</p>
      <ul className="mt-5 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
        {PRODUK_DAUR_ULANG.map((p, i) => {
          const n = jumlah[p.id] ?? 1;
          return (
            <li key={p.id} className="rb-produk rb-card flex flex-col overflow-hidden rounded-2xl" style={{ animationDelay: `${i * 60}ms` }}>
              <div className="overflow-hidden"><img src={p.foto} alt={p.fotoAlt} width={800} height={800} loading={i < 2 ? "eager" : "lazy"} className="rb-produk-foto aspect-square w-full object-cover" /></div>
              <div className="flex flex-1 flex-col p-3 sm:p-4">
                <p className="na-mono text-[9px] uppercase tracking-[0.15em]" style={{ color: "var(--na-accent)" }}>Dari {p.bahan}</p>
                <h2 className="mt-1 text-sm font-bold leading-snug sm:text-base">{p.nama}</h2>
                <p className="mt-1.5 text-xs leading-relaxed" style={{ color: "var(--na-muted)" }}>{p.ringkas}</p>

                <details className="rb-produk-info mt-3">
                  <summary className="rb-produk-info-ringkas">
                    <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden />
                    <span>Terbuat dari apa &amp; edukasinya</span>
                  </summary>
                  <div className="rb-produk-info-isi">
                    <p className="rb-produk-info-judul">Bahan penyusun</p>
                    <ul className="rb-produk-komposisi">
                      {p.komposisi.map((b) => (
                        <li key={b.nama}><span>{b.nama}</span><em>{b.takaran}</em></li>
                      ))}
                    </ul>
                    <p className="rb-produk-info-judul">Cara membuatnya</p>
                    <ol className="rb-produk-proses">
                      {p.proses.map((langkah) => <li key={langkah}>{langkah}</li>)}
                    </ol>
                    <p className="rb-produk-info-judul">Kenapa layak dipilah</p>
                    <p className="rb-produk-edukasi">{p.edukasi}</p>
                    <p className="rb-produk-fakta"><span>Tahu tidak?</span> {p.fakta}</p>
                    <a href={tanyaEdukasiWaUrl(p)} target="_blank" rel="noopener noreferrer" className="rb-produk-tanya">Tanya cara membuatnya via WA</a>
                  </div>
                </details>

                <p className="mt-3 text-sm font-bold">{labelHargaProduk(p.hargaRp)}</p>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <div className="rb-produk-jumlah" role="group" aria-label={`Jumlah ${p.nama}`}>
                    <button type="button" aria-label="Kurangi" disabled={n <= 1} onClick={() => ubah(p.id, -1)}><Minus className="h-3.5 w-3.5" /></button>
                    <span aria-live="polite">{n}</span>
                    <button type="button" aria-label="Tambah" disabled={n >= 99} onClick={() => ubah(p.id, 1)}><Plus className="h-3.5 w-3.5" /></button>
                  </div>
                  <a href={beliProdukWaUrl(p, n)} target="_blank" rel="noopener noreferrer" aria-label={`Beli ${p.nama} via WhatsApp`} className="na-btn-primary inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-3 py-2 text-xs font-bold"><MessageCircle className="h-3.5 w-3.5" />Beli via WA</a>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mt-5 text-xs leading-relaxed" style={{ color: "var(--na-muted)" }}>Foto adalah contoh produk. Bahan dan takaran di atas gambaran pembuatan, bukan janji stok. Harga, stok, dan pengiriman dikonfirmasi tim Raksa Bumi lewat WhatsApp.</p>
    </main>
  );
}

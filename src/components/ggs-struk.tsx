// Receipt preview and print for a GGS sale, sized for 58 mm Bluetooth thermal printers.
// Printing goes through the phone/PC print dialog (e.g. RawBT or the printer's print service on Android).
import { Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { rupiah } from "@/lib/ggs-kasir";
import { GGS_KONTAK, type Struk } from "@/lib/ggs-struk";

const BAYAR = { tunai: "Tunai", qris: "QRIS", transfer: "Transfer" } as const;
const esc = (t: string) => t.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

function htmlStruk(s: Struk, logo: string) {
  const k = GGS_KONTAK[s.studio];
  const baris = (a: string, b: string, cls = "") => `<div class="r ${cls}"><span>${a}</span><span>${b}</span></div>`;
  return `<!doctype html><html><head><meta charset="utf-8"><title>Struk ${s.no}</title><style>
@page{size:58mm auto;margin:0}*{box-sizing:border-box}body{margin:0;width:58mm;padding:3mm;font:11px/1.35 ui-monospace,Menlo,Consolas,monospace;color:#000}
.c{text-align:center}.b{font-weight:700}.r{display:flex;justify-content:space-between;gap:6px}.r span:last-child{text-align:right;white-space:nowrap}
hr{border:0;border-top:1px dashed #000;margin:6px 0}img{width:22mm;height:22mm;object-fit:contain;filter:grayscale(1)}.big{font-size:14px}.s{font-size:10px}
</style></head><body>
<div class="c"><img src="${logo}" alt=""><div class="b big">${esc(k.nama)}</div><div class="s">WA ${k.wa}<br>IG ${k.ig}</div></div><hr>
${baris("No", s.no)}${baris("Waktu", esc(s.waktu))}${s.pelanggan ? baris("Pelanggan", esc(s.pelanggan)) : ""}${s.karyawan ? baris("Dilayani", esc(s.karyawan)) : ""}<hr>
${s.items.map((i) => `<div class="b">${esc(i.name)}</div>${baris(`${i.qty} x ${rupiah(i.price)}`, rupiah(i.subtotal))}`).join("")}<hr>
${baris("TOTAL", rupiah(s.total), "b big")}${baris("Bayar", BAYAR[s.bayar])}${s.bayar === "tunai" ? baris("Diterima", rupiah(s.diterima)) + baris("Kembali", rupiah(s.kembali)) : ""}<hr>
<div class="c"><div class="b">Poin didapat: ${s.poin.toLocaleString('id-ID')}</div><div class="s">1 poin tiap Rp1</div></div><hr>
<div class="c">Terima kasih sudah datang!<br>Sampai jumpa lagi di GGS.<br><span class="s">Booking: WA ${k.wa}</span></div>
</body></html>`;
}

function cetak(s: Struk) {
  const f = document.createElement("iframe");
  f.style.cssText = "position:fixed;width:0;height:0;border:0;right:0;bottom:0";
  document.body.appendChild(f);
  const d = f.contentDocument!;
  d.open(); d.write(htmlStruk(s, `${location.origin}/ggs-hair-studio/ggs-logo-192.png`)); d.close();
  const go = () => { f.contentWindow!.focus(); f.contentWindow!.print(); setTimeout(() => f.remove(), 1500); };
  const img = d.querySelector("img");
  if (img && !img.complete) { img.onload = go; img.onerror = go; } else go();
}

export function StrukDialog({ struk, onClose }: { struk: Struk | null; onClose: () => void }) {
  return (
    <Dialog open={!!struk} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[92dvh] max-w-sm overflow-y-auto">
        <DialogHeader><DialogTitle>Struk</DialogTitle></DialogHeader>
        {struk && <>
          <div className="mx-auto w-[240px] rounded-sm bg-white p-3 font-mono text-[11px] leading-snug text-black shadow-[0_8px_24px_-8px_rgba(0,0,0,.35)] ring-1 ring-black/10" data-testid="struk-preview">
            <div className="text-center">
              <img src="/ggs-hair-studio/ggs-logo-192.png" alt="" className="mx-auto size-16 object-contain grayscale" />
              <p className="text-sm font-bold">{GGS_KONTAK[struk.studio].nama}</p>
              <p className="text-[10px]">WA {GGS_KONTAK[struk.studio].wa}<br />IG {GGS_KONTAK[struk.studio].ig}</p>
            </div>
            <hr className="my-2 border-dashed border-black" />
            <R a="No" b={struk.no} /><R a="Waktu" b={struk.waktu} />
            {struk.pelanggan && <R a="Pelanggan" b={struk.pelanggan} />}{struk.karyawan && <R a="Dilayani" b={struk.karyawan} />}
            <hr className="my-2 border-dashed border-black" />
            {struk.items.map((i, n) => <div key={n}><p className="font-bold">{i.name}</p><R a={`${i.qty} x ${rupiah(i.price)}`} b={rupiah(i.subtotal)} /></div>)}
            <hr className="my-2 border-dashed border-black" />
            <div className="text-sm font-bold"><R a="TOTAL" b={rupiah(struk.total)} /></div>
            <R a="Bayar" b={BAYAR[struk.bayar]} />
            {struk.bayar === "tunai" && <><R a="Diterima" b={rupiah(struk.diterima)} /><R a="Kembali" b={rupiah(struk.kembali)} /></>}
            <hr className="my-2 border-dashed border-black" />
            <p className="text-center font-bold" data-testid="struk-poin">Poin didapat: {struk.poin.toLocaleString("id-ID")}</p>
            <p className="text-center text-[10px]">1 poin tiap Rp1</p>
            <hr className="my-2 border-dashed border-black" />
            <p className="text-center">Terima kasih sudah datang!<br />Sampai jumpa lagi di GGS.</p>
          </div>
          <Button type="button" className="mt-2 h-11 w-full" onClick={() => cetak(struk)}><Printer />Cetak struk</Button>
          <p className="text-center text-xs text-muted-foreground">Ukuran 58 mm. Sambungkan printer Bluetooth di HP, lalu pilih printernya saat jendela cetak muncul.</p>
        </>}
      </DialogContent>
    </Dialog>
  );
}
const R = ({ a, b }: { a: string; b: string }) => <div className="flex justify-between gap-2"><span>{a}</span><span className="whitespace-nowrap text-right">{b}</span></div>;

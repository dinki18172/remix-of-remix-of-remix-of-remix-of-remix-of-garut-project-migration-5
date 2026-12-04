// Receipt preview and print for a GGS sale, sized for 58 mm Bluetooth thermal printers.
// Printing goes through the phone/PC print dialog (e.g. RawBT or the printer's print service on Android).
import { FileDown, Printer, Send } from "lucide-react";
import { useSyncExternalStore } from "react";
import { KoneksiPrinterGgs } from "@/components/ggs-printer";
import { ggsPrinter, receiptBytes } from "@/lib/ggs-printer";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { rupiah } from "@/lib/ggs-kasir";
import { GGS_KONTAK, KETERANGAN_POIN, type Struk } from "@/lib/ggs-struk";

const BAYAR = { tunai: "Tunai", qris: "QRIS", transfer: "Transfer" } as const;
const esc = (t: string) => t.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c] ?? c);

function htmlStruk(s: Struk, logo: string) {
  const k = GGS_KONTAK[s.studio];
  const baris = (a: string, b: string, cls = "") => `<div class="r ${cls}"><span>${a}</span><span>${b}</span></div>`;
  return `<!doctype html><html><head><meta charset="utf-8"><title>Struk ${s.no}</title><style>
@page{size:58mm auto;margin:0}*{box-sizing:border-box}body{margin:0;width:58mm;padding:3mm;font:11px/1.35 ui-monospace,Menlo,Consolas,monospace;color:#000}
.c{text-align:center}.b{font-weight:700}.r{display:flex;justify-content:space-between;gap:6px}.r span:last-child{text-align:right;white-space:nowrap}
hr{border:0;border-top:1px dashed #000;margin:6px 0}img{width:22mm;height:22mm;object-fit:contain;filter:grayscale(1)}.big{font-size:14px}.s{font-size:10px}
</style></head><body>
<div class="c"><img src="${logo}" alt=""><div class="b big">${esc(k.nama)}</div><div class="s">WA ${k.wa}<br>IG ${k.ig}</div></div><hr>
${baris("No", s.no)}${baris("Waktu", esc(s.waktu))}${s.pelanggan ? baris("Pelanggan", esc(s.pelanggan)) : ""}${s.customerWa ? baris("WA pelanggan", esc(s.customerWa)) : ""}${s.karyawan ? baris("Dilayani", esc(s.karyawan)) : ""}<hr>
${s.items.map((i) => `<div class="b">${esc(i.name)}</div>${baris(`${i.qty} x ${rupiah(i.price)}`, rupiah(i.subtotal))}`).join("")}<hr>
${baris("TOTAL", rupiah(s.total), "b big")}${baris("Bayar", BAYAR[s.bayar])}${s.bayar === "tunai" ? baris("Diterima", rupiah(s.diterima)) + baris("Kembali", rupiah(s.kembali)) : ""}<hr>
<div class="c"><div class="b">Poin didapat: ${s.poin.toLocaleString('id-ID')}</div><div class="s">${s.customerWa ? KETERANGAN_POIN : "Tanpa nomor WA · 0 poin"}</div></div><hr>
<div class="c">Terima kasih sudah datang!<br>Sampai jumpa lagi di GGS.<br><span class="s">Booking: WA ${k.wa}</span></div>
</body></html>`;
}

function cetak(s: Struk) {
  const f = document.createElement("iframe");
  f.style.cssText = "position:fixed;width:0;height:0;border:0;right:0;bottom:0";
  document.body.appendChild(f);
  const d = f.contentDocument;
  if (!d) { f.remove(); return; }
  d.open(); d.write(htmlStruk(s, `${location.origin}/ggs-hair-studio/ggs-logo-192.png`)); d.close();
  const go = () => { f.contentWindow?.focus(); f.contentWindow?.print(); setTimeout(() => f.remove(), 1500); };
  const img = d.querySelector("img");
  if (img && !img.complete) { img.onload = go; img.onerror = go; } else go();
}

async function pdfStruk(s: Struk) {
  const { jsPDF } = await import("jspdf");
  const k = GGS_KONTAK[s.studio];
  const W = 58, x0 = 4, x1 = W - 4;
  const tinggi = 110 + s.items.length * 9;
  const d = new jsPDF({ unit: "mm", format: [W, tinggi] });
  let y = 6;
  try {
    const img = await fetch("/ggs-hair-studio/ggs-logo-192.png").then((r) => r.blob()).then((b) => new Promise<string>((ok) => { const f = new FileReader(); f.onload = () => ok(String(f.result)); f.readAsDataURL(b); }));
    d.addImage(img, "PNG", W / 2 - 9, y, 18, 18); y += 21;
  } catch { /* logo optional */ }
  const c = (t: string, size = 8, bold = false) => { d.setFont("courier", bold ? "bold" : "normal"); d.setFontSize(size); d.text(t, W / 2, y, { align: "center" }); y += size * 0.45; };
  const r = (a: string, b: string, size = 7.5, bold = false) => { d.setFont("courier", bold ? "bold" : "normal"); d.setFontSize(size); d.text(a, x0, y); d.text(b, x1, y, { align: "right" }); y += size * 0.45; };
  const garis = () => { d.setLineDashPattern([0.8, 0.8], 0); d.line(x0, y - 1, x1, y - 1); y += 2.5; };
  c(k.nama, 11, true); y += 1; c(`WA ${k.wa}`, 7); c(`IG ${k.ig}`, 7); y += 1; garis();
  r("No", s.no); r("Waktu", s.waktu); if (s.pelanggan) r("Pelanggan", s.pelanggan.slice(0, 18)); if (s.karyawan) r("Dilayani", s.karyawan.slice(0, 18)); garis();
  if (s.customerWa) r("WA pelanggan", s.customerWa);
  for (const i of s.items) { d.setFont("courier", "bold"); d.setFontSize(7.5); d.text(d.splitTextToSize(i.name, x1 - x0)[0], x0, y); y += 3.4; r(`${i.qty} x ${rupiah(i.price)}`, rupiah(i.subtotal)); y += 0.8; }
  garis(); r("TOTAL", rupiah(s.total), 10, true); y += 0.5; r("Bayar", BAYAR[s.bayar]);
  if (s.bayar === "tunai") { r("Diterima", rupiah(s.diterima)); r("Kembali", rupiah(s.kembali)); }
  garis(); c(`Poin didapat: ${s.poin.toLocaleString("id-ID")}`, 8, true); c(s.customerWa ? KETERANGAN_POIN : "Tanpa nomor WA: 0 poin", 6.5); y += 1; garis();
  c("Terima kasih sudah datang!", 7.5); c("Sampai jumpa lagi di GGS.", 7.5);
  return d;
}

const namaPdf = (s: Struk) => `struk-ggs-${s.no}.pdf`;
export async function unduhPdfStruk(s: Struk) { (await pdfStruk(s)).save(namaPdf(s)); }
/** Share the PDF straight to WhatsApp when the phone allows it; otherwise download it and open WhatsApp. */
export async function kirimWaStruk(s: Struk) {
  const d = await pdfStruk(s);
  const file = new File([d.output("blob")], namaPdf(s), { type: "application/pdf" });
  const teks = `Struk ${GGS_KONTAK[s.studio].nama} · ${rupiah(s.total)}. Terima kasih!`;
  if (navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file], text: teks }); return; } catch { return; } }
  d.save(namaPdf(s));
  window.open(`https://wa.me/${s.customerWa ?? ""}?text=${encodeURIComponent(teks + " (PDF struk terlampir)")}`, "_blank", "noopener");
}

export function KertasStruk({ struk }: { struk: Struk }) {
  return (
    <div className="mx-auto w-[240px] rounded-sm bg-white p-3 font-mono text-[11px] leading-snug text-black shadow-[0_8px_24px_-8px_rgba(0,0,0,.35)] ring-1 ring-black/10" data-testid="struk-preview">
      <div className="text-center">
        <img src="/ggs-hair-studio/ggs-logo-192.png" alt="" className="mx-auto size-16 object-contain grayscale" />
        <p className="text-sm font-bold">{GGS_KONTAK[struk.studio].nama}</p>
        <p className="text-[10px]">WA {GGS_KONTAK[struk.studio].wa}<br />IG {GGS_KONTAK[struk.studio].ig}</p>
      </div>
      <hr className="my-2 border-dashed border-black" />
      <R a="No" b={struk.no} /><R a="Waktu" b={struk.waktu} />
      {struk.pelanggan && <R a="Pelanggan" b={struk.pelanggan} />}{struk.karyawan && <R a="Dilayani" b={struk.karyawan} />}
      {struk.customerWa && <R a="WA pelanggan" b={struk.customerWa} />}
      <hr className="my-2 border-dashed border-black" />
      {!struk.items.length && <p className="text-center opacity-60">Belum ada layanan</p>}
      {struk.items.map((i, n) => <div key={n}><p className="font-bold">{i.name}</p><R a={`${i.qty} x ${rupiah(i.price)}`} b={rupiah(i.subtotal)} /></div>)}
      <hr className="my-2 border-dashed border-black" />
      <div className="text-sm font-bold"><R a="TOTAL" b={rupiah(struk.total)} /></div>
      <R a="Bayar" b={BAYAR[struk.bayar]} />
      {struk.bayar === "tunai" && <><R a="Diterima" b={rupiah(struk.diterima)} /><R a="Kembali" b={rupiah(struk.kembali)} /></>}
      <hr className="my-2 border-dashed border-black" />
      <p className="text-center font-bold" data-testid="struk-poin">Poin didapat: {struk.poin.toLocaleString("id-ID")}</p>
      <p className="text-center text-[10px]">{struk.customerWa ? KETERANGAN_POIN : "Tanpa nomor WA · 0 poin"}</p>
      <hr className="my-2 border-dashed border-black" />
      <p className="text-center">Terima kasih sudah datang!<br />Sampai jumpa lagi di GGS.</p>
    </div>
  );
}

export function TombolStruk({ struk, disabled }: { struk: Struk; disabled?: boolean }) {
  const printer = useSyncExternalStore(ggsPrinter.subscribe, ggsPrinter.snapshot, ggsPrinter.serverSnapshot);
  return (
    <div className="space-y-3" data-studio={struk.studio}>
      <KoneksiPrinterGgs />
      <div className="grid grid-cols-3 gap-2">
      <Button type="button" disabled={disabled || printer.printing} onClick={() => printer.name ? void ggsPrinter.print(() => receiptBytes(struk)) : cetak(struk)}><Printer />{printer.printing ? "Mencetak…" : "Cetak"}</Button>
      <Button type="button" variant="outline" disabled={disabled} onClick={() => void unduhPdfStruk(struk)}><FileDown />PDF</Button>
      <Button type="button" variant="outline" disabled={disabled} onClick={() => void kirimWaStruk(struk)}><Send />WA</Button>
      </div>
      {printer.name && <Button type="button" variant="ghost" size="sm" disabled={disabled || printer.printing} onClick={() => cetak(struk)}><Printer />Cetak biasa</Button>}
    </div>
  );
}

export function StrukDialog({ struk, onClose }: { struk: Struk | null; onClose: () => void }) {
  return (
    <Dialog open={!!struk} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[92dvh] max-w-sm overflow-y-auto">
        <DialogHeader><DialogTitle>Struk</DialogTitle></DialogHeader>
        {struk && <>
          <KertasStruk struk={struk} />
          <TombolStruk struk={struk} />
          <p className="text-center text-xs text-muted-foreground">Struk 58 mm. Koneksi langsung untuk printer BLE ESC/POS; printer Bluetooth biasa menggunakan jendela cetak perangkat.</p>
        </>}
      </DialogContent>
    </Dialog>
  );
}
const R = ({ a, b }: { a: string; b: string }) => <div className="flex justify-between gap-2"><span>{a}</span><span className="whitespace-nowrap text-right">{b}</span></div>;

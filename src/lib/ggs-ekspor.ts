// Browser-only Excel and PDF downloads of the GGS transaction register; libraries load on click.
import { kembalian, rupiah, type GgsSale } from "./ggs-kasir";
import { waktuTransaksiJakarta } from "./ggs-transaksi";

type Opsi = { namaStaf: (id: string) => string; periode: string };

const studioNama = (s: GgsSale["studio"]) => (s === "pria" ? "Cowok · GGS Barber" : "Cewek · GGS Beauty");
const layanan = (s: GgsSale) => s.items.map((i) => `${i.name}${i.qty > 1 ? ` x${i.qty}` : ""}`).join(", ");
// Spreadsheet formulas typed by users must stay plain text.
const teks = (v: string) => (/^\s*[=+\-@]/.test(v) ? `'${v}` : v);

export function ringkasanTransaksi(sales: GgsSale[]) {
  const sum = (f: (s: GgsSale) => number) => sales.reduce((a, s) => a + f(s), 0);
  const per = (p: string) => sum((s) => (s.payment === p ? s.total : 0));
  return {
    jumlah: sales.length, omzet: sum((s) => s.total), bagiHasil: sum((s) => s.share?.amount ?? 0),
    cowok: sum((s) => (s.studio === "pria" ? s.total : 0)), cewek: sum((s) => (s.studio === "wanita" ? s.total : 0)),
    tunai: per("tunai"), qris: per("qris"), transfer: per("transfer"),
  };
}

export async function transaksiKeExcel(sales: GgsSale[], o: Opsi): Promise<Blob> {
  const XLSX = await import("xlsx");
  const urut = [...sales].sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  const header = ["No", "Tanggal", "Jam", "Studio", "Pelanggan", "Karyawan", "Layanan", "Item", "Total (Rp)", "Cara bayar", "Uang diterima (Rp)", "Kembalian (Rp)", "Bagi hasil karyawan (Rp)", "Aturan bagi hasil", "Diskon", "Keterangan"];
  const rows = urut.map((s, i) => {
    const w = waktuTransaksiJakarta(s.createdAt);
    return [i + 1, w.date, w.time, studioNama(s.studio), teks(s.customer), teks(o.namaStaf(s.staffId)), teks(layanan(s)), s.items.reduce((a, x) => a + x.qty, 0),
      s.total, s.payment.toUpperCase(), s.paid, kembalian(s.total, s.paid), s.share?.amount ?? 0,
      !s.share ? "" : s.share.type === "persen" ? `${s.share.value}%` : "Rupiah", s.discountId ?? "", teks(s.note)];
  });
  const n = rows.length;
  const ws = XLSX.utils.aoa_to_sheet([
    [`Laporan Transaksi GGS Hair Studio — ${o.periode}`], [], header, ...rows,
    ["", "", "", "", "", "", "TOTAL", { t: "n", f: `SUM(H4:H${n + 3})` }, { t: "n", f: `SUM(I4:I${n + 3})` }, "", "", "", { t: "n", f: `SUM(M4:M${n + 3})` }],
  ]);
  ws["!cols"] = [5, 11, 6, 18, 20, 14, 40, 6, 13, 11, 15, 13, 18, 14, 14, 30].map((wch) => ({ wch }));
  ws["!autofilter"] = { ref: `A3:P${n + 3}` };
  ws["!merges"] = [{ s: { r: 0, c: 0 }, e: { r: 0, c: 8 } }];
  for (let r = 3; r <= n + 4; r++) for (const c of [8, 10, 11, 12]) {
    const cell = ws[XLSX.utils.encode_cell({ r, c })];
    if (cell && cell.t === "n") cell.z = "#,##0";
  }
  const k = ringkasanTransaksi(sales);
  const ringkas = XLSX.utils.aoa_to_sheet([
    ["Ringkasan transaksi GGS Hair Studio"], ["Periode", o.periode], [],
    ["Jumlah transaksi", k.jumlah], ["Omzet (Rp)", k.omzet], ["Cowok · GGS Barber (Rp)", k.cowok], ["Cewek · GGS Beauty (Rp)", k.cewek],
    ["Tunai (Rp)", k.tunai], ["QRIS (Rp)", k.qris], ["Transfer (Rp)", k.transfer], ["Bagi hasil karyawan (Rp)", k.bagiHasil],
    [], ["Bagi hasil karyawan tidak termasuk tagihan pelanggan."],
  ]);
  ringkas["!cols"] = [{ wch: 28 }, { wch: 18 }];
  for (let r = 4; r <= 10; r++) { const c = ringkas[XLSX.utils.encode_cell({ r, c: 1 })]; if (c) c.z = "#,##0"; }
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ringkas, "Ringkasan");
  XLSX.utils.book_append_sheet(wb, ws, "Transaksi");
  const out = XLSX.write(wb, { type: "array", bookType: "xlsx" }) as ArrayBuffer;
  return new Blob([out], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
}

export async function transaksiKePdf(sales: GgsSale[], o: Opsi): Promise<Blob> {
  const { jsPDF } = await import("jspdf");
  const { default: autoTable } = await import("jspdf-autotable");
  const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
  const W = doc.internal.pageSize.getWidth();
  const k = ringkasanTransaksi(sales);
  const rp = (n: number) => rupiah(n).replace(/\u00a0/g, " ");
  doc.setFillColor(43, 33, 24); doc.rect(0, 0, W, 24, "F");
  doc.setTextColor(255, 250, 243); doc.setFont("helvetica", "bold"); doc.setFontSize(16);
  doc.text("Laporan Transaksi GGS Hair Studio", 12, 11);
  doc.setFont("helvetica", "normal"); doc.setFontSize(10);
  doc.text(`Periode: ${o.periode}   ·   Dicetak ${new Date().toLocaleString("id-ID", { timeZone: "Asia/Jakarta" })} WIB`, 12, 18);
  const kotak: [string, string][] = [["Transaksi", String(k.jumlah)], ["Omzet", rp(k.omzet)], ["Cowok", rp(k.cowok)], ["Cewek", rp(k.cewek)], ["Tunai / QRIS / Transfer", `${rp(k.tunai)} / ${rp(k.qris)} / ${rp(k.transfer)}`], ["Bagi hasil karyawan", rp(k.bagiHasil)]];
  const lebar = [24, 38, 34, 34, 96, 40]; let x = 12;
  kotak.forEach(([l, v], i) => {
    doc.setFillColor(245, 241, 233); doc.roundedRect(x, 29, lebar[i]! , 15, 2, 2, "F");
    doc.setTextColor(138, 123, 108); doc.setFontSize(8); doc.text(l, x + 3, 34);
    doc.setTextColor(43, 33, 24); doc.setFont("helvetica", "bold"); doc.setFontSize(10.5); doc.text(v, x + 3, 40.5);
    doc.setFont("helvetica", "normal"); x += lebar[i]! + 2.4;
  });
  const urut = [...sales].sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  autoTable(doc, {
    startY: 49, margin: { left: 12, right: 12, bottom: 14 },
    head: [["No", "Tanggal", "Studio", "Pelanggan", "Karyawan", "Layanan", "Bayar", "Total", "Bagi hasil", "Keterangan"]],
    body: urut.map((s, i) => {
      const w = waktuTransaksiJakarta(s.createdAt);
      return [String(i + 1), `${w.date}\n${w.time}`, s.studio === "pria" ? "Cowok" : "Cewek", s.customer || "-", o.namaStaf(s.staffId) || "-", layanan(s),
        s.payment.toUpperCase(), rp(s.total), s.share?.amount ? `${rp(s.share.amount)}${s.share.type === "persen" ? `\n(${s.share.value}%)` : ""}` : "-", s.note || ""];
    }),
    showFoot: "lastPage", foot: [["", "", "", "", "", "", "TOTAL", rp(k.omzet), rp(k.bagiHasil), ""]],
    styles: { font: "helvetica", fontSize: 8.5, cellPadding: 2, textColor: [43, 33, 24], lineColor: [228, 217, 201], lineWidth: 0.1, valign: "middle" },
    headStyles: { fillColor: [217, 189, 145], textColor: [43, 33, 24], fontStyle: "bold" },
    footStyles: { fillColor: [43, 33, 24], textColor: [255, 250, 243], fontStyle: "bold" },
    alternateRowStyles: { fillColor: [250, 247, 242] },
    columnStyles: { 0: { cellWidth: 9, halign: "center" }, 1: { cellWidth: 24 }, 2: { cellWidth: 16 }, 3: { cellWidth: 30 }, 4: { cellWidth: 24 }, 5: { cellWidth: 57 }, 6: { cellWidth: 21 }, 7: { cellWidth: 26, halign: "right" }, 8: { cellWidth: 26, halign: "right" } },
    didDrawPage: () => {
      doc.setFontSize(8); doc.setTextColor(138, 123, 108);
      doc.text(`GGS Hair Studio · Halaman ${doc.getNumberOfPages()}`, W - 12, doc.internal.pageSize.getHeight() - 6, { align: "right" });
    },
  });
  return doc.output("blob");
}

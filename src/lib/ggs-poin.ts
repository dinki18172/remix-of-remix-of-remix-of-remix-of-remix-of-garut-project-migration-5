import type { GgsSale } from "@/lib/ggs-kasir";
import { poinStruk } from "@/lib/ggs-struk";
import { normalisasiWa } from "@/lib/ggs-wa";

export const formatPoin = (value: number) => value.toLocaleString("id-ID", { maximumFractionDigits: 3 });

/** Only saved transactions with a valid WhatsApp number qualify, grouped across studios by number. */
export function peringkatPoin(sales: GgsSale[]) {
  const pelanggan = new Map<string, { id: string; nama: string; total: number; sales: GgsSale[] }>();
  let tanpaWa = 0;
  for (const sale of sales) {
    const nama = sale.customer.trim().replace(/\s+/g, " ");
    const id = normalisasiWa(sale.customerWa ?? "");
    if (!id) { tanpaWa += 1; continue; }
    const row = pelanggan.get(id) ?? { id, nama: nama || "Pelanggan", total: 0, sales: [] };
    row.total += sale.total;
    row.sales.push(sale);
    pelanggan.set(id, row);
  }
  const urut = [...pelanggan.values()].sort((a, b) => b.total - a.total || a.nama.localeCompare(b.nama, "id-ID"));
  let rank = 0;
  const daftar = urut.map((row, i) => {
    if (i === 0 || row.total !== urut[i - 1]?.total) rank = i + 1;
    return { ...row, poin: poinStruk(row.total), rank };
  });
  return { daftar, tanpaWa, totalPoin: poinStruk(urut.reduce((sum, row) => sum + row.total, 0)) };
}
// Data for the printed GGS receipt. Browser-safe. The employee share is never part of a receipt.
import type { GgsSale } from "@/lib/ggs-kasir";
import { normalisasiWa } from "@/lib/ggs-wa";

export const GGS_KONTAK = {
  pria: { nama: "GGS Barber Studio", wa: "0813-3335-9200", ig: "@hairstudio.ggs.grt" },
  wanita: { nama: "GGS Beauty", wa: "0823-4277-7723", ig: "@ggsbeauty.hair.co" },
} as const;

/** Rupiah spent for one loyalty point. */
export const RUPIAH_PER_POIN = 1_000;
export const KETERANGAN_POIN = `1 poin tiap Rp${RUPIAH_PER_POIN.toLocaleString("id-ID")}`;
export const poinStruk = (total: number) => Math.max(0, total / RUPIAH_PER_POIN);
export const poinPelanggan = (total: number, wa?: string) => normalisasiWa(wa ?? "") ? poinStruk(total) : 0;

export type Struk = {
  no: string; waktu: string; studio: GgsSale["studio"]; pelanggan: string; karyawan: string;
  customerWa?: string;
  items: { name: string; qty: number; price: number; subtotal: number }[];
  total: number; bayar: GgsSale["payment"]; diterima: number; kembali: number; poin: number;
};

export function buatStruk(s: GgsSale, karyawan: string): Struk {
  return {
    no: s.id.slice(0, 8).toUpperCase(),
    waktu: new Intl.DateTimeFormat("id-ID", { timeZone: "Asia/Jakarta", dateStyle: "medium", timeStyle: "short" }).format(new Date(s.createdAt)),
    studio: s.studio, pelanggan: s.customer, karyawan, customerWa: normalisasiWa(s.customerWa ?? ""),
    items: s.items.map((i) => ({ name: i.name, qty: i.qty, price: i.price, subtotal: i.price * i.qty })),
    total: s.total, bayar: s.payment, diterima: s.paid, kembali: Math.max(0, s.paid - s.total), poin: poinPelanggan(s.total, s.customerWa),
  };
}

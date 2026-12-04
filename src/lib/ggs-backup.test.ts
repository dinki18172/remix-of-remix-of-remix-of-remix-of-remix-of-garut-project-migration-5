import { describe, expect, it } from "vitest";
import { bacaBackupGgs, GGS_BACKUP_FORMAT } from "./ggs-backup";

const sale = { id: "3f1c2b8e-9a7d-4c1e-8b2a-1d2e3f4a5b6c", studio: "pria", customer: "Budi", items: [], total: 50000, paid: 50000, payment: "tunai", note: "", staff_id: "sandi", discount_id: null, created_at: "2026-12-04T10:00:00+00:00", share_type: "persen", share_value: 40, share_amount: 20000 };

describe("backup GGS", () => {
  it("menerima file backup yang dibuat admin", () => {
    const r = bacaBackupGgs(JSON.stringify({ format: GGS_BACKUP_FORMAT, dibuat: "x", pengaturan: {}, transaksi: [sale] }));
    expect(r.ok && r.backup.transaksi[0]?.share_amount).toBe(20000);
  });
  it("menolak file yang bukan backup GGS", () => {
    expect(bacaBackupGgs("{}").ok).toBe(false);
    expect(bacaBackupGgs("bukan json").ok).toBe(false);
  });
  it("backup menyimpan nomor WA untuk memulihkan peringkat", () => {
    const r = bacaBackupGgs(JSON.stringify({ format: GGS_BACKUP_FORMAT, dibuat: "x", pengaturan: {}, transaksi: [{ ...sale, customer_wa: "6281234567890" }] }));
    expect(r.ok && r.backup.transaksi[0]?.customer_wa).toBe("6281234567890");
  });
  it("backup lama tanpa WA tetap diterima dengan nomor kosong", () => {
    const r = bacaBackupGgs(JSON.stringify({ format: GGS_BACKUP_FORMAT, dibuat: "x", pengaturan: {}, transaksi: [sale] }));
    expect(r.ok && r.backup.transaksi[0]?.customer_wa).toBe("");
  });
});

import { ringkasanTransaksi } from "./ggs-ekspor";
describe("ringkasan laporan transaksi", () => {
  it("bagi hasil dijumlah terpisah dan tidak menambah omzet", () => {
    const s = { id: "a", createdAt: "2026-12-04T10:00:00Z", studio: "pria", customer: "", items: [], total: 50000, paid: 50000, payment: "tunai", note: "", staffId: "x", discountId: null, share: { type: "persen", value: 40, amount: 20000 } } as never;
    const k = ringkasanTransaksi([s, { ...(s as object), studio: "wanita", payment: "qris" } as never]);
    expect(k).toMatchObject({ omzet: 100000, bagiHasil: 40000, cowok: 50000, cewek: 50000, tunai: 50000, qris: 50000 });
  });
});

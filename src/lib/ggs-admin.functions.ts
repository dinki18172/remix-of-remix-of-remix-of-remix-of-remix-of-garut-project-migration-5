import { createServerFn } from "@tanstack/react-start";
import { useSession, setResponseHeader } from "@tanstack/react-start/server";
import { z } from "zod";
import { ggsCmsSaveSchema, ggsDiscountListSchema, ggsScheduleSchema, ggsStatusSchema } from "./ggs-cms";
import { aturJamTerisi } from "./ggs-status";
import { bagiHasil, daftarHari, diskonUntukPenjualan, ggsSaleSchema, ggsSaleItemSchema, ggsShareEditSchema, hitungUlangBagiHasil, rentangHariJakarta, rentangPeriodeJakarta, totalPenjualan, type GgsSale, type GgsShare } from "./ggs-kasir";
import { jakartaToday } from "../../scripts/ggs-hair-studio/diskon";
import bawaanDiskon from "../../scripts/ggs-hair-studio/diskon.json";
import bawaanJadwal from "../../scripts/ggs-hair-studio/jadwal.json";
import { scheduleDaysFromToday } from "../../scripts/ggs-hair-studio/jadwal";
import { ggsSaleEditSchema, tanggalTransaksiJakarta } from "./ggs-transaksi";

async function sesiAdminGgs() {
  const { kunciSesiAdminGgs } = await import("./ggs-admin.server");
  setResponseHeader("Cache-Control", "private, no-store");
  return useSession<{ ggsAdmin?: boolean }>({
    name: "ggs-admin-session", password: kunciSesiAdminGgs(process.env["LOVABLE_API_KEY"] ?? ""), maxAge: 60 * 60 * 12,
    cookie: { httpOnly: true, secure: true, sameSite: "lax", path: "/" },
  });
}

async function wajibAdmin() {
  const session = await sesiAdminGgs();
  if (session.data.ggsAdmin !== true) throw new Error("Silakan masuk sebagai admin GGS.");
}

export const statusAdminGgs = createServerFn({ method: "GET" }).handler(async () => {
  const session = await sesiAdminGgs();
  return { unlocked: session.data.ggsAdmin === true };
});

export const masukAdminGgs = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => z.object({ password: z.string().min(1).max(128) }).parse(input))
  .handler(async ({ data }) => {
    const { cocokkanSandiAdminGgs } = await import("./ggs-admin.server");
    if (!cocokkanSandiAdminGgs(data.password)) {
      await new Promise((r) => setTimeout(r, 500));
      return { ok: false };
    }
    const session = await sesiAdminGgs();
    await session.update({ ggsAdmin: true });
    return { ok: true };
  });

export const keluarAdminGgs = createServerFn({ method: "POST" }).handler(async () => {
  const session = await sesiAdminGgs();
  await session.clear();
  return { ok: true };
});

export const muatCmsGgs = createServerFn({ method: "GET" }).handler(async () => {
  await wajibAdmin();
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabaseAdmin.from("ggs_cms").select("key, data, updated_at");
  if (error) throw new Error("Data CMS GGS belum bisa dimuat.");
  return (data ?? []).map((r) => ({ key: r.key, data: JSON.stringify(r.data), updatedAt: r.updated_at }));
});

export const simpanCmsGgs = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => ggsCmsSaveSchema.parse(input))
  .handler(async ({ data }) => {
    await wajibAdmin();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("ggs_cms")
      .upsert({ key: data.key, data: data.data, updated_at: new Date().toISOString() });
    if (error) throw new Error("Gagal menyimpan. Coba lagi.");
    return { ok: true };
  });

// Menu "Status karyawan": change one employee's taken hours for one day inside the saved schedule,
// reading the latest saved copy first so two admin devices do not overwrite each other's employees.
export const aturStatusKaryawanGgs = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => ggsStatusSchema.parse(input))
  .handler(async ({ data }) => {
    await wajibAdmin();
    const today = jakartaToday();
    const selisih = scheduleDaysFromToday(data.date, today);
    if (selisih < 0 || selisih > 31) throw new Error("Pilih hari ini sampai sebulan ke depan.");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row, error: bacaError } = await supabaseAdmin.from("ggs_cms").select("data").eq("key", "jadwal").maybeSingle();
    if (bacaError) throw new Error("Jadwal belum bisa dimuat. Coba lagi.");
    const jadwal = ggsScheduleSchema.parse(row?.data ?? bawaanJadwal);
    if (!jadwal.staff.some((s) => s.id === data.staffId)) throw new Error("Karyawan belum punya jadwal. Isi dulu di Karyawan › Jadwal tetap.");
    const { error } = await supabaseAdmin.from("ggs_cms")
      .upsert({ key: "jadwal", data: aturJamTerisi(jadwal, data.staffId, data.date, data.times, today), updated_at: new Date().toISOString() });
    if (error) throw new Error("Gagal menyimpan. Coba lagi.");
    return { ok: true };
  });

const KOLOM_SALE = "id, created_at, studio, customer, customer_wa, staff_id, items, total, paid, payment, note, discount_id, share_type, share_value, share_amount";
type BarisSale = {
  id: string; created_at: string; studio: string; customer: string; staff_id: string; items: unknown; total: number; paid: number;
  customer_wa: string;
  payment: string; note: string; discount_id: string | null; share_type: string; share_value: number; share_amount: number;
};
const keSale = (r: BarisSale): GgsSale => ({
  id: r.id, createdAt: r.created_at, studio: r.studio as GgsSale["studio"], customer: r.customer, customerWa: r.customer_wa, staffId: r.staff_id,
  items: z.array(ggsSaleItemSchema).catch([]).parse(r.items), total: r.total, paid: r.paid,
  payment: r.payment as GgsSale["payment"], note: r.note, discountId: r.discount_id ?? "",
  ...(r.share_type === "persen" || r.share_type === "rupiah" ? { share: { type: r.share_type, value: r.share_value, amount: r.share_amount } } : {}),
});
/** Share columns for a sale: the rupiah part is always recomputed on the server from the bill. */
const kolomBagiHasil = (total: number, staffId: string, share?: GgsShare) =>
  share && share.value > 0 && staffId
    ? { share_type: share.type, share_value: share.value, share_amount: bagiHasil(total, share) }
    : { share_type: "", share_value: 0, share_amount: 0 };

// Cashier (menu "Kasir"): every call checks the admin session, then uses the service client.
export const catatPenjualanGgs = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => ggsSaleSchema.parse(input))
  .handler(async ({ data }) => {
    await wajibAdmin();
    const total = totalPenjualan(data.items);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    if (data.discountId) {
      const { data: row, error } = await supabaseAdmin.from("ggs_cms").select("data").eq("key", "diskon").maybeSingle();
      if (error) throw new Error("Diskon belum bisa diperiksa. Coba lagi.");
      const list = ggsDiscountListSchema.parse(row?.data ?? bawaanDiskon);
      if (!diskonUntukPenjualan(list, data.discountId, data.studio, data.items, jakartaToday()))
        throw new Error("Diskon tidak berlaku untuk studio, tanggal, atau item pesanan ini.");
    }
    const paid = data.payment === "tunai" ? data.paid : total;
    const { data: baru, error } = await supabaseAdmin.from("ggs_sales").insert({
      studio: data.studio, customer: data.customer, customer_wa: data.customerWa ?? "", staff_id: data.staffId, items: data.items, total,
      paid, payment: data.payment, note: data.note,
      discount_id: data.discountId ?? null, ...kolomBagiHasil(total, data.staffId, data.share),
    }).select("id, created_at").single();
    if (error) throw new Error("Transaksi gagal disimpan. Coba lagi.");
    return { ok: true, id: baru.id as string, createdAt: baru.created_at as string, customerWa: data.customerWa ?? "", paid, total, bagian: bagiHasil(total, data.staffId ? data.share : undefined) };
  });

export const daftarPenjualanGgs = createServerFn({ method: "GET" })
  .inputValidator((input: unknown) => z.object({ date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/) }).parse(input))
  .handler(async ({ data }): Promise<GgsSale[]> => {
    await wajibAdmin();
    const { from, to } = rentangHariJakarta(data.date);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: rows, error } = await supabaseAdmin.from("ggs_sales")
      .select(KOLOM_SALE)
      .gte("created_at", from).lt("created_at", to).order("created_at", { ascending: false }).limit(500);
    if (error) throw new Error("Transaksi belum bisa dimuat.");
    return (rows ?? []).map((r) => (keSale(r)));
  });

export const batalkanPenjualanGgs = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => z.object({ id: z.string().uuid() }).parse(input))
  .handler(async ({ data }) => {
    await wajibAdmin();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("ggs_sales").delete().eq("id", data.id);
    if (error) throw new Error("Transaksi gagal dibatalkan.");
    return { ok: true };
  });

// Full transaction register: edit every field, including the original date for backdated entries.
export const ubahPenjualanGgs = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => ggsSaleEditSchema.parse(input))
  .handler(async ({ data }) => {
    await wajibAdmin();
    const sale = data.sale;
    const total = totalPenjualan(sale.items);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: lama, error: bacaError } = await supabaseAdmin.from("ggs_sales")
      .select("discount_id, studio, items, share_type, share_value, customer_wa").eq("id", data.id).maybeSingle();
    if (bacaError) throw new Error("Transaksi belum bisa diperiksa. Coba lagi.");
    if (!lama) throw new Error("Transaksi tidak ditemukan atau sudah dihapus.");

    if (sale.discountId) {
      // An unchanged historical discount stays valid when only notes/payment/date are corrected.
      const sama = lama.discount_id === sale.discountId && lama.studio === sale.studio && JSON.stringify(lama.items) === JSON.stringify(sale.items);
      if (!sama) {
        const { data: row, error } = await supabaseAdmin.from("ggs_cms").select("data").eq("key", "diskon").maybeSingle();
        if (error) throw new Error("Diskon belum bisa diperiksa. Coba lagi.");
        const list = ggsDiscountListSchema.parse(row?.data ?? bawaanDiskon);
        if (!diskonUntukPenjualan(list, sale.discountId, sale.studio, sale.items, tanggalTransaksiJakarta(data.createdAt)))
          throw new Error("Diskon tidak berlaku untuk studio, tanggal transaksi, atau item pesanan ini.");
      }
    }

    const { data: updated, error } = await supabaseAdmin.from("ggs_sales").update({
      created_at: data.createdAt, studio: sale.studio, customer: sale.customer, customer_wa: sale.customerWa ?? lama.customer_wa, staff_id: sale.staffId,
      items: sale.items, total, paid: sale.payment === "tunai" ? sale.paid : total,
      payment: sale.payment, note: sale.note, discount_id: sale.discountId ?? null,
      // An edit that does not mention the share keeps the admin's rule and recomputes it for the new bill.
      ...kolomBagiHasil(total, sale.staffId, sale.share ?? (lama.share_type === "persen" || lama.share_type === "rupiah"
        ? { type: lama.share_type, value: lama.share_type === "rupiah" ? Math.min(total, lama.share_value) : lama.share_value } : undefined)),
    }).eq("id", data.id).select("id").maybeSingle();
    if (error) throw new Error("Perubahan transaksi gagal disimpan. Coba lagi.");
    if (!updated) throw new Error("Transaksi tidak ditemukan atau sudah dihapus.");
    return { ok: true, total };
  });

// Menu "Bagi hasil karyawan": change only the share of a saved sale; the bill is re-read, never sent by the browser.
export const ubahBagiHasilGgs = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => ggsShareEditSchema.parse(input))
  .handler(async ({ data }) => {
    await wajibAdmin();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: lama, error: bacaError } = await supabaseAdmin.from("ggs_sales").select("total, staff_id").eq("id", data.id).maybeSingle();
    if (bacaError) throw new Error("Transaksi belum bisa diperiksa. Coba lagi.");
    if (!lama) throw new Error("Transaksi tidak ditemukan atau sudah dihapus.");
    const hasil = hitungUlangBagiHasil(lama.total, lama.staff_id, data.share);
    if (!hasil.ok) throw new Error(hasil.pesan);
    const { data: updated, error } = await supabaseAdmin.from("ggs_sales").update(hasil.kolom).eq("id", data.id).select("id").maybeSingle();
    if (error) throw new Error("Bagi hasil gagal disimpan. Coba lagi.");
    if (!updated) throw new Error("Transaksi tidak ditemukan atau sudah dihapus.");
    return { ok: true, bagian: hasil.kolom.share_amount };
  });

const tanggal = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

/** Every transaction in a period (at most a year), for the admin dashboard. */
export const rekapPenjualanGgs = createServerFn({ method: "GET" })
  .inputValidator((input: unknown) => z.object({ from: tanggal, to: tanggal })
    .refine((v) => v.from <= v.to && daftarHari(v.from, v.to).length <= 366, { message: "Rentang tanggal paling lama satu tahun." }).parse(input))
  .handler(async ({ data }): Promise<GgsSale[]> => {
    await wajibAdmin();
    const { from, to } = rentangPeriodeJakarta(data.from, data.to);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const sales: GgsSale[] = [];
    for (let page = 0; page < 20; page += 1) {
      const { data: rows, error } = await supabaseAdmin.from("ggs_sales")
        .select(KOLOM_SALE)
        .gte("created_at", from).lt("created_at", to).order("created_at", { ascending: false }).order("id")
        .range(page * 1000, page * 1000 + 999);
      if (error) throw new Error("Transaksi belum bisa dimuat.");
      for (const r of rows ?? []) sales.push(keSale(r));
      if ((rows ?? []).length < 1000) break;
    }
    return sales;
  });

/** All sales, optionally bounded by Garut dates; pages through the database instead of truncating at 1,000. */
export const semuaPenjualanGgs = createServerFn({ method: "GET" })
  .inputValidator((input: unknown) => z.object({ from: tanggal.optional(), to: tanggal.optional() })
    .refine((v) => !v.from || !v.to || v.from <= v.to, { message: "Tanggal mulai tidak boleh melewati tanggal akhir." }).parse(input))
  .handler(async ({ data }): Promise<GgsSale[]> => {
    await wajibAdmin();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const sales: GgsSale[] = [];
    for (let page = 0; page < 100; page += 1) {
      let query = supabaseAdmin.from("ggs_sales")
        .select(KOLOM_SALE)
        .order("created_at", { ascending: false }).order("id");
      if (data.from) query = query.gte("created_at", rentangHariJakarta(data.from).from);
      if (data.to) query = query.lt("created_at", rentangHariJakarta(data.to).to);
      const { data: rows, error } = await query.range(page * 1000, page * 1000 + 999);
      if (error) throw new Error("Semua transaksi belum bisa dimuat.");
      for (const r of rows ?? []) sales.push(keSale(r));
      if ((rows ?? []).length < 1000) break;
      if (page === 99) throw new Error("Data terlalu besar. Pilih rentang tanggal yang lebih pendek.");
    }
    return sales;
  });

// Menu "Backup data": download everything GGS admin owns, and put a backup file back.
export const unduhBackupGgs = createServerFn({ method: "GET" }).handler(async () => {
  await wajibAdmin();
  const { GGS_BACKUP_FORMAT } = await import("./ggs-backup");
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data: cms, error } = await supabaseAdmin.from("ggs_cms").select("key, data");
  if (error) throw new Error("Backup belum bisa dibuat. Coba lagi.");
  const transaksi: unknown[] = [];
  for (let dari = 0; ; dari += 1000) {
    const { data, error: e } = await supabaseAdmin.from("ggs_sales").select("*").order("created_at").range(dari, dari + 999);
    if (e) throw new Error("Backup belum bisa dibuat. Coba lagi.");
    transaksi.push(...(data ?? []));
    if (!data || data.length < 1000) break;
  }
  const pengaturan: Record<string, unknown> = {};
  for (const r of cms ?? []) if (r.key === "jadwal" || r.key === "diskon") pengaturan[r.key] = r.data;
  return JSON.stringify({ format: GGS_BACKUP_FORMAT, dibuat: new Date().toISOString(), pengaturan, transaksi });
});

export const pulihkanBackupGgs = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => z.object({ teks: z.string().min(2).max(50_000_000) }).parse(input))
  .handler(async ({ data }) => {
    await wajibAdmin();
    const { bacaBackupGgs } = await import("./ggs-backup");
    const r = bacaBackupGgs(data.teks);
    if (!r.ok) throw new Error(r.pesan);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const now = new Date().toISOString();
    const { jadwal, diskon } = r.backup.pengaturan;
    const rows = [...(jadwal ? [{ key: "jadwal", data: jadwal, updated_at: now }] : []), ...(diskon ? [{ key: "diskon", data: diskon, updated_at: now }] : [])];
    if (rows.length) {
      const { error } = await supabaseAdmin.from("ggs_cms").upsert(rows);
      if (error) throw new Error("Pengaturan gagal dipulihkan. Coba lagi.");
    }
    const sales = r.backup.transaksi.map((s) => ({ ...s, items: s.items as never }));
    for (let i = 0; i < sales.length; i += 500) {
      // Existing transactions are kept as they are; only missing ones come back.
      const { error } = await supabaseAdmin.from("ggs_sales").upsert(sales.slice(i, i + 500), { onConflict: "id", ignoreDuplicates: true });
      if (error) throw new Error("Transaksi gagal dipulihkan. Coba lagi.");
    }
    return { pengaturan: rows.length, transaksi: sales.length };
  });

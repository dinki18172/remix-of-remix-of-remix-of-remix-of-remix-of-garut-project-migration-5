import { wajibAksesRaksa } from "./raksa-gate.functions";
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import {
  DONASI_STATUS,
  PERINGKAT_TAMPIL,
  sembunyikanNama,
  validasiDonasi,
  type BarisPeringkat,
  type DonasiStatus,
  type DonasiTersimpan,
  type RingkasanPeringkat,
} from "@/data/donasi-bibit";

const isian = z.object({
  nama: z.string().max(200),
  whatsapp: z.string().max(40),
  jenisBibit: z.string().max(200),
  jumlah: z.string().max(12),
  catatan: z.string().max(600),
});

// Huruf/angka yang tidak mudah tertukar saat dibaca dari sertifikat.
const AKSARA = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function acakKode() {
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => AKSARA[b % AKSARA.length]).join("");
}

/** Nomor donasi: RB-<tahun><bulan>-<8 karakter acak>, contoh RB-2612-K3M7PQ2X. */
function buatKode() {
  const d = new Date();
  const awal = `RB-${String(d.getUTCMonth() + 1).padStart(2, "0")}${String(d.getUTCFullYear()).slice(2)}`;
  return `${awal}-${acakKode()}`;
}

function statusSah(nilai: unknown): DonasiStatus {
  return (DONASI_STATUS as readonly string[]).includes(String(nilai)) ? (nilai as DonasiStatus) : "terdaftar";
}

type Baris = {
  kode: string;
  nama: string;
  jenis_bibit: string;
  jumlah: number;
  status: string;
  lokasi_tanam: string | null;
  catatan_tim: string | null;
  dibuat: string;
  diperbarui: string;
};

function jadiData(b: Baris): DonasiTersimpan {
  return {
    kode: b.kode,
    nama: b.nama,
    jenisBibit: b.jenis_bibit,
    jumlah: b.jumlah,
    status: statusSah(b.status),
    lokasiTanam: b.lokasi_tanam,
    catatanTim: b.catatan_tim,
    dibuat: b.dibuat,
    diperbarui: b.diperbarui,
  };
}

/** Donasi bibit publik: isian dicek ulang di server, nomor donasi dan sertifikat terbit dari sini. */
export const daftarkanDonasi = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => isian.parse(input))
  .handler(async ({ data }) => {
    await wajibAksesRaksa();
    const cek = validasiDonasi(data);
    if (!cek.ok) return { ok: false as const, galat: cek.galat };

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    let galat = "";
    for (let percobaan = 0; percobaan < 4; percobaan += 1) {
      const kode = buatKode();
      const simpan = await supabaseAdmin
        .from("donasi_bibit")
        .insert({
          kode,
          nama: cek.data.nama,
          whatsapp: cek.data.whatsapp,
          jenis_bibit: cek.data.jenisBibit,
          jumlah: cek.data.jumlah,
          catatan: cek.data.catatan || null,
        })
        .select("*")
        .single();

      if (!simpan.error && simpan.data) return { ok: true as const, data: jadiData(simpan.data as Baris) };
      galat = simpan.error.message;
      // Nomor kembar: coba lagi dengan nomor baru; galat lain langsung dihentikan.
      if (!/duplicate key|23505/i.test(galat)) break;
    }
    console.error("Donasi bibit gagal disimpan:", galat);
    return { ok: false as const, galat: "Donasi belum berhasil disimpan. Coba kirim lagi." };
  });

/** Progres satu donasi, dibuka lewat nomor donasi; hanya data donor yang keluar. */
export const cekDonasi = createServerFn({ method: "GET" })
  .inputValidator((data: { kode: string }) => z.object({ kode: z.string().min(4).max(40) }).parse(data))
  .handler(async ({ data }) => {
    await wajibAksesRaksa();
    const { createClient } = await import("@supabase/supabase-js");
    const url = process.env["SUPABASE_URL"];
    const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
    if (!url || !key) return { ok: false as const, galat: "Layanan belum tersedia." };

    const client = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: {
        fetch: (input, init) => {
          const headers = new Headers(init?.headers);
          if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) headers.delete("Authorization");
          headers.set("apikey", key);
          return fetch(input, { ...init, headers });
        },
      },
    });

    const { data: baris, error } = await client.rpc("cek_donasi_bibit", { _kode: data.kode.trim() });
    if (error) {
      console.error("Cek donasi bibit gagal:", error.message);
      return { ok: false as const, galat: "Progres donasi belum dapat dibuka. Coba lagi sebentar." };
    }
    const temu = (baris as Baris[] | null)?.[0];
    if (!temu) return { ok: false as const, galat: "Nomor donasi tidak ditemukan. Periksa lagi huruf dan angkanya." };
    return { ok: true as const, data: jadiData(temu) };
  });

/** Klien baca-untuk-publik: hanya fungsi database yang sudah dibuka untuk anon. */
async function klienPublik() {
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) return null;
  const { createClient } = await import("@supabase/supabase-js");
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) headers.delete("Authorization");
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });
}

type BarisPeringkatDb = { peringkat: number; nama: string; jumlah: number; donasi: number; terakhir: string };
type RingkasanDb = { total_bibit: number; total_donasi: number; total_donor: number };

/**
 * Papan peringkat donasi bibit: total bibit per donor, nama sudah disamarkan
 * oleh fungsi database, lalu disamarkan lagi di sini sebagai pengaman kedua.
 */
export const peringkatDonasi = createServerFn({ method: "GET" })
  .inputValidator((data: { batas?: number }) =>
    z.object({ batas: z.number().int().min(1).max(50).optional() }).parse(data ?? {}),
  )
  .handler(async ({ data }) => {
    await wajibAksesRaksa();
    const client = await klienPublik();
    if (!client) return { ok: false as const, galat: "Layanan belum tersedia." };

    const batas = data.batas ?? PERINGKAT_TAMPIL;
    const [peringkat, ringkas] = await Promise.all([
      client.rpc("peringkat_donasi_bibit", { _batas: batas }),
      client.rpc("ringkasan_donasi_bibit"),
    ]);

    if (peringkat.error) {
      console.error("Papan peringkat donasi bibit gagal:", peringkat.error.message);
      return { ok: false as const, galat: "Papan peringkat belum dapat dibuka. Coba lagi sebentar." };
    }

    const daftar: BarisPeringkat[] = ((peringkat.data as BarisPeringkatDb[] | null) ?? []).map((b) => ({
      peringkat: Number(b.peringkat) || 0,
      nama: sembunyikanNama(String(b.nama ?? "")),
      jumlah: Number(b.jumlah) || 0,
      donasi: Number(b.donasi) || 0,
      terakhir: String(b.terakhir ?? ""),
    }));

    const r = (ringkas.data as RingkasanDb[] | null)?.[0];
    const hasil: RingkasanPeringkat = {
      totalBibit: Number(r?.total_bibit) || 0,
      totalDonasi: Number(r?.total_donasi) || 0,
      totalDonor: Number(r?.total_donor) || 0,
      daftar,
    };
    return { ok: true as const, data: hasil };
  });

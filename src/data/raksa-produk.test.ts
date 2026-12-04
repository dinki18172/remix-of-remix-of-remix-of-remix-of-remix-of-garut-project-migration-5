import { describe, expect, it } from "vitest";
import { NEMPO_WA_URL } from "@/lib/contact";
import { PRODUK_DAUR_ULANG, beliProdukWaUrl, labelHargaProduk, ringkasKomposisi, tanyaEdukasiWaUrl } from "./raksa-produk";

const pesan = (url: string) => decodeURIComponent(url.split("?text=")[1] ?? "");

describe("produk daur ulang Raksa Bumi", () => {
  it("mengarahkan pembelian ke WhatsApp resmi dengan nama produk dan jumlah", () => {
    const url = beliProdukWaUrl({ nama: "Pot Tanaman Botol Plastik", hargaRp: null }, 3);
    expect(url.startsWith(`${NEMPO_WA_URL}?text=`)).toBe(true);
    expect(pesan(url)).toContain("Produk: Pot Tanaman Botol Plastik");
    expect(pesan(url)).toContain("Jumlah: 3");
  });
  it("tidak menulis harga bila belum ditetapkan", () => {
    expect(labelHargaProduk(null)).toBe("Harga via WhatsApp");
    expect(pesan(beliProdukWaUrl({ nama: "Kompos", hargaRp: null }, 1))).not.toContain("Rp");
  });
  it("menulis harga yang sudah ditetapkan", () => {
    expect(labelHargaProduk(25000)).toBe("Rp 25.000");
    expect(pesan(beliProdukWaUrl({ nama: "Kompos", hargaRp: 25000 }, 2))).toContain("Rp 25.000");
  });
  it("menjaga jumlah antara 1 dan 99", () => {
    expect(pesan(beliProdukWaUrl({ nama: "Kompos", hargaRp: null }, 0))).toContain("Jumlah: 1");
    expect(pesan(beliProdukWaUrl({ nama: "Kompos", hargaRp: null }, 500))).toContain("Jumlah: 99");
  });
});

describe("penjelasan bahan dan edukasi produk", () => {
  it("setiap produk punya bahan penyusun bertakaran", () => {
    expect(PRODUK_DAUR_ULANG.length).toBeGreaterThan(0);
    for (const p of PRODUK_DAUR_ULANG) {
      expect(p.komposisi.length, p.nama).toBeGreaterThanOrEqual(2);
      for (const b of p.komposisi) {
        expect(b.nama.trim().length, p.nama).toBeGreaterThan(2);
        expect(b.takaran.trim().length, p.nama).toBeGreaterThan(0);
      }
    }
  });
  it("setiap produk punya langkah pembuatan dan pesan edukasi", () => {
    for (const p of PRODUK_DAUR_ULANG) {
      expect(p.proses.length, p.nama).toBeGreaterThanOrEqual(3);
      expect(p.edukasi.length, p.nama).toBeGreaterThan(60);
      expect(p.fakta.length, p.nama).toBeGreaterThan(20);
      expect(p.ringkas.length, p.nama).toBeGreaterThan(30);
    }
  });
  it("bahan penyusun dirangkai jadi satu baris untuk kartu", () => {
    const baris = ringkasKomposisi({ komposisi: [{ nama: "Botol PET", takaran: "2 buah" }, { nama: "Tali rami", takaran: "30 cm" }] });
    expect(baris).toBe("Botol PET · Tali rami");
  });
  it("tautan edukasi menanyakan cara membuat, bukan menjual", () => {
    const url = tanyaEdukasiWaUrl({ nama: "Jurnal — Lembar Kedua" });
    expect(url.startsWith(`${NEMPO_WA_URL}?text=`)).toBe(true);
    const isi = pesan(url);
    expect(isi).toContain("Produk: Jurnal — Lembar Kedua");
    expect(isi).toContain("langkah pembuatannya");
    expect(isi).not.toContain("Jumlah:");
    expect(isi).not.toContain("Rp");
  });
  it("penjelasan edukasi tidak menyebut harga", () => {
    for (const p of PRODUK_DAUR_ULANG) {
      expect(`${p.edukasi} ${p.fakta}`, p.nama).not.toMatch(/\bRp\b|harga/i);
    }
  });
});

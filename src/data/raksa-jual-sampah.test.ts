import { describe, expect, it } from "vitest";
import { pengajuanSampahWaUrl, totalBeratSampah, validasiPengajuanSampah, type PengajuanSampah } from "./raksa-jual-sampah";

const data: PengajuanSampah = {
  nama: "Warga Garut", lokasi: "Tarogong", catatan: "Botol sudah dipilah",
  items: [{ jenis: "Plastik", berat: "2,5", kondisi: "Sudah dipilah" }, { jenis: "Kardus", berat: "3", kondisi: "Bersih & kering" }],
};
describe("Pengajuan sampah Raksa", () => {
  it("menerima jenis daur ulang di luar pilihan saran, tidak membatasi empat kategori", () => {
    const url = pengajuanSampahWaUrl({ ...data, items: [{ jenis: "Kayu palet untuk daur ulang", berat: "12", kondisi: "Sudah dipilah" }] });
    expect(url).not.toBeNull();
    expect(new URL(url ?? "https://invalid.local").searchParams.get("text")).toContain("Kayu palet untuk daur ulang — 12 kg");
  });
  it("menjumlahkan berat per jenis termasuk desimal", () => {
    expect(totalBeratSampah(data.items)).toBe(5.5);
  });
  it("mempertahankan jenis, berat, dan kondisi setiap item pada pengajuan", () => {
    const url = pengajuanSampahWaUrl(data);
    expect(url).not.toBeNull();
    const pesan = new URL(url ?? "https://invalid.local").searchParams.get("text");
    expect(pesan).toContain("1. Plastik — 2.5 kg — Sudah dipilah");
    expect(pesan).toContain("2. Kardus — 3 kg — Bersih & kering");
    expect(pesan).toContain("Total perkiraan: 5.5 kg");
  });
  it.each(["0", "-1", "abc", "Infinity", ""]) ("menolak berat tidak valid %s", (berat) => {
    expect(pengajuanSampahWaUrl({ ...data, items: [{ jenis: "Plastik", berat, kondisi: "Sudah dipilah" }] })).toBeNull();
  });
  it("menolak pengajuan tanpa jenis sampah", () => {
    expect(validasiPengajuanSampah({ ...data, items: [] })).not.toBeNull();
    expect(pengajuanSampahWaUrl({ ...data, items: [{ jenis: " ", berat: "3", kondisi: "Campur" }] })).toBeNull();
  });
  it("menolak nama atau lokasi kosong", () => {
    expect(pengajuanSampahWaUrl({ ...data, nama: " " })).toBeNull();
    expect(pengajuanSampahWaUrl({ ...data, lokasi: " " })).toBeNull();
  });
});
import { tambahJenisKeItems as tambah } from "./raksa-jual-sampah";
describe("tambahJenisKeItems", () => {
  it("mengisi baris kosong dulu, lalu menambah baris baru", () => {
    const a = tambah([{ jenis: "", berat: "", kondisi: "Sudah dipilah" }], "Logam");
    expect(a).toHaveLength(1);
    expect(a[0]!.jenis).toBe("Logam");
    expect(tambah(a, "Kaca")).toHaveLength(2);
  });
});

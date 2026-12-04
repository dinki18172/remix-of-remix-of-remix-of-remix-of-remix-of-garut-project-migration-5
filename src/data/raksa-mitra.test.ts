import { describe, expect, it } from "vitest";
import { NEMPO_WA_URL } from "@/lib/contact";
import { JENIS_MITRA, MITRA_RAKSA_BUMI, mitraWaUrl, susunMitra } from "./raksa-mitra";

describe("mitra kerja sama Raksa Bumi", () => {
  it("menyimpan daftar mitra contoh lengkap dengan id unik", () => {
    expect(MITRA_RAKSA_BUMI.length).toBeGreaterThanOrEqual(6);
    expect(new Set(MITRA_RAKSA_BUMI.map((m) => m.id)).size).toBe(MITRA_RAKSA_BUMI.length);
    for (const mitra of MITRA_RAKSA_BUMI) {
      expect(mitra.nama.length).toBeGreaterThan(5);
      expect(mitra.inisial).toMatch(/^[A-Z0-9]{2,6}$/);
      expect(mitra.peran.length).toBeGreaterThan(20);
      expect(JENIS_MITRA[mitra.jenis]).toBeDefined();
    }
  });

  it("mencantumkan Dinas Lingkungan Hidup sebagai mitra instansi", () => {
    const dlh = MITRA_RAKSA_BUMI.find((m) => m.nama.includes("Dinas Lingkungan Hidup"));
    expect(dlh?.jenis).toBe("instansi");
  });

  it("menyaring mitra per kategori tanpa mengubah daftar asal", () => {
    expect(susunMitra("semua")).toHaveLength(MITRA_RAKSA_BUMI.length);
    const instansi = susunMitra("instansi");
    expect(instansi.length).toBeGreaterThan(0);
    expect(instansi.every((m) => m.jenis === "instansi")).toBe(true);
    expect(susunMitra("usaha").every((m) => m.jenis === "usaha")).toBe(true);
  });

  it("membuka WhatsApp kontak resmi untuk ajakan kerja sama", () => {
    const url = mitraWaUrl();
    expect(url.startsWith(`${NEMPO_WA_URL}?text=`)).toBe(true);
    expect(decodeURIComponent(url)).toContain("kerja sama");

    const denganMitra = decodeURIComponent(mitraWaUrl("Dinas Lingkungan Hidup Kab. Garut"));
    expect(denganMitra).toContain("Rujukan mitra: Dinas Lingkungan Hidup Kab. Garut");
    expect(denganMitra).toContain("Instansi");
  });
});

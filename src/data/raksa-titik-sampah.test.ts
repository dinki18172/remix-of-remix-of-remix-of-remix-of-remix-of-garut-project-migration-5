import { describe, expect, it } from "vitest";
import { DATA_TITIK_SAMPAH, JENIS_TITIK, labelJarak, susunTitik, type TitikSampah } from "./raksa-titik-sampah";

const t = (id: string, jenis: TitikSampah["jenis"], lat: number, lng: number): TitikSampah => ({
  id,
  nama: id,
  alamat: "Contoh alamat di Garut",
  wilayah: "Garut",
  lat,
  lng,
  x: 50,
  y: 50,
  jenis,
  catatan: "Contoh keterangan",
});

describe("titik buang sampah Raksa Bumi", () => {
  it("menyimpan sembilan titik contoh lengkap dengan id unik", () => {
    expect(DATA_TITIK_SAMPAH).toHaveLength(9);
    expect(new Set(DATA_TITIK_SAMPAH.map((titik) => titik.id)).size).toBe(9);
    for (const titik of DATA_TITIK_SAMPAH) {
      expect(titik.nama.length).toBeGreaterThan(3);
      expect(titik.alamat).toContain("Contoh alamat:");
      expect(titik.catatan.length).toBeGreaterThan(10);
      expect(JENIS_TITIK[titik.jenis]).toBeDefined();
      expect(titik.x).toBeGreaterThanOrEqual(0);
      expect(titik.x).toBeLessThanOrEqual(100);
      expect(titik.y).toBeGreaterThanOrEqual(0);
      expect(titik.y).toBeLessThanOrEqual(100);
    }
  });

  it("menyaring jenis dan mengurutkan dari yang terdekat tanpa layanan peta", () => {
    const semua = [t("jauh", "bank", -7.4, 107.9), t("dekat", "bank", -7.21, 107.9), t("tps", "tps", -7.2, 107.9)];
    const hasil = susunTitik(semua, "bank", { lat: -7.2, lng: 107.9 });
    expect(hasil.map((x) => x.id)).toEqual(["dekat", "jauh"]);
    expect(susunTitik(semua, "semua", null).map((x) => x.km)).toEqual([null, null, null]);
  });

  it("menulis jarak dalam meter atau kilometer", () => {
    expect(labelJarak(0.45)).toBe("450 m");
    expect(labelJarak(3.26)).toBe("3,3 km");
  });
});

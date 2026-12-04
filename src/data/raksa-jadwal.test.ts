import { describe, expect, it } from "vitest";
import { JADWAL_RAKSA, filterJadwalRaksa, tanggalKegiatanRaksa, jadwalRaksaWaUrl } from "./raksa-jadwal";

describe("Raksa activity plans", () => {
  it("keeps all drafted activities unconfirmed even with proposed dates", () => {
    expect(JADWAL_RAKSA.map((k) => k.status)).toEqual(Array(5).fill("rencana"));
    expect(JADWAL_RAKSA.map((k) => k.tanggal)).toEqual(["2026-12-06", "2026-12-12", "2026-12-13", "2026-12-19", "2026-12-20"]);
  });
  it("filters cleanups separately from events", () => {
    expect(filterJadwalRaksa("Bersih lingkungan").map((k) => k.id)).toEqual(["bersih-sungai", "bersih-pantai"]);
    expect(filterJadwalRaksa("Event").map((k) => k.id)).toEqual(["temu-relawan"]);
  });
  it("searches activities and regions", () => {
    expect(filterJadwalRaksa("Semua", "pesisiR").map((k) => k.id)).toEqual(["bersih-pantai"]);
  });
  it("formats confirmed dates in Indonesian and includes the selected activity in inquiries", () => {
    const k = JADWAL_RAKSA.find((item) => item.id === "bersih-sungai");
    if (!k) throw new Error("Missing cleanup activity");
    expect(tanggalKegiatanRaksa({ ...k, tanggal: "2026-12-20" })).toBe("20 Desember 2026");
    expect(new URL(jadwalRaksaWaUrl(k)).searchParams.get("text")).toContain(k.judul);
    expect(new URL(jadwalRaksaWaUrl(k)).searchParams.get("text")).toContain("Mohon konfirmasi pelaksanaan");
  });
});
import { describe, expect, it } from "vitest";
import { scheduleForDay, type GgsSchedule } from "../../scripts/ggs-hair-studio/jadwal";
import { aturJamTerisi, statusKaryawan } from "./ggs-status";

const jadwal: GgsSchedule = {
  stepMinutes: 60,
  staff: [
    { id: "a", weekdays: [0, 1, 2, 3, 4, 5, 6], from: "09:00", to: "12:00" },
    { id: "b", weekdays: [0, 1, 2, 3, 4, 5, 6], from: "09:00", to: "12:00", busy: ["2026-12-01T09:00", "2026-12-05T10:00"] },
  ],
};
const pagi = new Date("2026-12-05T00:30:00Z"); // 07:30 in Garut, before opening
const semua = ["09:00", "10:00", "11:00"];

describe("GGS status karyawan", () => {
  it("an employee marked penuh has no free hour left for customers", () => {
    const penuh = aturJamTerisi(jadwal, "a", "2026-12-05", semua, "2026-12-05");
    expect(statusKaryawan(penuh, "a", "2026-12-05", pagi).status).toBe("penuh");
    expect(scheduleForDay(penuh, "a", "2026-12-05", pagi).slots).toEqual([]);
  });

  it("opening again makes every hour free", () => {
    const penuh = aturJamTerisi(jadwal, "a", "2026-12-05", semua, "2026-12-05");
    const buka = aturJamTerisi(penuh, "a", "2026-12-05", [], "2026-12-05");
    expect(statusKaryawan(buka, "a", "2026-12-05", pagi).status).toBe("kosong");
    expect(scheduleForDay(buka, "a", "2026-12-05", pagi).slots).toEqual(semua);
  });

  it("one taken hour keeps the others free and leaves other employees and other days alone", () => {
    const next = aturJamTerisi(jadwal, "a", "2026-12-05", ["10:00"], "2026-12-05");
    expect(statusKaryawan(next, "a", "2026-12-05", pagi).jam).toEqual([
      { time: "09:00", terisi: false }, { time: "10:00", terisi: true }, { time: "11:00", terisi: false },
    ]);
    expect(scheduleForDay(next, "b", "2026-12-05", pagi).slots).toEqual(["09:00", "11:00"]);
    expect(scheduleForDay(next, "a", "2026-12-06", pagi).slots).toEqual(semua);
  });

  it("ignores hours outside working hours and forgets taken hours from past days", () => {
    const next = aturJamTerisi(jadwal, "a", "2026-12-05", ["08:00", "10:00", "10:00"], "2026-12-05");
    expect(next.staff[0]?.busy).toEqual(["2026-12-05T10:00"]);
    expect(next.staff[1]?.busy).toEqual(["2026-12-05T10:00"]);
  });

  it("says selesai once working hours are over, and libur on a day off", () => {
    expect(statusKaryawan(jadwal, "a", "2026-12-05", new Date("2026-12-05T06:00:00Z")).status).toBe("selesai");
    const libur: GgsSchedule = { stepMinutes: 60, staff: [{ id: "a", weekdays: [1], from: "09:00", to: "12:00" }] };
    expect(statusKaryawan(libur, "a", "2026-12-05", pagi).status).toBe("libur");
  });
});

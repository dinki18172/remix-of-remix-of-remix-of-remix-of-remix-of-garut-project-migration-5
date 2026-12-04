import { describe, expect, it } from "vitest";
import list from "../../scripts/ggs-hair-studio/jadwal.json";
import { TEAM_GROUPS, SCHEDULE_TEAM_GROUPS } from "../../scripts/ggs-hair-studio/team-data";
import {
  scheduleDateLabel,
  scheduleDayNumber,
  scheduleForDay,
  scheduleNextDays,
  scheduleSlotTimes,
  scheduleSummary,
  publicSchedule,
  scheduleWeekday,
  type GgsSchedule,
  type GgsStaffSchedule,
} from "../../scripts/ggs-hair-studio/jadwal";

const schedule = list as GgsSchedule;
const staff = (over: Partial<GgsStaffSchedule>): GgsStaffSchedule => ({
  id: "x",
  weekdays: [1, 2, 3, 4, 5],
  from: "09:00",
  to: "12:00",
  ...over,
});
const one = (over: Partial<GgsStaffSchedule>): GgsSchedule => ({ stepMinutes: 60, staff: [staff(over)] });

describe("GGS staff schedule", () => {
  it("hides Admin and Head Admin from public schedules but keeps their team portraits", () => {
    const publicIds = SCHEDULE_TEAM_GROUPS.flatMap((g) => g.members.map((m) => m.id));
    expect(publicIds).not.toContain("hair-color");
    expect(publicIds).not.toContain("spa");
    expect(publicIds).toContain("barber-1");
    const all = TEAM_GROUPS.flatMap((g) => g.members);
    expect(all.find((m) => m.id === "hair-color")?.image).toBe("/team/tim-beauty-6.jpg");
    expect(all.find((m) => m.id === "spa")?.image).toBe("/team/tim-beauty-7.jpg");
  });
  it("excludes admin-only Monday shifts from public attendance and available-hour totals", () => {
    expect(scheduleSummary(publicSchedule(schedule), "2026-12-07", new Date("2026-12-04T04:00:00Z"))).toEqual({ working: 0, free: 0 });
    expect(scheduleSummary(schedule, "2026-12-07", new Date("2026-12-04T04:00:00Z"))).toEqual({ working: 2, free: 16 });
  });
  it("lists every bookable hour from opening until the last one that still fits", () => {
    expect(scheduleSlotTimes("09:00", "12:00", 60)).toEqual(["09:00", "10:00", "11:00"]);
    const day = scheduleSlotTimes("10:00", "20:00", 60);
    expect(day).toHaveLength(10);
    expect(day[0]).toBe("10:00");
    expect(day[day.length - 1]).toBe("19:00");
  });

  it("says libur on a day the employee does not work and on an extra day off", () => {
    const s = one({ weekdays: [2, 3, 4, 5, 6], off: ["2026-12-06"] });
    expect(scheduleForDay(s, "x", "2026-12-07").status).toBe("libur"); // Monday, not a working day
    expect(scheduleForDay(s, "x", "2026-12-06").status).toBe("libur"); // Sunday, extra day off
    expect(scheduleForDay(s, "x", "2026-12-06").slots).toEqual([]);
    expect(scheduleForDay(s, "x", "2026-12-05").status).toBe("masuk"); // Saturday
  });

  it("hides hours that are already taken", () => {
    const s = one({ weekdays: [0, 1, 2, 3, 4, 5, 6], from: "09:00", to: "12:00", busy: ["2026-12-06T10:00"] });
    const slots = scheduleForDay(s, "x", "2026-12-06", new Date("2026-12-05T06:30:00Z")).slots;
    expect(slots).toEqual(["09:00", "11:00"]);
  });

  it("drops hours that have already passed while the page is open today", () => {
    const s = one({ weekdays: [0, 1, 2, 3, 4, 5, 6], from: "09:00", to: "20:00" });
    const now = new Date("2026-12-05T06:30:00Z"); // 13:30 in Garut
    const slots = scheduleForDay(s, "x", "2026-12-05", now).slots;
    expect(slots).not.toContain("13:00");
    expect(slots[0]).toBe("14:00");
    expect(slots[slots.length - 1]).toBe("19:00");
  });

  it("keeps every hour for a day that has not come yet", () => {
    const s = one({ weekdays: [0, 1, 2, 3, 4, 5, 6], from: "09:00", to: "20:00" });
    const slots = scheduleForDay(s, "x", "2026-12-06", new Date("2026-12-05T06:30:00Z")).slots;
    expect(slots[0]).toBe("09:00");
    expect(slots).toHaveLength(11);
  });

  it("shows the week ahead starting today with day names a customer understands", () => {
    const days = scheduleNextDays("2026-12-04", 7);
    expect(days).toHaveLength(7);
    expect(days[0]).toBe("2026-12-04");
    expect(days[days.length - 1]).toBe("2026-12-10");
    expect(scheduleDateLabel("2026-12-04", "2026-12-04")).toBe("Hari ini");
    expect(scheduleDateLabel("2026-12-05", "2026-12-04")).toBe("Besok");
    expect(scheduleDateLabel("2026-12-06", "2026-12-04")).toBe("Min");
    expect(scheduleDayNumber("2026-12-05")).toBe(5);
    expect(scheduleWeekday("2026-12-06")).toBe(0);
  });

  it("counts who is on duty and how many hours are free", () => {
    const s = one({ weekdays: [0, 1, 2, 3, 4, 5, 6], from: "09:00", to: "12:00" });
    expect(scheduleSummary(s, "2026-12-06", new Date("2026-12-05T06:30:00Z"))).toEqual({ working: 1, free: 3 });
  });

  it("gives every employee on the team a schedule, and nobody else a schedule", () => {
    const members = TEAM_GROUPS.flatMap((g) => g.members.map((m) => m.id));
    expect(schedule.staff.map((s) => s.id).sort()).toEqual([...members].sort());
    expect(scheduleForDay(schedule, "not-a-member", "2026-12-05").status).toBe("libur");
  });

  it("follows the owner's week: Monday is admin only, and Ahong is off on Sunday 6 December", () => {
    const now = new Date("2026-12-04T04:00:00Z");
    expect(scheduleSummary(schedule, "2026-12-07", now)).toEqual({ working: 2, free: 16 });
    expect(scheduleForDay(schedule, "barber-2", "2026-12-06", now).status).toBe("libur");
    expect(scheduleForDay(schedule, "barber-2", "2026-12-05", now).status).toBe("masuk");
  });
});

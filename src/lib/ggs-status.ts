// Browser-safe rules for the GGS admin menu "Status karyawan": mark an employee's hours as taken
// (penuh) and open them again (kosong). The public schedule already hides taken hours (jadwal.ts).
import { scheduleForDay, scheduleSlotTimes, type GgsSchedule, type GgsStaffSchedule } from "../../scripts/ggs-hair-studio/jadwal";

type StafLonggar = { id: string; weekdays: number[]; from: string; to: string; off?: string[] | undefined; busy?: string[] | undefined };
type JadwalLonggar = { stepMinutes: number; staff: StafLonggar[] };

export type JamKaryawan = { time: string; terisi: boolean };
export type StatusKaryawan = {
  /** libur: not working that day; selesai: working hours are over; penuh: no free hour left; kosong: at least one free hour. */
  status: "libur" | "selesai" | "penuh" | "kosong";
  from: string;
  to: string;
  /** Hours still ahead that day, each free or taken. */
  jam: JamKaryawan[];
};

const susun = (s: StafLonggar, busy: string[]): GgsStaffSchedule => ({
  id: s.id, weekdays: s.weekdays, from: s.from, to: s.to,
  ...(s.off?.length ? { off: s.off } : {}),
  ...(busy.length ? { busy } : {}),
});

/** What the admin sees for one employee on one day. */
export function statusKaryawan(schedule: GgsSchedule, staffId: string, date: string, now = new Date()): StatusKaryawan {
  const hari = scheduleForDay(schedule, staffId, date, now);
  const staff = schedule.staff.find((s) => s.id === staffId);
  if (hari.status === "libur" || !staff) return { status: "libur", from: hari.from, to: hari.to, jam: [] };
  const semua = scheduleForDay({ stepMinutes: schedule.stepMinutes, staff: [susun(staff, [])] }, staffId, date, now).slots;
  const kosong = new Set(hari.slots);
  return {
    status: !semua.length ? "selesai" : hari.slots.length ? "kosong" : "penuh",
    from: hari.from, to: hari.to,
    jam: semua.map((time) => ({ time, terisi: !kosong.has(time) })),
  };
}

/**
 * The schedule after one employee's taken hours for `date` are replaced by `times`
 * (hours outside their working hours are ignored). Taken hours from days before `today` are dropped.
 */
export function aturJamTerisi(schedule: JadwalLonggar, staffId: string, date: string, times: string[], today: string): GgsSchedule {
  return {
    stepMinutes: schedule.stepMinutes,
    staff: schedule.staff.map((s) => {
      const lama = (s.busy ?? []).filter((b) => b.slice(0, 10) >= today && !(s.id === staffId && b.startsWith(date)));
      const boleh = new Set(scheduleSlotTimes(s.from, s.to, schedule.stepMinutes));
      const baru = s.id === staffId ? [...new Set(times)].filter((t) => boleh.has(t)).map((t) => `${date}T${t}`) : [];
      return susun(s, [...lama, ...baru].sort());
    }),
  };
}

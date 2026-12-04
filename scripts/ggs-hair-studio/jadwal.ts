// Which GGS employee is on duty, who is off, and which hours are still free — the rules behind the
// "Jadwal" page. The owner's data lives in jadwal.json; both files are copied into the app by patch-jadwal.mjs.
import { jakartaToday } from './diskon';
import { TEAM_GROUPS } from './team-data';

export type GgsStaffSchedule = {
  id: string; // a member id from team-data.ts
  weekdays: number[]; // 0 Sunday .. 6 Saturday: the days this person works
  from: string; // "10:00" first hour they can be booked
  to: string; // "20:00" last hour they can be booked
  off?: string[]; // YYYY-MM-DD extra days off (holiday, sick leave)
  busy?: string[]; // "YYYY-MM-DDTHH:MM" hours already taken
};
export type GgsSchedule = { stepMinutes: number; staff: GgsStaffSchedule[] };
export type GgsStaffDay = { status: "masuk" | "libur"; slots: string[]; from: string; to: string };

const toMinutes = (time: string) => {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
};
const toClock = (minutes: number) =>
  `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;

/** 0 Sunday .. 6 Saturday for a YYYY-MM-DD date. */
export const scheduleWeekday = (date: string) => new Date(`${date}T12:00:00Z`).getUTCDay();

/** Every bookable start hour from `from` up to `to` minus one slot, so the last hour still fits. */
export const scheduleSlotTimes = (from: string, to: string, stepMinutes: number) => {
  const slots: string[] = [];
  for (let m = toMinutes(from); m + stepMinutes <= toMinutes(to); m += stepMinutes) slots.push(toClock(m));
  return slots;
};

/** The next `count` days starting with `today`, as YYYY-MM-DD. */
export const scheduleNextDays = (today: string, count: number) => {
  const base = new Date(`${today}T12:00:00Z`).getTime();
  return Array.from({ length: count }, (_, i) => new Date(base + i * 86400000).toISOString().slice(0, 10));
};

/** Whole days between a date and today (negative for the past). */
export const scheduleDaysFromToday = (date: string, today: string) =>
  Math.round((new Date(`${date}T12:00:00Z`).getTime() - new Date(`${today}T12:00:00Z`).getTime()) / 86400000);

/** "Hari ini", "Besok", or the short weekday name ("Jum", "Sab", "Min"). */
export const scheduleDateLabel = (date: string, today: string) => {
  const diff = scheduleDaysFromToday(date, today);
  if (diff === 0) return "Hari ini";
  if (diff === 1) return "Besok";
  return new Intl.DateTimeFormat("id-ID", { weekday: "short", timeZone: "UTC" }).format(new Date(`${date}T12:00:00Z`));
};

/** The day of the month, for the date chips ("5"). */
export const scheduleDayNumber = (date: string) => Number(date.slice(8, 10));

/** Wall clock in Garut as HH:MM. */
const jakartaClock = (now: Date) =>
  new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(now);

/** Who works that day, who is off, and which hours are still free (hours already gone today are dropped). */
export function scheduleForDay(schedule: GgsSchedule, staffId: string, date: string, now = new Date()): GgsStaffDay {
  const staff = schedule.staff.find((s) => s.id === staffId);
  if (!staff) return { status: "libur", slots: [], from: "", to: "" };
  if (staff.off?.includes(date) || !staff.weekdays.includes(scheduleWeekday(date)))
    return { status: "libur", slots: [], from: staff.from, to: staff.to };
  const busy = new Set((staff.busy ?? []).filter((b) => b.startsWith(date)).map((b) => b.slice(11, 16)));
  const earliest = date === jakartaToday(now) ? jakartaClock(now) : "00:00";
  const slots = scheduleSlotTimes(staff.from, staff.to, schedule.stepMinutes).filter((t) => t >= earliest && !busy.has(t));
  return { status: "masuk", slots, from: staff.from, to: staff.to };
}

/** What the page header says: how many employees are on duty and how many free hours that adds up to. */
export function publicSchedule(schedule: GgsSchedule): GgsSchedule {
  const admins = new Set(TEAM_GROUPS.flatMap((group) => group.members.filter((member) => /\badmin\b/i.test(member.role)).map((member) => member.id)));
  return { ...schedule, staff: schedule.staff.filter((member) => !admins.has(member.id)) };
}

export function scheduleSummary(schedule: GgsSchedule, date: string, now = new Date()) {
  const days = schedule.staff.map((s) => scheduleForDay(schedule, s.id, date, now));
  return {
    working: days.filter((d) => d.status === "masuk").length,
    free: days.reduce((total, d) => total + d.slots.length, 0),
  };
}

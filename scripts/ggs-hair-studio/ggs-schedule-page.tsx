// The GGS "Jadwal" page: which employee is on duty, who is off, and which hours are still free
// (jadwal.json). Tapping a free hour opens the shared order form with the employee, day and hour
// already filled in. Copied into the app by patch-jadwal.mjs.
import { useEffect, useState } from 'react';
import { Link } from 'wouter';
import { ArrowRight, CalendarDays, Clock, MessageCircle } from 'lucide-react';
import { SCHEDULE_TEAM_GROUPS } from './team-data';
import { openGgsOrder } from './ggs-order-sheet';
import { jakartaToday } from './diskon';
import scheduleJson from './jadwal.json';
import { useGgsLive } from './ggs-cms-live';
import {
  scheduleDateLabel,
  scheduleDayNumber,
  scheduleForDay,
  scheduleNextDays,
  scheduleSummary,
  publicSchedule,
  type GgsSchedule,
} from './jadwal';

const bundledSchedule = scheduleJson as GgsSchedule;
const teamImage = (image: string) => `${import.meta.env.BASE_URL}${image.replace(/^\//, '')}`;
const clock = (time: string) => time.replace(':', '.');

/** One honest line about the day: hours left, hours gone, or nobody on duty. */
const summaryLine = (s: { working: number; free: number }, suffix = '') =>
  s.free > 0
    ? `${s.working} karyawan masuk, ${s.free} jam masih kosong.${suffix}`
    : s.working > 0
      ? `Jam kosong hari ini sudah habis. Cek besok, ya.${suffix}`
      : `Semua karyawan libur hari ini. Cek besok, ya.${suffix}`;

export function GgsSchedulePage() {
  const schedule = useGgsLive('jadwal', bundledSchedule);
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 60000);
    return () => window.clearInterval(timer);
  }, []);
  const today = jakartaToday(now);
  const days = scheduleNextDays(today, 7);
  const [picked, setPicked] = useState<string | null>(null);
  const day = picked && days.includes(picked) ? picked : today;
  const summary = scheduleSummary(publicSchedule(schedule), day, now);

  return (
    <section className="ggs-schedule" aria-labelledby="ggs-schedule-title" data-testid="section-schedule-page">
      <div className="ggs-schedule__head">
        <p className="clearer-kicker">JADWAL KARYAWAN</p>
        <h1 id="ggs-schedule-title">
          Jam kosong
          <br />
          <em>karyawan GGS.</em>
        </h1>
        <p>Pilih hari, lalu tekan jam yang kosong. WhatsApp studionya terbuka dengan nama karyawan, hari, dan jam sudah terisi.</p>
        <p className="ggs-schedule__summary" data-testid="schedule-summary">
          <CalendarDays size={15} aria-hidden="true" />
          {summaryLine(summary)}
        </p>
        <ul className="ggs-schedule__legend">
          <li>
            <span className="ggs-schedule__tag ggs-schedule__tag--masuk">Masuk</span> sedang jaga
          </li>
          <li>
            <span className="ggs-schedule__tag ggs-schedule__tag--penuh">Penuh</span> jam jaganya sudah terisi
          </li>
          <li>
            <span className="ggs-schedule__tag ggs-schedule__tag--libur">Libur</span> tidak masuk hari itu
          </li>
        </ul>
      </div>

      <div className="ggs-schedule__days" role="tablist" aria-label="Pilih hari">
        {days.map((d) => (
          <button
            key={d}
            type="button"
            role="tab"
            aria-selected={d === day}
            className={`ggs-schedule__day${d === day ? ' ggs-schedule__day--on' : ''}`}
            onClick={() => setPicked(d)}
            data-testid={`schedule-day-${d}`}
          >
            <small>{scheduleDateLabel(d, today)}</small>
            <strong>{scheduleDayNumber(d)}</strong>
          </button>
        ))}
      </div>

      {SCHEDULE_TEAM_GROUPS.map((group) => (
        <div className="ggs-schedule__group" key={group.id} data-testid={`schedule-group-${group.id}`}>
          <h2>{group.studio}</h2>
          {group.members.map((member) => {
            const state = scheduleForDay(schedule, member.id, day, now);
            return (
              <article
                className={`ggs-schedule__staff ggs-schedule__staff--${state.status}`}
                key={member.id}
                data-testid={`schedule-staff-${member.id}`}
              >
                <img className="ggs-schedule__photo" src={teamImage(member.image)} alt="" loading="lazy" />
                <div className="ggs-schedule__who">
                  <strong>{member.name ?? member.role}</strong>
                  <span>{member.role}</span>
                  <span className={`ggs-schedule__status ggs-schedule__status--${state.status}`}>
                    {state.status === 'masuk' ? `Masuk · ${clock(state.from)}–${clock(state.to)}` : 'Libur'}
                  </span>
                </div>
                <div className="ggs-schedule__hours">
                  {state.status === 'libur' ? (
                    <p className="ggs-schedule__off">Libur — tidak ada jam kosong hari ini.</p>
                  ) : state.slots.length ? (
                    state.slots.map((time) => (
                      <button
                        key={time}
                        type="button"
                        className="ggs-schedule__slot"
                        onClick={() =>
                          openGgsOrder({
                            kind: 'layanan',
                            studio: group.id,
                            staffId: member.id,
                            date: day,
                            time,
                            source: 'Jadwal Karyawan',
                          })
                        }
                        data-testid={`schedule-slot-${member.id}-${time}`}
                      >
                        <Clock size={13} aria-hidden="true" /> {clock(time)}
                      </button>
                    ))
                  ) : (
                    <p className="ggs-schedule__off">Penuh — jam jaganya sudah terisi semua.</p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      ))}

      <p className="ggs-schedule__note">
        <MessageCircle size={14} aria-hidden="true" /> Jam dalam WIB. Jadwal bisa berubah, jadi studio akan
        mengonfirmasi lewat WhatsApp sebelum kamu datang.
      </p>
    </section>
  );
}

/** Home page section: who is in today, who is off, and the first free hours, one tap from the front door. */
export function GgsScheduleHome() {
  const schedule = useGgsLive('jadwal', bundledSchedule);
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 60000);
    return () => window.clearInterval(timer);
  }, []);
  const today = jakartaToday(now);
  const summary = scheduleSummary(publicSchedule(schedule), today, now);
  const rows = SCHEDULE_TEAM_GROUPS.flatMap((group) =>
    group.members.map((member) => ({ group, member, state: scheduleForDay(schedule, member.id, today, now) })),
  );

  return (
    <section className="ggs-schedule-home" aria-labelledby="home-schedule-title" data-testid="section-home-schedule">
      <div className="ggs-schedule-home__head">
        <div className="ggs-schedule-home__head-text">
          <p className="clearer-kicker">JADWAL HARI INI</p>
          <h2 id="home-schedule-title">
            Siapa yang masuk
            <br />
            <em>hari ini?</em>
          </h2>
          <p>{summaryLine(summary, ' Tekan jam untuk pesan lewat WhatsApp.')}</p>
        </div>
        <Link href="/jadwal" className="clearer-primary-button" data-testid="link-home-schedule-all">
          Lihat jadwal <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </div>
      <div className="ggs-schedule-home__row" role="list" aria-label="Karyawan dan jam kosong hari ini">
        {rows.map(({ group, member, state }) => (
          <article
            className={`ggs-schedule-home__card ggs-schedule-home__card--${state.status}`}
            key={member.id}
            role="listitem"
            data-testid={`home-schedule-${member.id}`}
          >
            <img className="ggs-schedule-home__photo" src={teamImage(member.image)} alt="" loading="lazy" />
            <strong>{member.name ?? member.role}</strong>
            <span className="ggs-schedule-home__role">{member.role}</span>
            <span className={`ggs-schedule-home__status ggs-schedule-home__status--${state.status}`}>
              {state.status === 'masuk' ? 'Masuk' : 'Libur'}
            </span>
            {state.status === 'libur' ? (
              <span className="ggs-schedule-home__off">Libur hari ini</span>
            ) : state.slots.length ? (
              <span className="ggs-schedule-home__slots">
                {state.slots.slice(0, 3).map((time) => (
                  <button
                    key={time}
                    type="button"
                    onClick={() =>
                      openGgsOrder({
                        kind: 'layanan',
                        studio: group.id,
                        staffId: member.id,
                        date: today,
                        time,
                        source: 'Beranda · Jadwal Karyawan',
                      })
                    }
                    data-testid={`home-schedule-slot-${member.id}-${time}`}
                  >
                    {clock(time)}
                  </button>
                ))}
                {state.slots.length > 3 && <small>+{state.slots.length - 3} jam lagi</small>}
              </span>
            ) : (
              <span className="ggs-schedule-home__off">Penuh — jam habis</span>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

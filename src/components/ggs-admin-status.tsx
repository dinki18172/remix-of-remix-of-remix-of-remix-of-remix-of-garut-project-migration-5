// GGS admin CMS, menu "Status karyawan": one tap marks an employee penuh, another opens them again.
// Every tap is saved straight away; the public schedule picks it up within about a minute.
import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CircleCheck, CircleSlash, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Studio } from "@/components/ggs-admin-kasir";
import { aturStatusKaryawanGgs } from "@/lib/ggs-admin.functions";
import { statusKaryawan } from "@/lib/ggs-status";
import { jakartaToday } from "../../scripts/ggs-hair-studio/diskon";
import { scheduleDateLabel, scheduleDayNumber, scheduleNextDays, type GgsSchedule } from "../../scripts/ggs-hair-studio/jadwal";
import { TEAM_GROUPS } from "../../scripts/ggs-hair-studio/team-data";

const LABEL = {
  libur: { teks: "Libur", warna: "bg-[#8a7b6c]" },
  selesai: { teks: "Jam kerja selesai", warna: "bg-[#8a7b6c]" },
  penuh: { teks: "Penuh", warna: "bg-[#a8792b]" },
  kosong: { teks: "Kosong", warna: "bg-[#2f7a4d]" },
} as const;
const titik = (time: string) => time.replace(":", ".");

export function StatusKaryawanGgs({ studio, jadwal }: { studio: Studio; jadwal: GgsSchedule }) {
  const atur = useServerFn(aturStatusKaryawanGgs);
  const qc = useQueryClient();
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 60000);
    return () => window.clearInterval(timer);
  }, []);
  const today = jakartaToday(now);
  const days = scheduleNextDays(today, 7);
  const [pilih, setPilih] = useState("");
  const hari = days.includes(pilih) ? pilih : today;
  const [pesan, setPesan] = useState("");
  const [cari, setCari] = useState("");
  const m = useMutation({
    mutationFn: (v: { staffId: string; times: string[] }) => atur({ data: { ...v, date: hari } }),
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: ["ggs-cms"] });
      setPesan("Tersimpan. Web GGS ikut berubah dalam ±1 menit.");
    },
    onError: (e) => setPesan(e instanceof Error ? e.message : "Gagal menyimpan. Coba lagi."),
  });
  const simpan = (staffId: string, times: string[]) => { setPesan(""); m.mutate({ staffId, times }); };
  const anggota = TEAM_GROUPS.find((g) => g.id === studio)?.members ?? [];
  const tampil = anggota.filter((a) => `${a.name ?? ""} ${a.role}`.toLowerCase().includes(cari.trim().toLowerCase()));
  const states = anggota.map((a) => statusKaryawan(jadwal, a.id, hari, now));

  return (
    <section>
      <dl className="mb-4 grid grid-cols-3 gap-2">
        {[["Tersedia", states.filter((s) => s.status === "kosong").length], ["Penuh", states.filter((s) => s.status === "penuh").length], ["Libur / selesai", states.filter((s) => s.status === "libur" || s.status === "selesai").length]].map(([label, value]) => <div key={label} className="rounded-lg bg-card p-3 text-card-foreground"><dt className="text-xs opacity-70">{label}</dt><dd className="mt-1 text-xl font-bold tabular-nums">{value}</dd></div>)}
      </dl>
      <div className="relative mb-4"><Search className="absolute left-3 top-3 size-4 text-muted-foreground" /><Input aria-label="Cari karyawan" placeholder="Cari nama atau posisi karyawan…" value={cari} onChange={(e) => setCari(e.target.value)} className="h-10 bg-card pl-9" /></div>
      <div className="mb-4 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Pilih hari">
        {days.map((d) => (
          <button key={d} type="button" role="tab" aria-selected={d === hari} onClick={() => { setPilih(d); setPesan(""); }} data-testid={`status-hari-${d}`}
            className={`grid min-w-[68px] shrink-0 gap-0.5 rounded-xl border px-3 py-2 text-center ${d === hari ? "border-(--ggs-aksen) bg-(--ggs-aksen) text-white" : "border-[#d8c9b8] bg-white text-[#6b5a4a]"}`}>
            <span className="text-[11px] font-semibold">{scheduleDateLabel(d, today)}</span>
            <span className="text-lg font-bold leading-none">{scheduleDayNumber(d)}</span>
          </button>
        ))}
      </div>
      <div className="grid gap-3 xl:grid-cols-2">
        {tampil.map((a) => {
          const st = statusKaryawan(jadwal, a.id, hari, now);
          const kosong = st.jam.filter((j) => !j.terisi).length;
          const sibuk = m.isPending && m.variables?.staffId === a.id;
          const label = LABEL[st.status];
          return (
            <div key={a.id} className="rounded-xl bg-white p-4" data-testid={`status-staf-${a.id}`} aria-busy={sibuk}>
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <img src={`/ggs-hair-studio${a.image}`} alt="" className="size-12 shrink-0 rounded-lg object-cover" loading="lazy" />
                  <div className="min-w-0">
                  <p className="truncate font-semibold">{a.name ?? a.role}</p>
                  <p className="truncate text-xs text-[#6b5a4a]">{a.role}{st.from ? ` · ${titik(st.from)}–${titik(st.to)}` : ""}</p>
                  {/\badmin\b/i.test(a.role) && <p className="mt-1 text-[11px] text-muted-foreground">Jadwal internal</p>}
                  </div>
                </div>
                <span data-testid={`status-label-${a.id}`} className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold text-white ${label.warna}`}>
                  {label.teks}{st.status === "kosong" ? ` · ${kosong} jam` : ""}
                </span>
              </div>
              {st.status === "libur" ? (
                <p className="mt-3 text-sm text-[#8a7b6c]">Tidak masuk di hari ini. Ubah hari masuk di Karyawan › Jadwal tetap.</p>
              ) : st.status === "selesai" ? (
                <p className="mt-3 text-sm text-[#8a7b6c]">Jam kerja hari ini sudah lewat. Pilih hari lain di atas.</p>
              ) : (
                <>
                  <div className="mt-3 grid gap-2 min-[380px]:grid-cols-2">
                    <Button type="button" disabled={sibuk || kosong === 0} data-testid={`status-penuh-${a.id}`}
                      className="h-11 bg-[#a8792b] text-white hover:bg-[#8f6622]" onClick={() => simpan(a.id, st.jam.map((j) => j.time))}>
                      <CircleSlash />Tandai penuh
                    </Button>
                    <Button type="button" disabled={sibuk || kosong === st.jam.length} data-testid={`status-buka-${a.id}`}
                      className="h-11 bg-[#2f7a4d] text-white hover:bg-[#25633e]" onClick={() => simpan(a.id, [])}>
                      <CircleCheck />Buka lagi
                    </Button>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {st.jam.map((j) => (
                      <button key={j.time} type="button" aria-pressed={j.terisi} disabled={sibuk} data-testid={`status-jam-${a.id}-${j.time}`}
                        aria-label={`${titik(j.time)} ${j.terisi ? "terisi" : "kosong"}`}
                        onClick={() => simpan(a.id, st.jam.filter((x) => (x.time === j.time ? !x.terisi : x.terisi)).map((x) => x.time))}
                        className={`rounded-full border px-3 py-1.5 text-sm font-semibold disabled:opacity-60 ${j.terisi ? "border-[#a8792b] bg-[#a8792b] text-white line-through" : "border-[#2f7a4d] text-[#2f7a4d]"}`}>
                        {titik(j.time)}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
      {!tampil.length && <p className="py-8 text-center text-sm text-muted-foreground">Karyawan tidak ditemukan.</p>}
      {pesan && <p role="status" className="sticky bottom-3 mt-4 rounded-xl bg-white/95 p-3 text-sm font-medium shadow">{pesan}</p>}
    </section>
  );
}

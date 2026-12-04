import { useState } from "react";
import {
  RAKSA_BUMI,
  SKALA_PESERTA,
  rencanaAksiRaksaBumi,
  raksaBumiRencanaWaUrl,
  type SkalaPeserta,
} from "@/data/raksa-bumi";
import { ArrowUpRight, Check, Clock, MapPin, Users } from "lucide-react";

export function SimulasiAksiGarut() {
  const [programId, setProgramId] = useState<string>(RAKSA_BUMI.program[0].id);
  const [peserta, setPeserta] = useState<SkalaPeserta>(50);

  const rencana = rencanaAksiRaksaBumi(programId, peserta);

  return (
    <section id="rancang-aksi" style={{ backgroundColor: "var(--na-band)" }}>
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="max-w-2xl">
          <p className="na-mono text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: "var(--na-accent)" }}>
            Perancang Aksi Cepat
          </p>
          <h2 className="na-display mt-2 text-[clamp(1.35rem,4vw,2.25rem)] leading-tight">
            Rancang Aksi Lingkungan untuk Tim, Sekolah, atau Komunitasmu
          </h2>
          <p className="mt-3 text-sm leading-6 sm:text-base" style={{ color: "var(--na-muted)" }}>
            Pilih jenis program dan perkiraan jumlah peserta untuk melihat gambaran kegiatan, lalu kirim langsung ke WhatsApp untuk penyesuaian jadwal.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.05fr_1fr]">
          <div className="rounded-3xl border p-6" style={{ borderColor: "var(--na-border)", backgroundColor: "var(--na-surface)" }}>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em]" style={{ color: "var(--na-muted)" }}>
                1. Pilih Program di Garut
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {RAKSA_BUMI.program.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    data-aktif={item.id === programId}
                    onClick={() => setProgramId(item.id)}
                    className="na-pill rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm"
                  >
                    {item.namaSunda}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-7">
              <p className="text-xs font-bold uppercase tracking-[0.14em]" style={{ color: "var(--na-muted)" }}>
                2. Perkiraan Peserta
              </p>
              <div className="mt-3 grid grid-cols-4 gap-2">
                {SKALA_PESERTA.map((jumlah) => (
                  <button
                    key={jumlah}
                    type="button"
                    data-aktif={jumlah === peserta}
                    onClick={() => setPeserta(jumlah)}
                    className="na-pill rounded-xl py-2.5 text-center text-sm font-bold transition"
                  >
                    {jumlah}
                  </button>
                ))}
              </div>
            </div>

            <p className="mt-6 text-xs leading-5" style={{ color: "var(--na-muted)" }}>
              Gambaran ini bersifat fleksibel — titik lokasi, jumlah bibit, dan kebutuhan logistik bisa disesuaikan bersama tim lapangan.
            </p>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border p-6" style={{ borderColor: "var(--na-border)", backgroundColor: "var(--na-surface)" }}>
            <div>
              <span className="na-mono text-xs font-bold" style={{ color: "var(--na-accent)" }}>
                {rencana.program.namaSunda}
              </span>
              <h3 className="na-display mt-1 text-2xl font-bold">{rencana.program.judul}</h3>
              <p className="mt-2 text-sm leading-6" style={{ color: "var(--na-ink)" }}>
                {rencana.estimasiDampak}
              </p>

              <dl className="mt-5 grid gap-2.5 text-xs sm:grid-cols-2">
                <div className="rounded-xl p-3" style={{ backgroundColor: "var(--na-bg)" }}>
                  <dt className="flex items-center gap-1.5 font-semibold" style={{ color: "var(--na-muted)" }}>
                    <MapPin className="h-3.5 w-3.5" style={{ color: "var(--na-accent)" }} /> Rekomendasi Wilayah
                  </dt>
                  <dd className="mt-1 font-bold">{rencana.program.lokasiGarut}</dd>
                </div>
                <div className="rounded-xl p-3" style={{ backgroundColor: "var(--na-bg)" }}>
                  <dt className="flex items-center gap-1.5 font-semibold" style={{ color: "var(--na-muted)" }}>
                    <Clock className="h-3.5 w-3.5" style={{ color: "var(--na-accent)" }} /> Durasi Ideal
                  </dt>
                  <dd className="mt-1 font-bold">{rencana.durasi}</dd>
                </div>
              </dl>

              <ul className="mt-5 space-y-2">
                {rencana.perlengkapan.map((alat) => (
                  <li key={alat} className="flex items-start gap-2 text-sm" style={{ color: "var(--na-muted)" }}>
                    <Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--na-accent)" }} />
                    {alat}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-5" style={{ borderColor: "var(--na-border)" }}>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold" style={{ color: "var(--na-muted)" }}>
                <Users className="h-3.5 w-3.5" style={{ color: "var(--na-accent)" }} /> {rencana.peserta} peserta
              </span>
              <a
                href={raksaBumiRencanaWaUrl(rencana)}
                target="_blank"
                rel="noopener noreferrer"
                className="na-btn-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition"
              >
                Kirim Rencana ke WhatsApp <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
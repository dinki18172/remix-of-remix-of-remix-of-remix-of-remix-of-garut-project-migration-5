import { Button } from "@/components/ui/button";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import type { ReactNode } from "react";
import latarMewah from "@/assets/tahun-baru-latar-mewah.webp";
import fotoPenutup from "@/assets/tahun-baru-penutup-penari.jpeg";
import {
  KONTEN_SANGGAR_TAHUN_BARU,
  KOMPOSISI_PENARI_TAHUN_BARU,
  PARADE_TARI_NUSANTARA,
  HARGA_PAKET_TAHUN_BARU,
  ISI_PAKET_TAHUN_BARU,
  PENJELASAN_KONSEP_TAHUN_BARU,
  TOTAL_PENARI_TAHUN_BARU,
  TAHUN_BARU_BUDAYA,
  WHATSAPP_SADULI_TAHUN_BARU,
  proposalTahunBaruWaUrl,
  type ButirKonsepSanggar,
  type JenisSlideTahunBaru,
  type TariNusantara,
} from "@/data/tahun-baru-budaya";

function Frame({ children, foto, shade = "left", tampilkanKontak = true }: { children: ReactNode; foto?: string; shade?: "left" | "cover" | "content"; tampilkanKontak?: boolean }) {
  return (
    <div className={`tbb-slide ${foto ? "tbb-slide-photo" : "tbb-slide-editorial"}`}>
      <img src={foto ?? latarMewah} alt="" className="tbb-photo" />
      <div className={foto ? `tbb-shade-${shade}` : "tbb-shade-editorial"} />
      <div className="tbb-body">{children}</div>
      <footer className="tbb-footer z-10">
        <span>Gema Budaya Nusantara · Saduli Ragap Present</span>
        {tampilkanKontak && <a href={proposalTahunBaruWaUrl()} target="_blank" rel="noopener noreferrer" className="shrink-0 font-bold text-[var(--tbb-gold)]">WA Saduli · {WHATSAPP_SADULI_TAHUN_BARU.nomor}</a>}
      </footer>
    </div>
  );
}

function PanelKanan({ children }: { children: ReactNode }) {
  return (
    <div className="absolute right-[5%] top-1/2 z-10 w-[34%] -translate-y-1/2 rounded-[1.4cqw] border border-[var(--tbb-gold)]/45 bg-[var(--tbb-bg-deep)]/55 p-[2cqw] shadow-[0_0_4cqw_rgba(216,180,95,0.18)] backdrop-blur-sm">
      <div className="pointer-events-none absolute inset-[0.6cqw] rounded-[1cqw] border border-[var(--tbb-gold)]/20" />
      {children}
    </div>
  );
}

function AlurTari() {
  return (
    <PanelKanan>
      <p className="mb-[1.2cqw] text-center text-[0.95cqw] font-semibold uppercase tracking-[0.3em] text-[var(--tbb-gold)]">Alur Pertunjukan</p>
      <ol className="relative space-y-[1cqw]">
        <span className="absolute bottom-[1.4cqw] left-[1.4cqw] top-[1.4cqw] w-px bg-gradient-to-b from-[var(--tbb-gold)]/10 via-[var(--tbb-gold)]/70 to-[var(--tbb-gold)]/10" />
        {PARADE_TARI_NUSANTARA.map((t, i) => (
          <li key={t.wilayah} className="relative flex items-center gap-[1.2cqw]">
            <span className="grid h-[2.8cqw] w-[2.8cqw] shrink-0 place-items-center rounded-full border border-[var(--tbb-gold)] bg-[var(--tbb-bg-deep)] font-psg-display text-[1.2cqw] font-bold text-[var(--tbb-gold)]">{i + 1}</span>
            <span className="min-w-0">
              <span className="block truncate font-psg-display text-[1.35cqw] font-bold text-[var(--tbb-text)]">{t.tarian}</span>
              <span className="block text-[0.95cqw] text-[var(--tbb-muted)]">{t.wilayah}</span>
            </span>
          </li>
        ))}
        <li className="relative flex items-center gap-[1.2cqw]">
          <span className="grid h-[2.8cqw] w-[2.8cqw] shrink-0 place-items-center rounded-full bg-[var(--tbb-gold)] text-[1.3cqw] text-[var(--tbb-bg-deep)]">✦</span>
          <span className="font-psg-display text-[1.35cqw] font-bold text-[var(--tbb-gold)]">Salam Penutup Bersama</span>
        </li>
      </ol>
    </PanelKanan>
  );
}

function GridKonsep({ items, duaKolom = false }: { items: readonly ButirKonsepSanggar[]; duaKolom?: boolean }) {
  return (
    <div className={`tbb-content-grid ${duaKolom ? "grid-cols-2" : "grid-cols-3"}`}>
      {items.map((it) => (
        <div key={it.label} className="tbb-card">
          <p className="tbb-card-label">{it.label}</p>
          <h3 className="tbb-card-title">{it.judul}</h3>
          <p className="tbb-card-copy">{it.isi}</p>
        </div>
      ))}
    </div>
  );
}

function SlideParadeTari({ tari }: { tari: TariNusantara | undefined }) {
  if (!tari) return null;
  return (
    <Frame>
      <div className="tbb-dance-layout">
        <figure className="tbb-costume">
          <img src={tari.fotoBusana} alt={`Ilustrasi referensi busana ${tari.tarian}`} />
          <figcaption>Busana panggung</figcaption>
        </figure>
        <div className="tbb-dance-copy">
          <p className="tbb-eyebrow">{tari.wilayah} · Usulan Penampilan</p>
          <h2 className="tbb-title">{tari.tarian}</h2>
          <p className="tbb-lead">{tari.makna}</p>
          <dl className="tbb-dance-details">
            <div><dt>Asal daerah</dt><dd>{tari.asal}</dd></div>
            <div><dt>Busana & properti</dt><dd>{tari.busana}</dd></div>
            <div><dt>Judul lagu / iringan</dt><dd><strong>{tari.lagu}</strong><p>{tari.catatanIringan}</p></dd></div>
          </dl>
          <p className="tbb-dance-note">Detail busana dan penampilan disesuaikan dengan kebutuhan acara. <a href={tari.sumber} target="_blank" rel="noopener noreferrer">Referensi budaya ↗</a></p>
        </div>
      </div>
    </Frame>
  );
}

function TombolPemesanan({ label = "Hubungi Kami" }: { label?: string }) {
  return (
    <Button asChild variant="ghost" className="tbb-contact-button no-default-hover-elevate no-default-active-elevate">
    <a
      href={proposalTahunBaruWaUrl()}
      target="_blank"
      rel="noopener noreferrer"
    >
      <MessageCircle aria-hidden="true" />
      {label}
      <ArrowUpRight aria-hidden="true" />
    </a>
    </Button>
  );
}

export function SlideTahunBaru({ id }: { id: JenisSlideTahunBaru }) {
  switch (id) {
    case "sampul":
      return (
        <Frame foto={TAHUN_BARU_BUDAYA.sampul} shade="cover">
          <div className="mt-auto pb-[2.6cqw]">
            <p className="tbb-eyebrow">{TAHUN_BARU_BUDAYA.mitra}</p>
            <h1 className="tbb-cover-title mt-[0.8cqw]">{TAHUN_BARU_BUDAYA.judul}</h1>
            <p className="mt-[1cqw] font-psg-display text-[1.7cqw] italic text-[var(--tbb-gold)]">{TAHUN_BARU_BUDAYA.tagline}</p>
            <div className="mt-[1.8cqw] flex flex-wrap gap-[1.8cqw] text-[1.08cqw] text-[var(--tbb-text)]/90">
              <span>{TOTAL_PENARI_TAHUN_BARU} penari · {KOMPOSISI_PENARI_TAHUN_BARU.lakiLaki} laki-laki · {KOMPOSISI_PENARI_TAHUN_BARU.perempuan} perempuan · Lima tarian daerah</span>
              <span>·</span>
              <span>{TAHUN_BARU_BUDAYA.lokasi} · Konsep pertunjukan</span>
            </div>
          </div>
        </Frame>
      );
    case "tentang":
      return (
        <Frame>
          <p className="tbb-eyebrow">Tentang Konsep</p>
          <h2 className="tbb-title">Pertunjukan Budaya untuk Acara Tahun Baru Anda</h2>
          <p className="tbb-lead">{PENJELASAN_KONSEP_TAHUN_BARU}</p>
          <GridKonsep items={KONTEN_SANGGAR_TAHUN_BARU.tentang} />
          <p className="tbb-section-note">{TAHUN_BARU_BUDAYA.statusUsulan}</p>
        </Frame>
      );
    case "nilai":
      return (
        <Frame>
          <p className="tbb-eyebrow">Keunggulan Pertunjukan</p>
          <h2 className="tbb-title">Lima Warna Budaya, Satu Pengalaman Berkesan</h2>
          <p className="tbb-lead">Hadirkan suasana tahun baru yang meriah melalui kekayaan gerak, musik, dan busana Nusantara untuk tamu acara Anda.</p>
          <GridKonsep items={KONTEN_SANGGAR_TAHUN_BARU.nilai} />
        </Frame>
      );
    case "konsep":
      return (
        <Frame>
          <div className="my-auto max-w-[54%]">
            <p className="tbb-eyebrow">Konsep Panggung</p>
            <h2 className="tbb-title">Lima Tarian, Satu Perjalanan Nusantara</h2>
            <p className="tbb-lead !max-w-full">Perjalanan dimulai dari Sajojo Papua, Tari Piring Sumatera Barat, kekompakan Kecak Bali, kisah Rama Sinta Jawa Tengah, lalu ditutup oleh Jaipong Kreasi Jawa Barat.</p>
            <ul className="mt-[1.8cqw] space-y-[0.9cqw] text-[1.18cqw] text-[var(--tbb-text)]">
              <li>• <strong>Satu Tim</strong> berisi 5 laki-laki dan 7 perempuan, dengan formasi sesuai karya.</li>
              <li>• <strong>Transisi Mengalir</strong> memberi waktu untuk pergantian kostum dan iringan.</li>
              <li>• <strong>Salam Penutup</strong> seluruh penari kembali bersama; bukan tarian tambahan.</li>
            </ul>
          </div>
          <AlurTari />
        </Frame>
      );
    case "tari-papua": return <SlideParadeTari tari={PARADE_TARI_NUSANTARA[0]} />;
    case "tari-sumatera-barat": return <SlideParadeTari tari={PARADE_TARI_NUSANTARA[1]} />;
    case "tari-bali": return <SlideParadeTari tari={PARADE_TARI_NUSANTARA[2]} />;
    case "tari-jawa-tengah": return <SlideParadeTari tari={PARADE_TARI_NUSANTARA[3]} />;
    case "tari-jawa-barat": return <SlideParadeTari tari={PARADE_TARI_NUSANTARA[4]} />;
    case "peran":
      return (
        <Frame>
          <p className="tbb-eyebrow">Tim Pertunjukan</p>
          <h2 className="tbb-title">Tim yang Siap Menghidupkan Panggung Anda</h2>
          <p className="tbb-lead">Penari, kostum, konsep, dan crew dipersiapkan dalam satu paket pertunjukan.</p>
          <GridKonsep items={KONTEN_SANGGAR_TAHUN_BARU.peran} duaKolom />
        </Frame>
      );
    case "artistik":
      return (
        <Frame>
          <p className="tbb-eyebrow">Arah Artistik</p>
          <h2 className="tbb-title">Musik, Kostum, dan Properti Mengikuti Kebutuhan Karya</h2>
          <p className="tbb-lead">Setiap bagian membawa karakter daerahnya, dengan iringan dan detail visual yang menyatu dalam rangkaian pertunjukan.</p>
          <GridKonsep items={KONTEN_SANGGAR_TAHUN_BARU.artistik} />
        </Frame>
      );
    case "paket":
      return (
        <Frame>
          <p className="tbb-eyebrow">Paket Pertunjukan</p>
          <h2 className="tbb-title">Satu Paket, Semua Beres</h2>
          <p className="mt-[1.5cqw] font-psg-display text-[2.1cqw] font-bold uppercase tracking-[0.24em] text-[var(--tbb-text)]">Budget</p>
          <p className="font-psg-display text-[5.2cqw] font-black leading-none text-[var(--tbb-gold)]">Rp{HARGA_PAKET_TAHUN_BARU.toLocaleString("id-ID")}</p>
          <p className="tbb-lead !max-w-full">Tim kami menyiapkan pertunjukan dari konsep sampai hari H, sehingga acara Anda tampil berkesan dan dikenal lebih luas.</p>
          <div className="mt-[1.5cqw] grid grid-cols-4 gap-[1cqw]">
            {ISI_PAKET_TAHUN_BARU.map((item) => (
              <div key={item.label} className="rounded-[0.8cqw] border border-[var(--tbb-gold)]/30 bg-[var(--tbb-bg-deep)]/60 p-[1.1cqw]">
                <p className="font-psg-display text-[1.3cqw] font-bold leading-tight text-[var(--tbb-text)]">{item.judul}</p>
                <p className="mt-[0.4cqw] text-[0.95cqw] leading-snug text-[var(--tbb-muted)]">{item.isi}</p>
              </div>
            ))}
          </div>
        </Frame>
      );
    case "gabung":
      return (
        <Frame>
          <p className="tbb-eyebrow">Pemesanan Pertunjukan</p>
          <h2 className="tbb-title">Hadirkan Gema Budaya Nusantara di Acara Anda</h2>
          <p className="tbb-lead">Sampaikan tanggal, lokasi, dan kebutuhan acara Anda kepada Saduli untuk pemesanan paket pertunjukan.</p>
          <GridKonsep items={KONTEN_SANGGAR_TAHUN_BARU.peserta} />
          <div className="mt-[2cqw]"><TombolPemesanan /></div>
        </Frame>
      );
    case "penutup":
      return (
        <Frame foto={fotoPenutup} shade="content" tampilkanKontak={false}>
          <div className="my-auto max-w-[74%]">
            <p className="tbb-eyebrow">Terima Kasih</p>
            <h2 className="tbb-cover-title mt-[0.6cqw]">Hadirkan Pesona Nusantara di Acara Anda</h2>
            <p className="tbb-lead mt-[1.2cqw] !max-w-full">Terima kasih atas kesempatan untuk menyampaikan penawaran ini. Saduli Ragap Present siap menghadirkan konsep dan penampilan budaya yang berkesan bagi tamu Anda. Kami menantikan kesempatan untuk menjadi bagian dari perayaan tahun baru Anda.</p>
            <div className="mt-[2.2cqw]">
              <TombolPemesanan label={`Saduli · ${WHATSAPP_SADULI_TAHUN_BARU.nomor}`} />
            </div>
          </div>
        </Frame>
      );
  }
}

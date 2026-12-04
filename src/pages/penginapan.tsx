import { useState } from "react";
import {
  ArrowRight, ArrowUpRight, BedDouble, Building2, CalendarDays, Check,
  ClipboardList, Cloud, House, MapPin, MessageCircle, Search, Users,
} from "lucide-react";
import { Layout } from "@/components/layout";
import { PenginapanStayScene } from "@/components/penginapan-stay-scene";
import { Reveal, StickerIcon, eoIconCss, hand } from "@/components/eo-style";
import { Button } from "@/components/ui/button";
import { jenisPenginapan, penginapanWaUrl } from "@/data/penginapan";

const icons = { hotel: Building2, villa: House, homestay: BedDouble };
const colors = ["var(--color-stay-terracotta)", "var(--color-stay-sun)", "var(--color-stay-forest)"];
const marqueeItems = ["Hotel", "Villa", "Homestay", "Liburan Keluarga", "Perjalanan Rombongan", "Garut • Jawa Barat"];
const promises = [
  { icon: BedDouble, title: "Pilihan fleksibel", note: "Hotel, villa, homestay" },
  { icon: Users, title: "Bisa untuk rombongan", note: "Keluarga, teman, atau tim" },
  { icon: MessageCircle, title: "Diskusi langsung", note: "Konfirmasi lewat WhatsApp" },
];
const steps = [
  { icon: MessageCircle, title: "Ceritakan rencana", desc: "Pilih jenis tempat, tanggal, dan jumlah tamu." },
  { icon: Search, title: "Diskusikan pilihan", desc: "Tanyakan tempat, fasilitas, harga, dan ketersediaan." },
  { icon: Check, title: "Konfirmasi kebutuhan", desc: "Lanjutkan detail menginap bersama tim Nempo." },
];
const inputClass = "mt-2 min-h-12 w-full min-w-0 rounded-2xl border border-input bg-background px-4 text-base text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-stay-terracotta";

function SectionHead({ eyebrow, title, note }: { eyebrow: string; title: string; note: string }) {
  return (
    <div className="mb-7 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-stay-terracotta">{eyebrow}</p>
      <h2 className="mt-2 text-[26px] font-extrabold leading-tight text-stay-ink sm:text-4xl">{title}</h2>
      <p className={`${hand} mt-1 text-xl text-stay-terracotta`}>{note}</p>
    </div>
  );
}

export default function PenginapanPage() {
  const [jenis, setJenis] = useState("Hotel");
  const [tanggal, setTanggal] = useState("");
  const [tamu, setTamu] = useState("");
  const [catatan, setCatatan] = useState("");

  const scrollTo = (id: string) => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(id)?.scrollIntoView({ behavior: reduced ? "instant" : "smooth", block: "start" });
  };
  const choose = (name: string) => {
    setJenis(name);
    scrollTo("konsultasi-penginapan");
  };

  return (
    <Layout>
      <main className="stay-page bg-stay-cream pb-16 text-stay-ink">
        <style>{eoIconCss}</style>

        <section className="stay-hero-bg relative isolate overflow-hidden px-4 pb-3 pt-7 sm:px-6 sm:pt-9">
          <Cloud className="wed-float pointer-events-none absolute left-[7%] top-16 hidden h-9 w-9 text-stay-terracotta/20 sm:block" aria-hidden />
          <Cloud className="wed-float-slow pointer-events-none absolute right-[8%] top-24 hidden h-12 w-12 text-stay-sun/30 sm:block" aria-hidden />
          <MapPin className="wed-wiggle pointer-events-none absolute left-[14%] top-40 hidden h-6 w-6 text-stay-forest/30 sm:block" aria-hidden />
          <div className="relative z-10 mx-auto max-w-3xl text-center">
            <p className={`${hand} eo-hero text-xl text-stay-terracotta sm:text-2xl`}>mau istirahat sebentar?</p>
            <h1 className="eo-hero mt-1.5 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl" style={{ animationDelay: "80ms" }}>
              Nempo <span className="text-stay-terracotta">Penginapan</span>
            </h1>
            <p className="eo-hero mx-auto mt-3 max-w-xl text-xs leading-relaxed text-stay-ink/75 sm:text-sm" style={{ animationDelay: "140ms" }}>
              Cari hotel, villa, atau homestay di Garut sesuai rencana liburan dan perjalananmu.
            </p>
            <div className="eo-hero mt-4 flex flex-wrap items-center justify-center gap-2.5" style={{ animationDelay: "200ms" }}>
              <Button size="lg" className="wed-sticker eo-btn-shine rounded-full bg-stay-terracotta px-6 text-primary-foreground hover:bg-stay-terracotta/90" onClick={() => scrollTo("pilihan-penginapan")}>
                Pilih Penginapan <ArrowRight />
              </Button>
              <Button size="lg" variant="outline" className="rounded-full border-stay-terracotta/40 bg-card/70 px-6 text-stay-terracotta hover:bg-card" onClick={() => scrollTo("konsultasi-penginapan")}>
                Tanya Dulu
              </Button>
            </div>
          </div>
          <div className="relative mt-3"><PenginapanStayScene /></div>
          <svg className="pointer-events-none absolute bottom-0 left-0 w-full text-stay-terracotta" viewBox="0 0 1440 42" preserveAspectRatio="none" aria-hidden>
            <path d="M0,24 C240,42 480,4 720,22 C960,40 1200,8 1440,24 L1440,42 L0,42 Z" fill="currentColor" />
          </svg>
        </section>

        <div className="overflow-hidden bg-stay-terracotta py-3 text-primary-foreground" aria-hidden>
          <div className="wed-marquee flex w-max items-center gap-8">
            {[...marqueeItems, ...marqueeItems].map((item, index) => (
              <span key={index} className="flex items-center gap-8 text-sm font-semibold tracking-wide">
                {item}<House className="h-3.5 w-3.5" />
              </span>
            ))}
          </div>
        </div>

        <section className="mx-auto max-w-5xl px-6 pt-10">
          <Reveal>
            <div className="grid grid-cols-3 divide-x divide-stay-ink/10 rounded-3xl border-2 border-dashed border-stay-terracotta/25 bg-card py-5 shadow-xl shadow-stay-ink/10">
              {promises.map((item) => (
                <div key={item.title} className="flex flex-col items-center px-2 text-center">
                  <item.icon className="size-5 text-stay-terracotta" strokeWidth={2} />
                  <p className="mt-1.5 text-[11px] font-extrabold text-stay-ink sm:text-sm">{item.title}</p>
                  <p className="mt-0.5 text-[10px] leading-tight text-muted-foreground sm:text-xs">{item.note}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        <section id="pilihan-penginapan" className="mx-auto max-w-5xl scroll-mt-24 px-6 py-12">
          <Reveal><SectionHead eyebrow="Pilihan Menginap" title="Mau menginap di mana?" note="pilih yang paling cocok" /></Reveal>
          <div className="grid gap-4 sm:grid-cols-3">
            {jenisPenginapan.map((item, index) => {
              const Icon = icons[item.id];
              const selected = jenis === item.nama;
              return (
                <Reveal key={item.id} delay={index * 70} className="h-full">
                  <article className={`wed-card-pop flex h-full flex-col items-center rounded-3xl border-2 bg-card p-5 text-center ${selected ? "border-stay-terracotta" : "border-dashed border-stay-ink/20"}`}>
                    <StickerIcon icon={Icon} color={colors[index] ?? colors[0]} delay={index} className="mb-3" />
                      <span className="mb-2 inline-flex min-h-6 items-center gap-1 rounded-full bg-stay-sand/60 px-3 py-1 text-[11px] font-bold text-stay-forest">
                      {selected ? <><Check className="size-3" /> Dipilih</> : `0${index + 1}`}
                    </span>
                    <h3 className="text-xl font-extrabold text-stay-ink">{item.nama}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{item.keterangan}</p>
                    <Button variant={selected ? "default" : "outline"} aria-pressed={selected} className={`mt-5 w-full rounded-full ${selected ? "bg-stay-terracotta text-primary-foreground hover:bg-stay-terracotta/90" : "border-stay-terracotta/30 text-stay-terracotta"}`} onClick={() => choose(item.nama)}>
                      Tanya {item.nama}<ArrowUpRight />
                    </Button>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>

        <section className="bg-stay-sand/45 px-6 py-12">
          <div className="mx-auto max-w-5xl">
            <Reveal><SectionHead eyebrow="Cara Konsultasi" title="Tiga langkah, tanpa ribet" note="ceritakan saja dulu" /></Reveal>
            <div className="grid gap-3 sm:grid-cols-3">
              {steps.map((step, index) => (
                <Reveal key={step.title} delay={index * 70} className="h-full">
                  <article className="wed-card-pop h-full rounded-3xl border-2 border-dashed border-stay-terracotta/25 bg-card p-5">
                    <div className="flex items-center justify-between">
                      <span className="grid size-11 place-items-center rounded-2xl bg-stay-forest text-primary-foreground"><step.icon className="size-5" /></span>
                      <span className={`${hand} text-3xl text-stay-terracotta/50`}>0{index + 1}</span>
                    </div>
                    <h3 className="mt-4 font-extrabold text-stay-ink">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.desc}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="konsultasi-penginapan" className="scroll-mt-24 bg-stay-forest px-5 py-12 text-primary-foreground">
          <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-[.9fr_1.1fr] md:items-center">
            <div>
              <p className={`${hand} text-2xl text-stay-sun`}>siap cari tempat singgah?</p>
              <h2 className="mt-2 text-3xl font-extrabold leading-tight sm:text-4xl">Ceritakan rencana menginapmu.</h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-primary-foreground/80">Tim Nempo akan membantu menanyakan pilihan tempat, fasilitas, harga, dan ketersediaan sesuai kebutuhanmu.</p>
              <ul className="mt-6 space-y-3 text-sm">
                {["Bisa untuk liburan keluarga atau rombongan", "Tanggal dan jumlah tamu bisa didiskusikan", "Pesan langsung terhubung ke WhatsApp"].map((item) => (
                  <li key={item} className="flex items-start gap-3"><span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-stay-sun text-stay-ink"><Check className="size-3" strokeWidth={3} /></span>{item}</li>
                ))}
              </ul>
            </div>

            <form data-no-deer className="grid min-w-0 gap-4 rounded-3xl border-2 border-dashed border-primary-foreground/25 bg-card p-5 text-foreground shadow-2xl shadow-stay-ink/20 sm:p-6" onSubmit={(event) => {
              event.preventDefault();
              window.open(penginapanWaUrl(jenis, tanggal, tamu, catatan), "_blank", "noopener,noreferrer");
            }}>
              <div className="flex items-center gap-3 border-b border-dashed border-border pb-4">
                <span className="grid size-11 place-items-center rounded-2xl bg-stay-sand/60 text-stay-terracotta"><ClipboardList className="size-5" /></span>
                <div><h3 className="font-extrabold text-stay-ink">Formulir penginapan</h3><p className="text-xs text-muted-foreground">Isi yang sudah kamu ketahui.</p></div>
              </div>
              <label htmlFor="stay-type" className="text-sm font-semibold">Jenis penginapan
                <select id="stay-type" className={inputClass} value={jenis} onChange={(event) => setJenis(event.target.value)}>
                  {jenisPenginapan.map((item) => <option key={item.id}>{item.nama}</option>)}
                </select>
              </label>
              <div className="grid min-w-0 gap-4 sm:grid-cols-2">
                <label htmlFor="stay-date" className="min-w-0 text-sm font-semibold"><span className="flex items-center gap-2"><CalendarDays className="size-4 text-stay-terracotta" />Tanggal menginap</span>
                  <input id="stay-date" type="date" className={inputClass} value={tanggal} onChange={(event) => setTanggal(event.target.value)} />
                </label>
                <label htmlFor="stay-guests" className="min-w-0 text-sm font-semibold"><span className="flex items-center gap-2"><Users className="size-4 text-stay-terracotta" />Jumlah tamu</span>
                  <input id="stay-guests" type="number" min="1" step="1" className={inputClass} placeholder="Contoh: 4" value={tamu} onChange={(event) => setTamu(event.target.value)} />
                </label>
              </div>
              <label htmlFor="stay-notes" className="text-sm font-semibold">Kebutuhan lainnya <span className="font-normal text-muted-foreground">(opsional)</span>
                <textarea id="stay-notes" className={`${inputClass} py-3`} rows={3} maxLength={1000} placeholder="Jumlah malam, kamar, area, atau anggaran" value={catatan} onChange={(event) => setCatatan(event.target.value)} />
              </label>
              <Button type="submit" size="lg" className="wed-sticker eo-btn-shine min-h-12 w-full rounded-full bg-stay-terracotta text-primary-foreground hover:bg-stay-terracotta/90">
                <MessageCircle />Tanya penginapan<ArrowRight />
              </Button>
              <p className="text-center text-xs leading-5 text-muted-foreground">Ketersediaan dan harga dikonfirmasi langsung oleh tim Nempo.</p>
            </form>
          </div>
        </section>
      </main>
    </Layout>
  );
}

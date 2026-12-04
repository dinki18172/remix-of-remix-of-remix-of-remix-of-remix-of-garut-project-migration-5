import { Layout } from "@/components/layout";
import { PartnershipProposalForm } from "@/components/partnership-proposal-form";
import { SEO } from "@/components/seo";
import { Link } from "@/lib/wouter";
import { ArrowRight, ExternalLink, Lock } from "lucide-react";
import { PROGRAM_NEMPO, type ProgramNempo } from "@/data/program";

const kelasKartu =
  "group flex flex-col overflow-hidden rounded-lg border border-border bg-background shadow-sm transition hover:shadow-lg";

function KartuProgramUtama({ p }: { p: ProgramNempo }) {
  if (p.tautanWeb) {
    // Website programs open in a new tab so the Nempo program page stays where it was.
    return (
      <a href={p.tautanWeb} target="_blank" rel="noopener noreferrer" className={kelasKartu}>
        <IsiKartuProgram p={p} />
      </a>
    );
  }
  return (
    <Link href={`/program/${p.slug}`} className={kelasKartu}>
      <IsiKartuProgram p={p} />
    </Link>
  );
}

function IsiKartuProgram({ p }: { p: ProgramNempo }) {
  return (
    <>
      <div className="relative aspect-video overflow-hidden bg-psg-bg">
        <img
          src={p.sampul}
          alt={p.judul}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-psg-bg/90 via-psg-bg/25 to-transparent" />
        {p.terkunci && (
          <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-psg-bg/80 px-3 py-1.5 text-[11px] font-semibold text-psg-text backdrop-blur">
            <Lock className="h-3 w-3" /> Pakai kata sandi
          </span>
        )}
        <div className="absolute bottom-4 left-5 right-5 md:bottom-6 md:left-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-psg-accent">{p.mitra}</p>
          <p className="mt-1 font-psg-display text-2xl font-black leading-tight text-psg-text sm:text-3xl">{p.judul}</p>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <p className="text-sm leading-6 text-muted-foreground">{p.ringkas}</p>
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-4">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
            {p.tautanWeb ? (
              <>
                Buka web <ExternalLink className="h-4 w-4" />
              </>
            ) : (
              <>
                {p.dokumen === "konsep" ? "Buka konsep" : "Buka proposal"} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </>
            )}
          </span>
          <span className="text-xs text-muted-foreground">{p.tahun}</span>
        </div>
      </div>
    </>
  );
}

export default function ProgramPage() {
  return (
    <Layout>
      <SEO
        title="Program Nempo Organizer"
        description="Program dan proposal kolaborasi Nempo Organizer, mulai dari Pasar Seni Garut 2027. Brand bisa langsung mengajukan kerja sama."
        keywords="program Nempo, Pasar Seni Garut, proposal kolaborasi Nempo, ajukan kerja sama sponsor Garut"
        path="/program"
      />
      <main className="min-h-screen bg-secondary/30 pb-24 text-foreground">
        <section>
          <div className="mx-auto max-w-6xl px-4 py-7 sm:px-6 sm:py-9 lg:px-8">
            <h1 className="text-3xl font-bold leading-tight">Program</h1>
            <p className="mt-2 text-sm text-muted-foreground">Karya dan kolaborasi bersama Nempo.</p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-5 md:grid-cols-2">
              {PROGRAM_NEMPO.map((p) => (
                <KartuProgramUtama key={p.slug} p={p} />
              ))}
            </div>

          <div className="mt-10">
            <PartnershipProposalForm />
          </div>
        </section>
      </main>
    </Layout>
  );
}

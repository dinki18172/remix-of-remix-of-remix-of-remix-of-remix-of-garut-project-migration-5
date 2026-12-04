import { useEffect, useState } from "react";
import { Download, LoaderCircle, PlusSquare, Share, EllipsisVertical, Monitor, Smartphone, ArrowDownToLine, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { BANNER_DISMISS_KEY, isBannerSnoozed, isIos, useInstallApp } from "@/lib/install-app";

export function DownloadAppBanner() {
  const { ready, installed, canPrompt, installing, install, guideOpen, setGuideOpen } = useInstallApp();
  // Starts hidden so the server and the first client paint agree; the effect
  // below reveals the banner only when it has not been closed recently.
  const [snoozed, setSnoozed] = useState(true);

  useEffect(() => {
    let dismissedAt: number | null = null;
    try {
      const raw = localStorage.getItem(BANNER_DISMISS_KEY);
      dismissedAt = raw ? Number(raw) : null;
    } catch { /* storage blocked: still show */ }
    setSnoozed(isBannerSnoozed(dismissedAt, Date.now()));
  }, []);

  const dismiss = () => {
    setSnoozed(true);
    try { localStorage.setItem(BANNER_DISMISS_KEY, String(Date.now())); } catch { /* ignore */ }
  };

  if (!ready || installed || snoozed) return null;
  const ios = isIos();
  const steps = ios
    ? [
      { icon: Share, title: "Buka di Safari", detail: "Jika dari Instagram atau WhatsApp, buka tautan ini di Safari terlebih dahulu." },
      { icon: Share, title: "Ketuk Bagikan", detail: "Pilih ikon bagikan pada menu Safari." },
      { icon: PlusSquare, title: "Tambahkan ke Layar Utama", detail: "Pilih opsi ini, lalu ketuk Tambah." },
    ]
    : [
      { icon: Monitor, title: "Buka di Chrome atau Edge", detail: "Jika dari Instagram atau WhatsApp, buka tautan ini di browser terlebih dahulu." },
      { icon: EllipsisVertical, title: "Buka menu browser", detail: "Ketuk menu ⋮ atau ⋯ di pojok browser." },
      { icon: PlusSquare, title: "Pasang aplikasi", detail: "Pilih Instal aplikasi atau Tambahkan ke layar utama, lalu konfirmasi." },
    ];
  return (
    <>
      <div role="region" aria-label="Download aplikasi Nempo" className="install-app-banner mx-auto mb-2 flex max-w-md items-center gap-3 rounded-lg p-3 md:max-w-xl">
        <button
          type="button"
          onClick={dismiss}
          aria-label="Tutup"
          className="flex size-7 shrink-0 items-center justify-center rounded-full install-app-banner-muted transition-colors hover:bg-secondary"
        >
          <X className="size-4" strokeWidth={2.25} />
        </button>
        <img src="/favicon-192.png?v=3" alt="" className="size-11 shrink-0 rounded-lg border border-border bg-background object-contain p-1" />
        <div className="min-w-0 flex-1">
          <p className="install-app-banner-title text-sm font-bold">Aplikasi Nempo.id</p>
          <p className="install-app-banner-muted mt-0.5 text-xs">Langsung dari layar utama</p>
        </div>
        <Button onClick={() => setGuideOpen(true)} className="install-app-banner-cta min-h-11 shrink-0 gap-2 px-4 text-sm font-bold"><Download />Download</Button>
      </div>
      <Dialog open={guideOpen} onOpenChange={setGuideOpen}>
        <DialogContent className="install-app-dialog w-[calc(100%-2rem)] max-w-sm max-h-[85dvh] overflow-y-auto rounded-lg p-6 [letter-spacing:0]">
          <div className="flex items-center gap-4 pr-4">
            <img src="/favicon-192.png?v=3" alt="" className="size-16 shrink-0 rounded-lg border border-border bg-muted object-contain p-2" />
            <div className="min-w-0">
              <DialogTitle className="text-xl leading-tight [letter-spacing:0]">Pasang Nempo.id</DialogTitle>
              <p className="mt-1 text-xs text-muted-foreground">Event · Wedding · Digital · Tourism</p>
            </div>
          </div>
          <DialogDescription className="leading-relaxed">Tambahkan Nempo.id ke layar utama perangkat Anda.</DialogDescription>
          {canPrompt ? (
            <Button disabled={installing} onClick={() => { void install(); }} className="min-h-12 w-full text-sm font-bold">
              {installing ? <LoaderCircle className="motion-safe:animate-spin" /> : <ArrowDownToLine />}
              {installing ? "Menunggu konfirmasi…" : "Pasang sekarang"}
            </Button>
          ) : (
            <>
              <div className="flex items-center gap-2 border-y border-border py-3 text-sm font-semibold text-foreground"><Smartphone className="size-4" />{ios ? "iPhone & iPad" : "Android & komputer"}</div>
              <ol className="space-y-4">
                {steps.map((step, index) => (
                  <li key={step.title} className="flex gap-3">
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-bold text-secondary-foreground">{index + 1}</span>
                    <div className="min-w-0">
                      <p className="flex items-center gap-2 text-sm font-semibold text-foreground"><step.icon className="size-4 shrink-0 text-muted-foreground" />{step.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{step.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="text-xs leading-relaxed text-muted-foreground">Opsi pemasangan mengikuti browser Anda. Jika belum tersedia, coba dari situs yang sudah dipublikasikan.</p>
              <Button onClick={() => setGuideOpen(false)} className="min-h-11 w-full font-semibold">Mengerti</Button>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

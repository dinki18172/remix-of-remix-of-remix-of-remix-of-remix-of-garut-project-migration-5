import { DownloadAppBanner } from "@/components/download-app-banner";

/** One dismissible install offer across all Nempo pages, including pages without bottom navigation. */
export function InstallAppBanner() {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] z-50 px-3 lg:bottom-4 [&_.install-app-banner]:pointer-events-auto">
      <DownloadAppBanner />
    </div>
  );
}

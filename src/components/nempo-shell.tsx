import { Suspense } from "react";
import { lazyWithRetry } from "@/lib/lazy-with-retry";
import { ClientOnly, useRouterState } from "@tanstack/react-router";
import { LogoLoader } from "@/components/logo-loader";
import { RaksaLoader } from "@/components/raksa-bumi/raksa-loader";
import { adalahHalamanRaksa } from "@/lib/raksa-bumi-seo";

const NempoApp = lazyWithRetry(() => import("@/nempo-app"));

function Loader({ pathname }: { pathname: string }) {
  if (adalahHalamanRaksa(pathname)) return <RaksaLoader />;
  return <LogoLoader />;
}

export function NempoShell() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const fallback = <Loader pathname={pathname} />;
  // Files that fail to load after an update are retried, then reloaded once, by lazyWithRetry.
  // Never preventDefault Vite's "vite:preloadError" here: that makes the import resolve empty and blanks the page.
  return (
    <div id="root">
      <ClientOnly fallback={fallback}>
        <Suspense fallback={fallback}>
          <NempoApp />
        </Suspense>
      </ClientOnly>
    </div>
  );
}

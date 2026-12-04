import { useEffect, useRef, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { LogoLoader } from "@/components/logo-loader";
import { RaksaLoader } from "@/components/raksa-bumi/raksa-loader";
import {
  jenisTransisiRute,
  RAKSA_TRANSITION_FADE_MS,
  RAKSA_TRANSITION_SHOW_MS,
  TRANSITION_FADE_MS,
  TRANSITION_SHOW_MS,
  type JenisTransisi,
} from "@/lib/route-transition";

/** Saat pindah menu, tampilkan layar pemuatan sesuai situs (Nempo atau Raksa Bumi). */
export function RouteTransition() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const prev = useRef(pathname);
  const [fase, setFase] = useState<"tutup" | "tampil" | "pudar">("tutup");
  const [jenis, setJenis] = useState<Exclude<JenisTransisi, "none">>("nempo");

  useEffect(() => {
    const from = prev.current;
    prev.current = pathname;
    const nextJenis = jenisTransisiRute(from, pathname);
    if (nextJenis === "none") return;
    setJenis(nextJenis);
    setFase("tampil");
    const showMs = nextJenis === "raksa" ? RAKSA_TRANSITION_SHOW_MS : TRANSITION_SHOW_MS;
    const fadeMs = nextJenis === "raksa" ? RAKSA_TRANSITION_FADE_MS : TRANSITION_FADE_MS;
    const t1 = window.setTimeout(() => setFase("pudar"), showMs);
    const t2 = window.setTimeout(() => setFase("tutup"), showMs + fadeMs);
    return () => { window.clearTimeout(t1); window.clearTimeout(t2); };
  }, [pathname]);

  if (fase === "tutup") return null;
  if (jenis === "raksa") return <RaksaLoader pudar={fase === "pudar"} />;
  return <LogoLoader pudar={fase === "pudar"} />;
}

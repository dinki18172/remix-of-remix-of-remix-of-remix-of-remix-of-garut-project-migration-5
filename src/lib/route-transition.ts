import { adalahHalamanRaksa } from "@/lib/raksa-bumi-seo";

// Kapan animasi transisi tampil saat pindah halaman. Aman untuk browser dan diuji.
export const TRANSITION_SHOW_MS = 1100;
export const TRANSITION_FADE_MS = 350;
export const RAKSA_TRANSITION_SHOW_MS = 420;
export const RAKSA_TRANSITION_FADE_MS = 240;

export type JenisTransisi = "none" | "nempo" | "raksa";

/** Halaman yang bukan bagian situs utama (CMS, Garut Beans, cadangan, API) tidak ikut. */
const DI_LUAR_SITUS = /^\/(admin|cms|garut-beans|ggs-hair-studio|backup|api)(\/|$)/;

function normalisasi(path: string): string {
  return (path.split(/[?#]/)[0] ?? "/").replace(/\/+$/, "") || "/";
}

/** Pilih jenis layar loading saat pindah halaman: Raksa Bumi tidak pernah memakai loading Nempo. */
export function jenisTransisiRute(from: string, to: string): JenisTransisi {
  const asal = normalisasi(from);
  const tujuan = normalisasi(to);
  if (asal === tujuan) return "none";
  if (tujuan === "/") return "none";
  if (DI_LUAR_SITUS.test(asal) || DI_LUAR_SITUS.test(tujuan)) return "none";
  if (tujuan === "/raksa-bumi") return "none";
  if (adalahHalamanRaksa(tujuan)) return "raksa";
  if (adalahHalamanRaksa(asal)) return "none";
  return "nempo";
}

/** Beranda punya layar pembuka sendiri, jadi transisi tidak ditumpuk di sana. */
export function shouldShowTransition(from: string, to: string): boolean {
  return jenisTransisiRute(from, to) === "nempo";
}

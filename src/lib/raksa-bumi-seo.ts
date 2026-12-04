// Identitas SEO dan pengenalan halaman mandiri Raksa Bumi Garut (aman untuk SSR dan browser).
import { SEO_BRAND, seoBrandTitle, seoBrandDescription } from "@/lib/seo-brand";
export const RAKSA_SITE_NAME = "Raksa Bumi Garut";
export const RAKSA_THEME_COLOR = "#134a33";
export const RAKSA_DEFAULT_KEYWORDS =
  "Raksa Bumi Garut, gerakan lingkungan Garut, donasi bibit Garut, tanam pohon Garut, jual sampah Garut, bank sampah Garut, produk daur ulang Garut, relawan lingkungan Garut, Pahlawan Bumi";

/** Cek apakah alamat termasuk bagian web Raksa Bumi Garut (termasuk Donasi Bibit). */
export function adalahHalamanRaksa(pathname: string): boolean {
  const bersih = (pathname.split(/[?#]/)[0] ?? "/").replace(/\/+$/, "") || "/";
  return (
    bersih === "/raksa-bumi" ||
    bersih.startsWith("/raksa-bumi/") ||
    bersih === "/donasi-bibit" ||
    bersih.startsWith("/donasi-bibit/")
  );
}

/** Bentuk judul halaman Raksa Bumi Garut tanpa menempelkan nama situs lain. */
export function judulRaksa(judul?: string): string {
  const isi = judul?.trim() ?? "";
  if (!isi) return `${RAKSA_SITE_NAME} — Gerakan Lingkungan & Aksi Hijau Garut`;
  if (isi.toLowerCase().includes(RAKSA_SITE_NAME.toLowerCase())) return isi;
  return `${isi} — ${RAKSA_SITE_NAME}`;
}

export type RaksaMetaInput = {
  title: string;
  description: string;
  keywords?: string;
  noIndex?: boolean;
};

/** Susun daftar meta head untuk seluruh halaman Raksa Bumi Garut. */
export function metaRaksa({ title, description, keywords, noIndex }: RaksaMetaInput) {
  const fullTitle = seoBrandTitle(judulRaksa(title));
  const fullDescription = seoBrandDescription(description);
  return [
    { title: fullTitle },
    { name: "description", content: fullDescription },
    { name: "keywords", content: `${SEO_BRAND}, ${keywords ?? RAKSA_DEFAULT_KEYWORDS}` },
    { name: "author", content: SEO_BRAND },
    { name: "theme-color", content: RAKSA_THEME_COLOR },
    { property: "og:site_name", content: SEO_BRAND },
    { property: "og:locale", content: "id_ID" },
    { property: "og:type", content: "website" },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: fullDescription },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: fullTitle },
    { name: "twitter:description", content: fullDescription },
    ...(noIndex ? [{ name: "robots", content: "noindex, nofollow" }] : []),
  ];
}
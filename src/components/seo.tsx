import { useEffect } from "react";
import { BRAND_COPY } from "@/data/brand-copy";
import { SEO_BRAND, seoBrandTitle, seoBrandDescription, seoBrandCopy } from "@/lib/seo-brand";

const SITE_NAME = "Nempo.id";
const DEFAULT_OG_SITE_NAME = "Nempo.id";
const DEFAULT_THEME_COLOR = "#0A4EBD";
const BASE_URL = "https://nempo.id";

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  path?: string;
  type?: "website" | "article";
  noIndex?: boolean;
  siteName?: string;
  author?: string;
  themeColor?: string;
}

export function SEO({
  title,
  description = BRAND_COPY.description,
  keywords,
  image,
  path = "/",
  type = "website",
  noIndex = false,
  siteName = SITE_NAME,
  author,
  themeColor,
}: SEOProps) {
  const isDefaultSite = siteName === SITE_NAME;
  const fullTitle = seoBrandTitle(title ?? `${siteName} — Event, Wedding & Jasa Kreatif Garut`);
  const fullDescription = seoBrandDescription(description);
  const resolvedOrigin = !isDefaultSite && typeof window !== "undefined" ? window.location.origin : BASE_URL;
  const canonical = `${resolvedOrigin}${path}`;
  const ogImage = image
    ? image.startsWith("http")
      ? image
      : `${resolvedOrigin}${image}`
    : undefined;
  const resolvedSiteName = DEFAULT_OG_SITE_NAME;
  const resolvedAuthor = author ? seoBrandCopy(author) : SEO_BRAND;
  const resolvedThemeColor = themeColor ?? (isDefaultSite ? DEFAULT_THEME_COLOR : undefined);

  useEffect(() => {
    document.title = fullTitle;
    const set = (attr: string, key: string, val: string) => {
      let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.content = val;
    };
    const remove = (attr: string, key: string) => {
      document.head.querySelector(`meta[${attr}="${key}"]`)?.remove();
    };
    set("name", "description", fullDescription);
    if (keywords) set("name", "keywords", `${SEO_BRAND}, ${seoBrandCopy(keywords)}`);
    set("name", "robots", noIndex ? "noindex, nofollow" : "index, follow");
    set("name", "author", resolvedAuthor);
    if (resolvedThemeColor) set("name", "theme-color", resolvedThemeColor);
    set("property", "og:site_name", resolvedSiteName);
    set("property", "og:title", fullTitle);
    set("property", "og:description", fullDescription);
    set("property", "og:url", canonical);
    set("property", "og:type", type);
    set("name", "twitter:card", "summary_large_image");
    set("name", "twitter:title", fullTitle);
    set("name", "twitter:description", fullDescription);
    if (ogImage) {
      set("property", "og:image", ogImage);
      set("name", "twitter:image", ogImage);
    } else {
      remove("property", "og:image");
      remove("name", "twitter:image");
    }
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = canonical;
  }, [fullTitle, fullDescription, keywords, noIndex, canonical, type, ogImage, resolvedAuthor, resolvedSiteName, resolvedThemeColor]);
  return null;
}

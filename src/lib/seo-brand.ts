/** Shared browser-safe naming for search and link previews. */
export const SEO_BRAND = "Nempo.id";

export function seoBrandCopy(value: string): string {
  return value.replace(/\bNempo(?:\s+(?:Garut|Organizer)(?:\s+Garut)?)?(?!\w|\.id\b|\s+\d)/gi, SEO_BRAND);
}

export function seoBrandTitle(value: string): string {
  const title = seoBrandCopy(value);
  return title.toLowerCase().includes(SEO_BRAND.toLowerCase()) ? title : `${title} — ${SEO_BRAND}`;
}

export function seoBrandDescription(value: string): string {
  const description = seoBrandCopy(value);
  return description.toLowerCase().includes(SEO_BRAND.toLowerCase()) ? description : `${SEO_BRAND} — ${description}`;
}

/** Extend standalone app head tags without changing generated app bundles. */
export function seoBrandHtml(html: string): string {
  return html.replace(/<head>([\s\S]*?)<\/head>/i, (_head, content: string) => {
    const branded = content
      .replace(/<title>([^<]*)<\/title>/gi, (_tag, title: string) => `<title>${seoBrandTitle(title)}</title>`)
      .replace(/<meta\b([^>]*?)content="([^"]*)"([^>]*?)>/gi, (tag: string, before: string, value: string, after: string) => {
        const attributes = `${before}${after}`;
        if (/\b(?:name|property)="(?:og:site_name|author)"/i.test(attributes)) return `<meta${before}content="${SEO_BRAND}"${after}>`;
        if (/\b(?:name|property)="(?:og:title|twitter:title)"/i.test(attributes)) return `<meta${before}content="${seoBrandTitle(value)}"${after}>`;
        if (/\b(?:name|property)="(?:description|og:description|twitter:description)"/i.test(attributes)) return `<meta${before}content="${seoBrandDescription(value)}"${after}>`;
        return tag;
      });
    const siteName = /property="og:site_name"/i.test(branded) ? "" : `<meta property="og:site_name" content="${SEO_BRAND}">`;
    return `<head>${branded}${siteName}</head>`;
  });
}
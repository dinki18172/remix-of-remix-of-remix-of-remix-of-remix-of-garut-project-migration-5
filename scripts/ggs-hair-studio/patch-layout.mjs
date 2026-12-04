// Evens out the GGS visitor app's side spacing on phone, iPad and desktop before it is built.
// One shared side gutter for header, sections, inner pages and footer; wide screens centre the content.
// Usage: node patch-layout.mjs <ggs-visit app dir>
import fs from "node:fs";
import path from "node:path";
const css = path.join(process.argv[2], "src/homepage.css");
const marker = "/* GGS layout polish (patch-layout.mjs) */";
const extra = `
${marker}
.clearer-page { --ggs-gutter: 20px; }
@media (min-width: 700px) { .clearer-page { --ggs-gutter: 40px; } }
@media (min-width: 1100px) { .clearer-page { --ggs-gutter: max(64px, min(6vw, 96px), calc((100vw - 1320px) / 2)); } }
.clearer-page > .clearer-header,
.clearer-page > .clearer-footer,
.clearer-page > section:not(.ggs-carousel):not(.ggs-quick-menu),
.clearer-page .inner-page-hero,
.clearer-page .inner-page-content { padding-left: var(--ggs-gutter) !important; padding-right: var(--ggs-gutter) !important; }
.clearer-page .inner-page-hero,
.clearer-page .inner-page-content { max-width: none !important; }
.clearer-page .inner-page-stamp { right: var(--ggs-gutter) !important; }
.clearer-home-menu.ggs-quick-menu { max-width: 1080px !important; margin-left: auto !important; margin-right: auto !important; padding-left: var(--ggs-gutter) !important; padding-right: var(--ggs-gutter) !important; }
@media (min-width: 700px) {
  .ggs-quick-menu-icon { --quick-menu-icon-size: 66px; }
  .ggs-quick-menu-item { font-size: 14px; }
}
.clearer-footer { gap: 16px 24px; }
.clearer-footer .ggs-footer-logo { margin: 0; }
@media (min-width: 700px) {
  .clearer-page > .clearer-footer { display: grid !important; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; }
}
`;
const c = fs.readFileSync(css, "utf8");
if (!c.includes(marker)) fs.writeFileSync(css, c + extra);
console.log("GGS layout evened out");

// Second pass: one shared top/bottom spacing for every home section, and a full-width quick menu band.
const marker2 = "/* GGS vertical rhythm (patch-layout.mjs) */";
const extra2 = `
${marker2}
.clearer-page { --ggs-section-y: 56px; }
@media (min-width: 700px) { .clearer-page { --ggs-section-y: 72px; } }
@media (min-width: 1100px) { .clearer-page { --ggs-section-y: 96px; } }
.clearer-page > section:not(.ggs-carousel):not(.ggs-quick-menu) { padding-top: var(--ggs-section-y) !important; padding-bottom: var(--ggs-section-y) !important; }
.clearer-home-menu.ggs-quick-menu { max-width: none !important; padding-top: 12px !important; padding-bottom: 16px !important; }
.clearer-home-menu.ggs-quick-menu > * { max-width: 1080px; margin-left: auto; margin-right: auto; }
`;
const c2 = fs.readFileSync(css, "utf8");
if (!c2.includes(marker2)) fs.writeFileSync(css, c2 + extra2);

// Owner request: pink only behind the quick menu grid; the rest of the page is neutral cream.
const marker4 = "/* GGS pink menu band only (patch-layout.mjs) */";
const extra4 = `
${marker4}
.clearer-page:has(.ggs-carousel) {
  --clearer-menu-band: #f8e8ef;
  --clearer-paper: #f8f5ee;
  --clearer-paper-deep: #f3efe7;
  --clearer-line: #e6dfd5;
}
.clearer-page:has(.ggs-carousel) .clearer-home-menu.ggs-quick-menu { background: var(--clearer-menu-band); }
.clearer-page:has(.ggs-carousel) .ggs-team-showcase-home { background: var(--clearer-paper); }
.clearer-page:has(.ggs-carousel) .ggs-team-showcase-home::before { background: none; }
.clearer-page:has(.ggs-carousel) .ggs-team-showcase-home .ggs-crew-wanita { background: var(--clearer-paper); }
`;
const c4 = fs.readFileSync(css, "utf8");
if (!c4.includes(marker4)) fs.writeFileSync(css, c4 + extra4);

// Owner request: no cart icon in the GGS header.
const marker3 = "/* GGS no cart icon (patch-layout.mjs) */";
const c3 = fs.readFileSync(css, "utf8");
if (!c3.includes(marker3)) fs.writeFileSync(css, c3 + `\n${marker3}\n[data-testid="button-header-cart"], #header-cart-panel { display: none !important; }\n`);

// Shared responsive constraints win over upstream section-specific spacing.
const responsiveMarker = "/* GGS responsive spacing (patch-layout.mjs) */";
const responsive = `
${responsiveMarker}
.clearer-page {
  --ggs-gutter: max(16px, min(3vw, 36px), calc((100vw - 1120px) / 2));
  --ggs-section-y: clamp(26px, 2.6vw, 44px);
  --ggs-content-gap: clamp(16px, 2vw, 28px);
  scroll-padding-top: 88px;
}
.clearer-page > *, .clearer-page .inner-page-content > * { min-width: 0; }
.clearer-page > section { scroll-margin-top: 88px; }
.clearer-page .clearer-header { gap: 16px; }
.clearer-page .ggs-carousel { padding-top: 24px; padding-bottom: 20px; }
.clearer-page .ggs-carousel-stage { width: calc(100% - 2 * var(--ggs-gutter)); max-width: 1120px; height: 440px; }
.clearer-page .ggs-carousel-slide-active { width: 78%; height: 92%; }
.clearer-page .ggs-carousel-copy { padding: 40px; }
.clearer-page .ggs-carousel-arrow-previous { left: 11%; }
.clearer-page .ggs-carousel-arrow-next { right: 11%; }
.clearer-page .ggs-quick-menu > * { max-width: 1120px; }
.clearer-page .ggs-quick-menu-item { min-height: 92px; gap: 6px; padding: 8px 4px; }
.clearer-page .ggs-quick-menu-grid { gap: 10px; }
.clearer-page .ggs-nailart { gap: var(--ggs-content-gap); }
.clearer-page .inner-page-hero { min-height: 0; padding-top: var(--ggs-section-y); padding-bottom: var(--ggs-section-y); gap: var(--ggs-content-gap); }
.clearer-page .inner-page-intro { margin: 0; }
.clearer-page .inner-page-content { padding-top: var(--ggs-section-y); padding-bottom: var(--ggs-section-y); }
.clearer-page .ggs-team-heading, .clearer-page .home-products-heading { gap: var(--ggs-content-gap); margin-bottom: 18px; }
.clearer-page .ggs-crew-strip { margin-inline: 0; padding: 16px 12px 12px; max-width: 100%; scroll-padding-inline: 12px; }
.clearer-page .ggs-crew-row__label { margin-bottom: 0; }
.clearer-page .ggs-crew-chip { flex-basis: calc((100% - 28px) / 3); }
.clearer-page .ggs-crew-chip strong, .clearer-page .ggs-crew-chip small { overflow-wrap: anywhere; line-height: 1.25; letter-spacing: 0; }
.clearer-page .ggs-crew-rows { gap: 16px; }
.clearer-page .home-service-promo, .clearer-page .home-last-cta { gap: var(--ggs-content-gap); }
.clearer-page .home-service-promo-details { flex-wrap: wrap; gap: 16px; }
.clearer-page .clearer-footer { padding-top: 20px; padding-bottom: 20px; gap: 16px; }
.clearer-page .clearer-footer > * { min-width: 0; }
.clearer-page .clearer-footer p, .clearer-page .clearer-footer a { overflow-wrap: anywhere; }
.clearer-page .inner-page-hero h1 { font-size: 64px; line-height: 1.04; letter-spacing: 0; }
.clearer-page .ggs-team-heading h2, .clearer-page .home-products-heading h2 { font-size: 48px; line-height: 1.08; letter-spacing: 0; }
@media (max-width: 900px) {
  .clearer-page { padding-bottom: calc(80px + env(safe-area-inset-bottom)); }
  .clearer-page .clearer-mobile-tabbar { padding-bottom: calc(8px + env(safe-area-inset-bottom)); }
  .clearer-page .clearer-footer { grid-template-columns: 1fr; justify-items: start; }
  .clearer-page .ggs-carousel-stage { height: 400px; }
  .clearer-page .ggs-carousel-slide-active { width: 84%; }
  .clearer-page .ggs-carousel-arrow-previous { left: 4.5%; }
  .clearer-page .ggs-carousel-arrow-next { right: 4.5%; }
}
@media (max-width: 699px) {
  .clearer-page .ggs-carousel-stage { height: 330px; }
  .clearer-page .ggs-carousel-slide-active { width: 88%; }
  .clearer-page .ggs-carousel-arrow-previous { left: 4px; }
  .clearer-page .ggs-carousel-arrow-next { right: 4px; }
  .clearer-page .ggs-carousel-copy { width: 94%; padding: 24px; }
  .clearer-page .ggs-carousel-copy h1 { font-size: 34px; line-height: 1.04; letter-spacing: 0; }
  .clearer-page .ggs-carousel-eyebrow { white-space: normal; line-height: 1.5; letter-spacing: 0; }
  .clearer-page .ggs-quick-menu-item { min-height: 88px; font-size: 10px; }
  .clearer-page .ggs-quick-menu-grid { gap: 8px; }
  .clearer-page .inner-page-hero { grid-template-columns: 1fr; }
  .clearer-page .inner-page-stamp { display: none; }
  .clearer-page .inner-page-hero h1 { font-size: 42px; }
  .clearer-page .ggs-team-heading h2, .clearer-page .home-products-heading h2 { font-size: 36px; }
  .clearer-page .ggs-crew-strip { gap: 10px; padding-inline: 8px; scroll-padding-inline: 8px; }
  .clearer-page .ggs-crew-chip { flex-basis: calc((100% - 20px) / 3); }
  .clearer-page .ggs-crew-chip strong { margin-inline: 6px; font-size: 17px; }
  .clearer-page .ggs-crew-chip small { margin-inline: 6px; font-size: 10px; }
  .clearer-page .home-last-cta { align-items: start; flex-direction: column; }
}
`;
const current = fs.readFileSync(css, "utf8");
if (!current.includes(responsiveMarker)) fs.writeFileSync(css, current + responsive);

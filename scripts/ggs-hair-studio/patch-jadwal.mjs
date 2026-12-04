// Owner request: the home menu's "Produk" shortcut became "Jadwal", opening a page that shows which
// employee is on duty, who is off, and which hours are still free (jadwal.json, jadwal.ts).
// Tapping a free hour books through the shared order form, so this runs after patch-order-form.mjs.
// Usage: node patch-jadwal.mjs <ggs-visit app dir>
import fs from "node:fs";
import path from "node:path";
const app = process.argv[2];
const here = new URL(".", import.meta.url);
// Same base names in the app as here, so the relative imports inside these files keep working.
for (const [name, target] of [["jadwal.ts", "src/jadwal.ts"], ["jadwal.json", "src/jadwal.json"], ["ggs-schedule-page.tsx", "src/ggs-schedule-page.tsx"]]) {
  fs.copyFileSync(new URL(`./${name}`, here), path.join(app, target));
}
const file = path.join(app, "src/App.tsx");
let s = fs.readFileSync(file, "utf8");
if (!s.includes("openGgsOrder")) throw new Error("patch-jadwal: run patch-order-form.mjs first");
if (!s.includes("jakartaToday")) throw new Error("patch-jadwal: run patch-diskon.mjs first");
const swap = (from, to) => {
  if (!s.includes(from)) throw new Error(`patch-jadwal: not found: ${from.slice(0, 70)}`);
  s = s.replace(from, to);
};
swap("import { GgsOrderSheet, openGgsOrder } from './ggs-order-sheet';\n",
  "import { GgsOrderSheet, openGgsOrder } from './ggs-order-sheet';\nimport { GgsScheduleHome, GgsSchedulePage } from './ggs-schedule-page';\n");
swap(`        <Route path="/diskon">`,
  `        <Route path="/jadwal">\n          <GgsSchedulePage />\n        </Route>\n        <Route path="/diskon">`);
// Home page: the same schedule, one tap from the front door (patch-diskon.mjs put the discounts there).
swap("      <HomeDiscounts />\n", "      <HomeDiscounts />\n      <GgsScheduleHome />\n");
fs.writeFileSync(file, s);

const css = path.join(app, "src/homepage.css");
const marker = "/* GGS staff schedule page (patch-jadwal.mjs) */";
const c = fs.readFileSync(css, "utf8");
if (!c.includes(marker)) fs.writeFileSync(css, c + `
${marker}
.ggs-schedule { --sch-ink: #2d2520; --sch-paper: #fffaf3; --sch-line: #e2d5c3; --sch-accent: var(--clearer-accent, #b0466a); min-height: 70vh; padding: 38px var(--ggs-gutter, 20px) calc(112px + env(safe-area-inset-bottom, 0px)); background: #f6f1ea; color: var(--sch-ink); }
.ggs-schedule__head { max-width: 1080px; margin: 0 auto 14px; }
.ggs-schedule__head h1 { margin: 6px 0 10px; font: 500 clamp(32px, 5vw, 50px)/1.02 'Cormorant Garamond', serif; letter-spacing: -.02em; }
.ggs-schedule__head h1 em { color: var(--sch-accent); }
.ggs-schedule__head > p { max-width: 640px; color: #6d6156; font-size: 14px; line-height: 1.6; }
.ggs-schedule__summary { display: inline-flex; align-items: center; gap: 7px; margin: 14px 0 0 !important; border: 1px solid var(--sch-line); border-radius: 999px; background: var(--sch-paper); padding: 7px 14px; color: #4c423a !important; font-size: 13px; font-weight: 700; }
.ggs-schedule__legend { display: flex; flex-wrap: wrap; gap: 8px 18px; margin: 12px 0 0; padding: 0; list-style: none; color: #6d6156; font-size: 12.5px; }
.ggs-schedule__legend li { display: inline-flex; align-items: center; gap: 7px; }
.ggs-schedule__tag { border-radius: 999px; padding: 3px 10px; color: #fff; font-size: 11px; font-weight: 800; letter-spacing: .04em; }
.ggs-schedule__tag--masuk { background: #2f7a4d; }
.ggs-schedule__tag--penuh { background: #a8792b; }
.ggs-schedule__tag--libur { background: #8a7b6c; }
.ggs-schedule__days { display: flex; gap: 8px; max-width: 1080px; margin: 0 auto 16px; overflow-x: auto; padding-bottom: 6px; scrollbar-width: none; }
.ggs-schedule__days::-webkit-scrollbar { display: none; }
.ggs-schedule__day { flex: 0 0 auto; display: grid; gap: 2px; min-width: 76px; padding: 10px 12px; border: 1px solid var(--sch-line); border-radius: 14px; background: var(--sch-paper); color: inherit; cursor: pointer; text-align: center; transition: background 180ms ease, color 180ms ease, transform 180ms ease; }
.ggs-schedule__day small { font-size: 11px; font-weight: 700; letter-spacing: .04em; }
.ggs-schedule__day strong { font: 500 24px/1 'Cormorant Garamond', serif; }
.ggs-schedule__day:hover { transform: translateY(-2px); }
.ggs-schedule__day--on { background: var(--sch-ink); border-color: var(--sch-ink); color: #f8efe2; }
.ggs-schedule__day--on small, .ggs-schedule__day--on strong { color: #f8efe2; }
.ggs-schedule__group { max-width: 1080px; margin: 0 auto 18px; }
.ggs-schedule__group h2 { margin: 0 0 12px; font: 500 26px/1 'Cormorant Garamond', serif; }
.ggs-schedule__staff { display: grid; grid-template-columns: 66px minmax(150px, 220px) minmax(0, 1fr); gap: 14px; align-items: center; margin-bottom: 10px; border: 1px solid var(--sch-line); border-radius: 18px; background: var(--sch-paper); padding: 14px; }
.ggs-schedule__staff--libur { background: #efe9e1; }
.ggs-schedule__photo { width: 66px; height: 66px; object-fit: cover; border-radius: 14px; }
.ggs-schedule__who { display: grid; gap: 3px; min-width: 0; }
.ggs-schedule__who strong { font-size: 17px; }
.ggs-schedule__who > span { color: #6d6156; font-size: 12.5px; }
.ggs-schedule__who .ggs-schedule__status { justify-self: start; margin-top: 4px; border-radius: 999px; padding: 3px 10px; color: #fff; font-size: 11px; font-weight: 800; }
.ggs-schedule__who .ggs-schedule__status--masuk { background: #2f7a4d; color: #fff; }
.ggs-schedule__who .ggs-schedule__status--libur { background: #8a7b6c; color: #fff; }
.ggs-schedule__hours { display: flex; flex-wrap: wrap; gap: 8px; }
.ggs-schedule__slot { display: inline-flex; align-items: center; gap: 5px; min-height: 40px; padding: 0 13px; border: 1px solid var(--sch-line); border-radius: 12px; background: #fff; color: var(--sch-ink); font: 700 14px/1 inherit; cursor: pointer; transition: background 160ms ease, color 160ms ease, transform 160ms ease; }
.ggs-schedule__slot:hover, .ggs-schedule__slot:focus-visible { background: var(--sch-accent); color: #fff; transform: translateY(-1px); }
.ggs-schedule__off { margin: 0; color: #6d6156; font-size: 13px; font-style: italic; }
.ggs-schedule__note { display: flex; align-items: flex-start; gap: 7px; max-width: 1080px; margin: 18px auto 0; color: #6d6156; font-size: 12.5px; line-height: 1.6; }
@media (max-width: 719px) {
  .ggs-schedule__staff { grid-template-columns: 54px minmax(0, 1fr); }
  .ggs-schedule__photo { width: 54px; height: 54px; }
  .ggs-schedule__hours { grid-column: 1 / -1; }
}
`);
const homeCss = path.join(app, "src/homepage.css");
const homeMarker = "/* GGS staff schedule on the home page (patch-jadwal.mjs) */";
const hc = fs.readFileSync(homeCss, "utf8");
if (!hc.includes(homeMarker)) fs.writeFileSync(homeCss, hc + `
${homeMarker}
.ggs-schedule-home { --shs-ink: #2d2520; --shs-paper: #fffaf3; --shs-line: #e2d5c3; --shs-accent: var(--clearer-accent, #b0466a); background: #f6f1ea; padding: 56px var(--ggs-gutter, 20px); }
.ggs-schedule-home__head { display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; max-width: 1260px; margin: 0 auto 16px; }
.ggs-schedule-home__head-text { min-width: 0; }
.ggs-schedule-home__head h2 { margin: 6px 0 10px; color: var(--shs-ink); font: 500 clamp(32px, 5vw, 50px)/1.02 'Cormorant Garamond', serif; letter-spacing: -.02em; }
.ggs-schedule-home__head h2 em { color: var(--shs-accent); }
.ggs-schedule-home__head-text > p:last-child { max-width: 560px; margin: 0; color: #6d6156; font-size: 14px; line-height: 1.55; }
.ggs-schedule-home__head .clearer-primary-button { flex: 0 0 auto; }
.ggs-schedule-home__row { display: flex; align-items: start; gap: 14px; max-width: 1260px; margin: 0 auto; overflow-x: auto; padding: 4px 4px 12px; overscroll-behavior-x: contain; -webkit-overflow-scrolling: touch; scrollbar-width: none; }
.ggs-schedule-home__row::-webkit-scrollbar { display: none; }
.ggs-schedule-home__card { flex: 0 0 min(72vw, 232px); display: grid; gap: 5px; border: 1px solid var(--shs-line); border-radius: 18px; background: var(--shs-paper); padding: 16px; }
.ggs-schedule-home__card--libur { background: #efe9e1; }
.ggs-schedule-home__photo { width: 62px; height: 62px; object-fit: cover; border-radius: 14px; }
.ggs-schedule-home__card strong { font-size: 17px; color: var(--shs-ink); }
.ggs-schedule-home__role { color: #6d6156; font-size: 12px; }
.ggs-schedule-home__status { justify-self: start; border-radius: 999px; padding: 3px 10px; color: #fff; font-size: 11px; font-weight: 800; }
.ggs-schedule-home__status--masuk { background: #2f7a4d; }
.ggs-schedule-home__status--libur { background: #8a7b6c; }
.ggs-schedule-home__slots { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 4px; }
.ggs-schedule-home__slots button { min-height: 36px; padding: 0 11px; border: 1px solid var(--shs-line); border-radius: 10px; background: #fff; color: var(--shs-ink); font: 700 13px/1 inherit; cursor: pointer; transition: background 160ms ease, color 160ms ease; }
.ggs-schedule-home__slots button:hover, .ggs-schedule-home__slots button:focus-visible { background: var(--shs-accent); color: #fff; }
.ggs-schedule-home__slots small { color: #6d6156; font-size: 11.5px; }
.ggs-schedule-home__off { margin-top: 4px; color: #6d6156; font-size: 12.5px; font-style: italic; }
@media (max-width: 899px) { .ggs-schedule-home__head { flex-direction: column; align-items: flex-start; } }
`);
console.log("GGS staff schedule page added");

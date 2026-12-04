// Owner request: the "si teteh naik motor" nail art video (file in public/videos/, ships with every deploy)
// plays on the GGS home page and on the Home Service page, with a GGS Beauty WhatsApp button.
// Runs after patch-tab-home-service.mjs.
// Usage: node patch-nail-art-video.mjs <ggs-visit app dir>
import fs from "node:fs";
import path from "node:path";
const app = process.argv[2];
const file = path.join(app, "src/App.tsx");
let s = fs.readFileSync(file, "utf8");
const swap = (from, to) => {
  if (!s.includes(from)) throw new Error(`patch-nail-art-video: not found: ${from.slice(0, 70)}`);
  s = s.replace(from, to);
};
const VIDEO = "/videos/nail-art-teteh-motor.mp4";
const POSTER = "/videos/nail-art-teteh-motor-poster.webp";

swap("import { GgsBookingForm } from './ggs-booking-page';\n",
  "import { GgsBookingForm } from './ggs-booking-page';\nimport { ggsWhatsAppUrl as nailArtWaUrl } from './ggs-whatsapp';\n");

const component = `
const NAIL_ART_WA_TEXT = 'Halo GGS, saya ingin pesan *GGS Home Service*. Layanan dan alamat saya: ';

function GgsNailArtVideo({ page = false }: { page?: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [needsTap, setNeedsTap] = useState(false);
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setNeedsTap(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) video.play().then(() => setNeedsTap(false)).catch(() => setNeedsTap(true));
      else video.pause();
    }, { threshold: 0.25 });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);
  const play = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.play().then(() => setNeedsTap(false)).catch(() => undefined);
  };
  return (
    <section className={page ? 'ggs-nailart ggs-nailart--page' : 'ggs-nailart'} aria-labelledby={page ? 'nailart-title-page' : 'nailart-title'} data-testid={page ? 'section-nail-art-video-page' : 'section-nail-art-video'}>
      <div className="ggs-nailart__frame">
        <video ref={videoRef} src="${VIDEO}" poster="${POSTER}" muted loop playsInline preload="metadata" aria-label="Animasi tim GGS Home Service naik motor menuju rumah pelanggan" data-testid="video-nail-art" />
        {needsTap && (
          <button type="button" className="ggs-nailart__play" onClick={play} data-testid="button-nail-art-play">
            <span aria-hidden="true">▶</span><span className="ggs-nailart__play-label">Putar animasi</span>
          </button>
        )}
      </div>
      <div className="ggs-nailart__copy">
        <p className="clearer-kicker">PERAWATAN DI RUMAH</p>
        <h2 id={page ? 'nailart-title-page' : 'nailart-title'}>GGS<br /><em>Home Service.</em></h2>
        <p>Perawatan rambut, kecantikan, dan nail art langsung di rumah. Pilih layananmu, tim GGS siap datang.</p>
        <a href={nailArtWaUrl(NAIL_ART_WA_TEXT)} target="_blank" rel="noreferrer" className="clearer-primary-button" data-testid="link-nail-art-whatsapp">
          Panggil Sekarang <ArrowRight size={17} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

function HomeServicePage(`;
swap("\nfunction HomeServicePage(", component);

// Home: right after the quick menu and vouchers, before the discounts.
swap("      <HomeDiscounts />\n", "      <GgsNailArtVideo />\n\n      <HomeDiscounts />\n");
// Home Service page: above the how-to panel.
swap("      <div className=\"home-service-detail-panel\" data-testid=\"home-service-detail-panel\">",
  "      <GgsNailArtVideo page />\n      <div className=\"home-service-detail-panel\" data-testid=\"home-service-detail-panel\">");
fs.writeFileSync(file, s);

const css = path.join(app, "src/homepage.css");
const marker = "/* GGS nail art video (patch-nail-art-video.mjs) */";
const c = fs.readFileSync(css, "utf8");
if (!c.includes(marker)) fs.writeFileSync(css, c + `
${marker}
.ggs-nailart { display: grid; grid-template-columns: minmax(0, 210px) minmax(0, 440px); justify-content: center; align-items: center; gap: 40px; border-top: 1px solid var(--clearer-line); background: var(--clearer-paper-deep); }
.ggs-nailart--page { margin: 0 0 40px; border: 0; background: none; justify-content: start; }
.ggs-nailart__frame { position: relative; width: 100%; max-width: 210px; aspect-ratio: 9 / 16; overflow: hidden; border-radius: 8px; background: var(--clearer-ink); }
.ggs-nailart__frame video { display: block; width: 100%; height: 100%; object-fit: contain; object-position: center; }
.ggs-nailart__play { position: absolute; left: 50%; bottom: 12px; display: inline-flex; align-items: center; gap: 6px; transform: translateX(-50%); border: 0; border-radius: 8px; background: var(--clearer-ink); padding: 10px 12px; color: var(--clearer-paper); font-size: 12px; font-weight: 700; white-space: nowrap; cursor: pointer; }
.ggs-nailart__copy .clearer-kicker { margin: 0 0 14px; color: var(--clearer-accent); }
.ggs-nailart__copy { min-width: 0; }
.ggs-nailart__copy h2 { margin: 0; font: 500 48px/1.06 'Cormorant Garamond', serif; letter-spacing: 0; }
.ggs-nailart__copy h2 em { color: var(--clearer-accent); font-weight: 400; }
.ggs-nailart__copy > p:not(.clearer-kicker) { margin: 18px 0 24px; color: var(--clearer-muted); font-size: 15px; line-height: 1.6; max-width: 420px; }
@media (max-width: 699px) {
  .ggs-nailart { grid-template-columns: 1fr; justify-items: center; text-align: center; gap: 24px; }
  .ggs-nailart__frame { max-width: 160px; }
  .ggs-nailart__copy h2 { font-size: 40px; }
  .ggs-nailart__copy > p:not(.clearer-kicker) { margin-left: auto; margin-right: auto; }
}
`);
console.log("GGS nail art video on home and Home Service");

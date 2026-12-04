const stageCss = `
@keyframes eo-sweep-a { 0%,100% { transform: rotate(-22deg); opacity: 0.72; } 50% { transform: rotate(18deg); opacity: 0.95; } }
@keyframes eo-sweep-b { 0%,100% { transform: rotate(20deg); opacity: 0.68; } 50% { transform: rotate(-22deg); opacity: 0.92; } }
@keyframes eo-sweep-c { 0%,100% { transform: rotate(-12deg); opacity: 0.55; } 50% { transform: rotate(14deg); opacity: 0.85; } }
@keyframes eo-uplight { 0%,100% { opacity: 0.45; transform: scaleY(0.92); } 50% { opacity: 0.85; transform: scaleY(1.06); } }
@keyframes eo-eq { 0%,100% { transform: scaleY(0.32); } 50% { transform: scaleY(1); } }
@keyframes eo-spark { 0% { opacity: 0; transform: translateY(14px) scale(0.6); } 40% { opacity: 0.95; } 100% { opacity: 0; transform: translateY(-28px) scale(1.1); } }
@keyframes eo-crowd { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-2.2px); } }
@keyframes eo-lamp-pulse { 0%,100% { opacity: 0.75; } 50% { opacity: 1; } }
@keyframes eo-dj-bob { 0%,100% { transform: translateY(0) rotate(-2deg); } 50% { transform: translateY(-3.5px) rotate(2.5deg); } }
@keyframes eo-dj-hype { 0%,100% { transform: rotate(-10deg) translateY(0); } 50% { transform: rotate(12deg) translateY(-4px); } }
@keyframes eo-dj-scratch { 0%,100% { transform: translateX(0) rotate(0deg); } 50% { transform: translateX(4px) rotate(6deg); } }
@keyframes eo-vinyl-glint { 0%,100% { transform: translateX(-8px); opacity: 0.55; } 50% { transform: translateX(8px); opacity: 1; } }
@keyframes eo-note { 0% { opacity: 0; transform: translate(0, 8px) scale(0.75); } 35% { opacity: 0.95; } 100% { opacity: 0; transform: translate(8px, -28px) scale(1.1); } }
.eo-beam-1 { transform-origin: 18% 0%; animation: eo-sweep-a 7.2s ease-in-out infinite; }
.eo-beam-2 { transform-origin: 38% 0%; animation: eo-sweep-c 6.4s ease-in-out -1.5s infinite; }
.eo-beam-3 { transform-origin: 62% 0%; animation: eo-sweep-b 6.8s ease-in-out -2.2s infinite; }
.eo-beam-4 { transform-origin: 82% 0%; animation: eo-sweep-b 7.8s ease-in-out -0.8s infinite; }
.eo-uplight-l { transform-box: fill-box; transform-origin: bottom center; animation: eo-uplight 3.6s ease-in-out infinite; }
.eo-uplight-r { transform-box: fill-box; transform-origin: bottom center; animation: eo-uplight 4.2s ease-in-out -1.4s infinite; }
.eo-eq-bar { transform-box: fill-box; transform-origin: bottom center; animation: eo-eq var(--eq-dur, 1.3s) ease-in-out var(--eq-del, 0s) infinite; }
.eo-spark { transform-box: fill-box; transform-origin: center; animation: eo-spark var(--sp-dur, 4s) ease-in-out var(--sp-del, 0s) infinite; }
.eo-crowd-a { animation: eo-crowd 1.9s ease-in-out infinite; }
.eo-crowd-b { animation: eo-crowd 2.3s ease-in-out -0.9s infinite; }
.eo-lamp { animation: eo-lamp-pulse 2.2s ease-in-out infinite; }
.eo-dj-head { transform-box: fill-box; transform-origin: 50% 85%; animation: eo-dj-bob 0.62s ease-in-out infinite; }
.eo-dj-hype { transform-box: fill-box; transform-origin: left bottom; animation: eo-dj-hype 0.62s ease-in-out infinite; }
.eo-dj-scratch { transform-box: fill-box; transform-origin: right top; animation: eo-dj-scratch 0.48s ease-in-out infinite; }
.eo-vinyl-glint { animation: eo-vinyl-glint 0.9s ease-in-out infinite; }
.eo-vinyl-glint-b { animation: eo-vinyl-glint 0.9s ease-in-out -0.45s infinite; }
.eo-note-1 { transform-box: fill-box; transform-origin: center; animation: eo-note 2.4s ease-out infinite; }
.eo-note-2 { transform-box: fill-box; transform-origin: center; animation: eo-note 2.8s ease-out -1.1s infinite; }
@media (prefers-reduced-motion: reduce) {
  .eo-beam-1, .eo-beam-2, .eo-beam-3, .eo-beam-4, .eo-uplight-l, .eo-uplight-r,
  .eo-eq-bar, .eo-spark, .eo-crowd-a, .eo-crowd-b, .eo-lamp,
  .eo-dj-head, .eo-dj-hype, .eo-dj-scratch, .eo-vinyl-glint, .eo-vinyl-glint-b, .eo-note-1, .eo-note-2 {
    animation: none !important;
  }
}
`;

const EQ_BARS = [
  { h: 28, dur: "1.1s", del: "0s" },
  { h: 42, dur: "1.4s", del: "-0.3s" },
  { h: 52, dur: "1.0s", del: "-0.6s" },
  { h: 38, dur: "1.5s", del: "-0.2s" },
  { h: 58, dur: "1.2s", del: "-0.8s" },
  { h: 64, dur: "0.95s", del: "-0.4s" },
  { h: 54, dur: "1.3s", del: "-0.1s" },
  { h: 60, dur: "1.15s", del: "-0.7s" },
  { h: 44, dur: "1.45s", del: "-0.5s" },
  { h: 50, dur: "1.05s", del: "-0.25s" },
  { h: 34, dur: "1.35s", del: "-0.65s" },
  { h: 24, dur: "1.2s", del: "-0.15s" },
];

const SPARKLES = [
  { cx: 165, cy: 118, r: 2.2, dur: "3.8s", del: "0s", fill: "#FDE047" },
  { cx: 255, cy: 84, r: 1.8, dur: "4.6s", del: "-1.2s", fill: "#7DD3FC" },
  { cx: 345, cy: 108, r: 2.5, dur: "3.5s", del: "-2.1s", fill: "#FEF08A" },
  { cx: 430, cy: 76, r: 2, dur: "4.2s", del: "-0.7s", fill: "#F9A8D4" },
  { cx: 525, cy: 90, r: 2.4, dur: "3.9s", del: "-1.8s", fill: "#FDE047" },
  { cx: 615, cy: 112, r: 1.9, dur: "4.4s", del: "-2.7s", fill: "#7DD3FC" },
  { cx: 705, cy: 82, r: 2.3, dur: "3.7s", del: "-0.4s", fill: "#FEF08A" },
  { cx: 795, cy: 116, r: 2, dur: "4.1s", del: "-1.6s", fill: "#F9A8D4" },
];

/** Latar belakang sorot lampu panggung bergerak di seluruh banner */
export function EoStageLightsBg() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <style>{stageCss}</style>
      <svg viewBox="0 0 960 440" preserveAspectRatio="xMidYMin slice" className="h-full w-full">
        <defs>
          <linearGradient id="eo-beam-gold" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.62" />
            <stop offset="45%" stopColor="#F59E0B" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="eo-beam-cyan" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#BAE6FD" stopOpacity="0.58" />
            <stop offset="50%" stopColor="#0194F3" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#0194F3" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="eo-beam-rose" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#FBCFE8" stopOpacity="0.5" />
            <stop offset="50%" stopColor="#EC4899" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#EC4899" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="eo-arena-glow" cx="50%" cy="68%" r="52%">
            <stop offset="0%" stopColor="#0194F3" stopOpacity="0.34" />
            <stop offset="55%" stopColor="#F59E0B" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#071124" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="960" height="440" fill="url(#eo-arena-glow)" />

        {/* Rangka truss atas tipis */}
        <rect x="0" y="0" width="960" height="10" fill="#0B182E" opacity="0.85" />
        <line x1="0" y1="10" x2="960" y2="10" stroke="#38BDF8" strokeOpacity="0.28" strokeWidth="1.2" />

        {/* Sorot lampu bergerak (moving head beams) */}
        <g className="eo-beam-1">
          <polygon points="172,6 68,440 278,440" fill="url(#eo-beam-gold)" />
        </g>
        <g className="eo-beam-2">
          <polygon points="365,6 275,440 455,440" fill="url(#eo-beam-cyan)" />
        </g>
        <g className="eo-beam-3">
          <polygon points="595,6 505,440 685,440" fill="url(#eo-beam-rose)" />
        </g>
        <g className="eo-beam-4">
          <polygon points="788,6 682,440 892,440" fill="url(#eo-beam-gold)" />
        </g>

        {/* Titik lampu sorot di rigging atas */}
        {[172, 365, 595, 788].map((x, idx) => (
          <g key={x} className="eo-lamp">
            <rect x={x - 10} y="4" width="20" height="8" rx="3" fill="#1E293B" stroke="#64748B" strokeWidth="1" />
            <circle cx={x} cy="12" r="5" fill={idx === 1 ? "#BAE6FD" : idx === 2 ? "#FBCFE8" : "#FEF08A"} />
          </g>
        ))}
      </svg>
    </div>
  );
}

/** Panggung megah, videotron LED, lampu lantai, dan siluet penonton */
export function EoStageScene() {
  return (
    <div className="pointer-events-none relative mx-auto w-full select-none overflow-hidden" aria-hidden="true">
      <svg
        viewBox="0 0 960 205"
        preserveAspectRatio="xMidYMax slice"
        className="block h-[155px] w-full sm:h-[195px] md:h-[245px]"
      >
        <defs>
          <linearGradient id="eo-antler-gold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFEFBE" />
            <stop offset="45%" stopColor="#EFB43A" />
            <stop offset="100%" stopColor="#8C5225" />
          </linearGradient>
          <linearGradient id="eo-led-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0C2447" />
            <stop offset="50%" stopColor="#143A6E" />
            <stop offset="100%" stopColor="#1E1B4B" />
          </linearGradient>
          <linearGradient id="eo-eq-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="55%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#0284C7" stopOpacity="0.6" />
          </linearGradient>
          <linearGradient id="eo-floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1D3A5F" />
            <stop offset="55%" stopColor="#0E213C" />
            <stop offset="100%" stopColor="#071226" />
          </linearGradient>
          <linearGradient id="eo-uplight-grad" x1="0.5" y1="1" x2="0.5" y2="0">
            <stop offset="0%" stopColor="#FDE047" stopOpacity="0.55" />
            <stop offset="60%" stopColor="#38BDF8" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="eo-pillar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="50%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#F472B6" />
          </linearGradient>
        </defs>

        {/* Cahaya uplight dari panggung ke atas */}
        <polygon points="240,148 165,24 315,24" fill="url(#eo-uplight-grad)" className="eo-uplight-l" />
        <polygon points="720,148 645,24 795,24" fill="url(#eo-uplight-grad)" className="eo-uplight-r" />

        {/* Rigging tiang kiri & kanan + speaker line-array */}
        <g fill="#0B192E" stroke="#334E6F" strokeWidth="1.4">
          <rect x="206" y="34" width="14" height="114" rx="2" />
          <rect x="740" y="34" width="14" height="114" rx="2" />
          <rect x="200" y="28" width="560" height="10" rx="3" />
        </g>
        {/* Pilar lampu LED vertikal */}
        <rect x="228" y="42" width="6" height="102" rx="3" fill="url(#eo-pillar)" opacity="0.9" />
        <rect x="726" y="42" width="6" height="102" rx="3" fill="url(#eo-pillar)" opacity="0.9" />
        {/* Speaker gantung kiri & kanan */}
        <g fill="#11223A" stroke="#476689" strokeWidth="1">
          {[46, 57, 68, 79].map((y) => (
            <g key={y}>
              <rect x="180" y={y} width="22" height="8" rx="2" />
              <rect x="758" y={y} width="22" height="8" rx="2" />
            </g>
          ))}
        </g>

        {/* Layar Videotron LED utama di tengah panggung */}
        <rect x="246" y="44" width="468" height="102" rx="10" fill="url(#eo-led-bg)" stroke="#38BDF8" strokeOpacity="0.55" strokeWidth="2" />
        <rect x="254" y="52" width="452" height="86" rx="6" fill="#08172E" opacity="0.55" />

        {/* Equalizer animasi di kiri-kanan layar LED (memberi ruang untuk rusa DJ di tengah) */}
        <g opacity="0.55">
          {EQ_BARS.map((bar, i) => (
            <rect
              key={i}
              x={292 + i * 32}
              y={132 - bar.h}
              width="18"
              height={bar.h}
              rx="4"
              fill="url(#eo-eq-fill)"
              className="eo-eq-bar"
              style={{ "--eq-dur": bar.dur, "--eq-del": bar.del } as React.CSSProperties}
            />
          ))}
        </g>

        {/* Garis emas mewah bingkai atas panggung */}
        <line x1="248" y1="44" x2="712" y2="44" stroke="#FEF08A" strokeWidth="2" opacity="0.85" />

        {/* Lantai panggung mengilap */}
        <polygon points="150,146 810,146 885,188 75,188" fill="url(#eo-floor)" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1.5" />
        {/* Pantulan cahaya di lantai panggung */}
        <ellipse cx="480" cy="162" rx="210" ry="12" fill="#38BDF8" opacity="0.2" />
        <ellipse cx="480" cy="154" rx="140" ry="6" fill="#FEF08A" opacity="0.24" />

        {/* ── MASKOT RUSA NEMPO NGE-DJ DI TENGAH PANGGUNG ── */}
        <g>
          {/* Not musik melayang dari meja DJ */}
          <g className="eo-note-1" fill="#FEF08A">
            <circle cx="404" cy="76" r="4.2" />
            <path d="M408 76 V59 L420 55 V72" fill="none" stroke="#FEF08A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="416" cy="72" r="4.2" />
          </g>
          <g className="eo-note-2" fill="#7DD3FC">
            <circle cx="552" cy="72" r="4" />
            <path d="M556 72 V55 L566 58" fill="none" stroke="#7DD3FC" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </g>

          {/* Badan rusa di balik meja DJ */}
          <path d="M452 126 C452 104 464 95 480 95 C496 95 508 104 508 126 Z" fill="#A9713F" stroke="#5A3A28" strokeWidth="2.4" />
          <path d="M471 126 C471 112 475 106 480 106 C485 106 489 112 489 126 Z" fill="#F8EBD4" opacity="0.92" />

          {/* Tangan kanan rusa terangkat seru (hype penonton) */}
          <g className="eo-dj-hype">
            <path d="M504 108 L528 84" stroke="#5A3A28" strokeWidth="10" strokeLinecap="round" />
            <path d="M504 108 L528 84" stroke="#A9713F" strokeWidth="5.6" strokeLinecap="round" />
            <circle cx="531" cy="81" r="6" fill="#8A5A31" stroke="#5A3A28" strokeWidth="2" />
          </g>

          {/* Tangan kiri rusa menggesek piringan vinyl */}
          <g className="eo-dj-scratch">
            <path d="M456 109 L434 119" stroke="#5A3A28" strokeWidth="9.5" strokeLinecap="round" />
            <path d="M456 109 L434 119" stroke="#A9713F" strokeWidth="5.4" strokeLinecap="round" />
            <circle cx="431" cy="120" r="5.5" fill="#8A5A31" stroke="#5A3A28" strokeWidth="2" />
          </g>

          {/* Kepala rusa + tanduk emas + headphone DJ */}
          <g className="eo-dj-head">
            {/* Tanduk emas khas maskot NEMPO */}
            <g fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d="M469 66 C460 56 452 47 447 37 M460 56 L466 45 M453 47 L443 45" stroke="#5A3A28" strokeWidth="6" />
              <path d="M469 66 C460 56 452 47 447 37 M460 56 L466 45 M453 47 L443 45" stroke="url(#eo-antler-gold)" strokeWidth="3.5" />
              <path d="M491 66 C500 56 508 47 513 37 M500 56 L494 45 M507 47 L517 45" stroke="#5A3A28" strokeWidth="6" />
              <path d="M491 66 C500 56 508 47 513 37 M500 56 L494 45 M507 47 L517 45" stroke="url(#eo-antler-gold)" strokeWidth="3.5" />
            </g>

            {/* Telinga */}
            <ellipse cx="454" cy="74" rx="10" ry="5.2" transform="rotate(-20 454 74)" fill="#A9713F" stroke="#5A3A28" strokeWidth="2.2" />
            <ellipse cx="455" cy="74.5" rx="5.2" ry="2.5" transform="rotate(-20 455 74.5)" fill="#F0A79E" opacity="0.65" />
            <ellipse cx="506" cy="74" rx="10" ry="5.2" transform="rotate(20 506 74)" fill="#A9713F" stroke="#5A3A28" strokeWidth="2.2" />
            <ellipse cx="505" cy="74.5" rx="5.2" ry="2.5" transform="rotate(20 505 74.5)" fill="#F0A79E" opacity="0.65" />

            {/* Bando headphone DJ */}
            <path d="M454 77 C454 57 506 57 506 77" fill="none" stroke="#1E293B" strokeWidth="6.5" strokeLinecap="round" />
            <path d="M456 76 C456 59 504 59 504 76" fill="none" stroke="#38BDF8" strokeWidth="2.4" strokeLinecap="round" />

            {/* Wajah rusa */}
            <path d="M480 61 C494 61 504 69 504 80 C504 90 494 96 480 96 C466 96 456 90 456 80 C456 69 466 61 480 61 Z" fill="#B67D49" stroke="#5A3A28" strokeWidth="2.4" />

            {/* Earcup headphone kiri & kanan menyala */}
            <rect x="448" y="72" width="11" height="18" rx="5.5" fill="#1E293B" stroke="#38BDF8" strokeWidth="2" />
            <rect x="451" y="76" width="3.5" height="10" rx="1.8" fill="#FEF08A" />
            <rect x="501" y="72" width="11" height="18" rx="5.5" fill="#1E293B" stroke="#F472B6" strokeWidth="2" />
            <rect x="505.5" y="76" width="3.5" height="10" rx="1.8" fill="#FEF08A" />

            {/* Kacamata / mata happy */}
            <circle cx="470" cy="76" r="3.4" fill="#2E1A10" />
            <circle cx="469" cy="75" r="1.2" fill="#FFFFFF" />
            <circle cx="490" cy="76" r="3.4" fill="#2E1A10" />
            <circle cx="489" cy="75" r="1.2" fill="#FFFFFF" />

            {/* Moncong krem + hidung + senyum */}
            <ellipse cx="480" cy="86" rx="11.5" ry="7.8" fill="#F8EBD4" stroke="#5A3A28" strokeWidth="1.6" />
            <ellipse cx="480" cy="82.5" rx="4.6" ry="3.2" fill="#2E1A10" />
            <ellipse cx="478.8" cy="81.6" rx="1.3" ry="0.6" fill="#FFFFFF" opacity="0.6" />
            <path d="M475.5 89 Q480 93.2 484.5 89" fill="none" stroke="#5A3A28" strokeWidth="1.7" strokeLinecap="round" />

            {/* Pipi merah muda */}
            <ellipse cx="464" cy="84" rx="3.8" ry="2.2" fill="#F0A79E" opacity="0.65" />
            <ellipse cx="496" cy="84" rx="3.8" ry="2.2" fill="#F0A79E" opacity="0.65" />
          </g>

          {/* Meja & Console DJ */}
          <g>
            {/* Deck turntable atas */}
            <rect x="386" y="116" width="188" height="12" rx="4" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.6" />
            {/* Piringan vinyl kiri */}
            <g>
              <ellipse cx="426" cy="117" rx="22" ry="6" fill="#0F172A" stroke="#64748B" strokeWidth="1.5" />
              <ellipse cx="426" cy="116" rx="15" ry="3.6" fill="none" stroke="#334155" strokeWidth="1" />
              <ellipse cx="426" cy="116" rx="6.5" ry="2.1" fill="#FEF08A" />
              <circle cx="426" cy="116" r="1.8" fill="#38BDF8" className="eo-vinyl-glint" />
            </g>
            {/* Piringan vinyl kanan */}
            <g>
              <ellipse cx="534" cy="117" rx="22" ry="6" fill="#0F172A" stroke="#64748B" strokeWidth="1.5" />
              <ellipse cx="534" cy="116" rx="15" ry="3.6" fill="none" stroke="#334155" strokeWidth="1" />
              <ellipse cx="534" cy="116" rx="6.5" ry="2.1" fill="#F472B6" />
              <circle cx="534" cy="116" r="1.8" fill="#FEF08A" className="eo-vinyl-glint-b" />
            </g>
            {/* Mixer tengah menyala */}
            <rect x="462" y="117" width="36" height="8" rx="2" fill="#0B192E" stroke="#FEF08A" strokeWidth="1.2" />
            <circle cx="470" cy="121" r="1.8" fill="#38BDF8" />
            <circle cx="480" cy="121" r="1.8" fill="#FEF08A" />
            <circle cx="490" cy="121" r="1.8" fill="#F472B6" />

            {/* Bodi depan booth DJ berlampu neon */}
            <path d="M392 128 H568 L560 162 H400 Z" fill="#0B1B34" stroke="#38BDF8" strokeWidth="2" strokeLinejoin="round" />
            <path d="M402 134 H558 L552 156 H408 Z" fill="#10294E" stroke="#FEF08A" strokeOpacity="0.6" strokeWidth="1.2" />
            {/* Garis neon & teks NEMPO di depan booth */}
            <line x1="414" y1="145" x2="446" y2="145" stroke="#38BDF8" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="514" y1="145" x2="546" y2="145" stroke="#F472B6" strokeWidth="2.4" strokeLinecap="round" />
            <text x="480" y="150" textAnchor="middle" fill="#FEF08A" fontSize="13" fontWeight="800" letterSpacing="2.5">NEMPO</text>
          </g>
        </g>

        {/* Lampu panggung (footlights) berderet di tepi depan */}
        {Array.from({ length: 13 }, (_, i) => (
          <circle
            key={i}
            cx={186 + i * 49}
            cy={169}
            r="3.2"
            fill={i % 3 === 0 ? "#FEF08A" : i % 3 === 1 ? "#7DD3FC" : "#F9A8D4"}
            className="eo-lamp"
          />
        ))}

        {/* Kilau partikel emas melayang */}
        {SPARKLES.map((s, i) => (
          <circle
            key={i}
            cx={s.cx}
            cy={s.cy}
            r={s.r}
            fill={s.fill}
            className="eo-spark"
            style={{ "--sp-dur": s.dur, "--sp-del": s.del } as React.CSSProperties}
          />
        ))}

        {/* Siluet penonton meriah di barisan depan */}
        <g className="eo-crowd-a" fill="#061021">
          <path d="M0 205 V184 Q24 172 44 186 Q68 170 96 184 Q122 168 152 184 Q182 172 212 185 Q244 166 276 184 Q308 172 340 185 Q374 167 408 184 Q442 171 476 184 Q510 166 544 184 Q578 172 612 185 Q646 168 680 184 Q714 171 748 185 Q782 167 816 184 Q850 172 884 185 Q922 170 960 184 V205 Z" />
        </g>
        <g className="eo-crowd-b" fill="#0A1930" opacity="0.82">
          {[118, 224, 336, 462, 578, 694, 818].map((x, idx) => (
            <g key={x}>
              <circle cx={x} cy={180 - (idx % 2) * 3} r="8" />
              <rect x={x + 6} y={166 - (idx % 2) * 4} width="3.5" height="14" rx="1.8" transform={`rotate(${idx % 2 === 0 ? 16 : -14} ${x + 6} 174)`} />
              <circle cx={x + (idx % 2 === 0 ? 9 : 4)} cy={165 - (idx % 2) * 4} r="2.2" fill={idx % 2 === 0 ? "#FEF08A" : "#7DD3FC"} />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}
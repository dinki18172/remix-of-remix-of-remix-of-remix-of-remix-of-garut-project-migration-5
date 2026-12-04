const deerCarCss = `
@keyframes tt-drift-far { from { transform: translateX(0); } to { transform: translateX(-960px); } }
@keyframes tt-drift-mid { from { transform: translateX(0); } to { transform: translateX(-960px); } }
@keyframes tt-drift-road { from { transform: translateX(0); } to { transform: translateX(-160px); } }
@keyframes tt-car-bounce { 0%,100% { transform: translateY(0) rotate(0deg); } 35% { transform: translateY(-2.4px) rotate(-0.7deg); } 70% { transform: translateY(0.8px) rotate(0.5deg); } }
@keyframes tt-car-cruise { 0%,100% { transform: translateX(-14px); } 50% { transform: translateX(18px); } }
@keyframes tt-wheel-spin { to { transform: rotate(360deg); } }
@keyframes tt-deer-bob { 0%,100% { transform: translateY(0) rotate(0deg); } 50% { transform: translateY(-2px) rotate(2deg); } }
@keyframes tt-scarf-wave { 0%,100% { transform: rotate(-4deg) scaleX(1); } 50% { transform: rotate(7deg) scaleX(1.06); } }
@keyframes tt-puff { 0% { opacity: 0.75; transform: translate(0, 0) scale(0.5); } 100% { opacity: 0; transform: translate(-46px, -16px) scale(1.7); } }
@keyframes tt-sun-pulse { 0%,100% { opacity: 0.32; transform: scale(1); } 50% { opacity: 0.5; transform: scale(1.07); } }
.tt-clouds { animation: tt-drift-far 44s linear infinite; }
.tt-far { animation: tt-drift-far 32s linear infinite; }
.tt-mid { animation: tt-drift-mid 14s linear infinite; }
.tt-road-dashes { animation: tt-drift-road 1.1s linear infinite; }
.tt-car-cruise { animation: tt-car-cruise 7.5s ease-in-out infinite; }
.tt-car-body { transform-box: fill-box; transform-origin: center bottom; animation: tt-car-bounce 0.65s ease-in-out infinite; }
.tt-wheel { transform-box: fill-box; transform-origin: center; animation: tt-wheel-spin 0.75s linear infinite; }
.tt-deer-head { transform-box: fill-box; transform-origin: 50% 85%; animation: tt-deer-bob 0.9s ease-in-out infinite; }
.tt-scarf { transform-box: fill-box; transform-origin: right center; animation: tt-scarf-wave 0.55s ease-in-out infinite; }
.tt-puff-1 { transform-box: fill-box; transform-origin: center; animation: tt-puff 1.2s ease-out infinite; }
.tt-puff-2 { transform-box: fill-box; transform-origin: center; animation: tt-puff 1.2s ease-out 0.4s infinite; }
.tt-puff-3 { transform-box: fill-box; transform-origin: center; animation: tt-puff 1.2s ease-out 0.8s infinite; }
.tt-sun-glow { transform-box: fill-box; transform-origin: center; animation: tt-sun-pulse 5s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) {
  .tt-clouds, .tt-far, .tt-mid, .tt-road-dashes, .tt-car-cruise, .tt-car-body,
  .tt-wheel, .tt-deer-head, .tt-scarf, .tt-puff-1, .tt-puff-2, .tt-puff-3, .tt-sun-glow {
    animation: none !important;
  }
}
`;

function CloudRow({ offset = 0 }: { offset?: number }) {
  return (
    <g transform={`translate(${offset}, 0)`} fill="#FFFFFF" opacity="0.22">
      <path d="M90 66c0-9 8-16 18-16 3-11 14-18 27-16 10 1 18 8 20 17 9 1 16 7 16 15 0 8-7 14-16 14H106c-9 0-16-6-16-14Z" />
      <path d="M365 56c0-7 6-12 14-12 3-9 12-14 22-12 8 1 14 7 16 13 7 1 12 6 12 11 0 6-6 11-13 11h-38c-7 0-13-5-13-11Z" />
      <path d="M640 70c0-8 7-14 16-14 3-10 13-16 24-14 9 1 16 7 18 15 8 1 14 6 14 13 0 7-6 13-14 13h-44c-8 0-14-6-14-13Z" />
    </g>
  );
}

function MountainRow({ offset = 0 }: { offset?: number }) {
  return (
    <g transform={`translate(${offset}, 0)`}>
      <path d="M0 184 L120 104 L235 152 L370 86 L510 148 L645 96 L780 146 L895 110 L960 148 L960 184 Z" fill="#123A61" opacity="0.58" />
      <path d="M120 104 L148 122 L128 118 L112 126 L100 118 Z" fill="#E8F5FF" opacity="0.24" />
      <path d="M370 86 L402 108 L380 102 L362 112 L344 102 Z" fill="#E8F5FF" opacity="0.26" />
      <path d="M645 96 L674 115 L654 110 L638 119 L622 110 Z" fill="#E8F5FF" opacity="0.22" />
    </g>
  );
}

function PineTree({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <rect x="-2.5" y="0" width="5" height="12" rx="1.5" fill="#4E3524" />
      <polygon points="0,-34 -14,-10 14,-10" fill="#0F5D73" />
      <polygon points="0,-24 -17,-2 17,-2" fill="#0D4F63" />
      <polygon points="0,-34 -5,-18 5,-18" fill="#1C7C91" opacity="0.55" />
    </g>
  );
}

function HillsRow({ offset = 0 }: { offset?: number }) {
  return (
    <g transform={`translate(${offset}, 0)`}>
      <path d="M0 184 Q140 132 290 162 T600 156 T960 164 L960 184 Z" fill="#165E7D" opacity="0.88" />
      <PineTree x={75} y={160} s={0.95} />
      <PineTree x={112} y={164} s={0.72} />
      <PineTree x={285} y={164} s={0.85} />
      <PineTree x={515} y={160} s={0.9} />
      <PineTree x={552} y={165} s={0.68} />
      <PineTree x={745} y={158} s={1} />
      <PineTree x={785} y={164} s={0.76} />
      <PineTree x={910} y={163} s={0.82} />
    </g>
  );
}

function Wheel({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g className="tt-wheel">
      <circle cx={cx} cy={cy} r="20" fill="#2A2625" stroke="#5A3A28" strokeWidth="2.4" />
      <circle cx={cx} cy={cy} r="13.5" fill="#FFF8E9" stroke="#5A3A28" strokeWidth="1.8" />
      <line x1={cx - 12} y1={cy} x2={cx + 12} y2={cy} stroke="#5A3A28" strokeWidth="2.2" strokeLinecap="round" />
      <line x1={cx} y1={cy - 12} x2={cx} y2={cy + 12} stroke="#5A3A28" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx={cx} cy={cy} r="5.5" fill="#EFB43A" stroke="#5A3A28" strokeWidth="1.6" />
      <circle cx={cx} cy={cy} r="2" fill="#FFF8E9" />
    </g>
  );
}

export function TravelDeerCar() {
  return (
    <div className="pointer-events-none relative mx-auto mt-6 w-full select-none overflow-hidden" aria-hidden="true">
      <style>{deerCarCss}</style>
      <svg
        viewBox="0 0 960 220"
        preserveAspectRatio="xMidYMax slice"
        className="block h-[165px] w-full sm:h-[205px] md:h-[235px]"
      >
        <defs>
          <linearGradient id="tt-antler-gold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFEFBE" />
            <stop offset="45%" stopColor="#EFB43A" />
            <stop offset="100%" stopColor="#8C5225" />
          </linearGradient>
          <linearGradient id="tt-headlight" x1="0" y1="0.5" x2="1" y2="0.5">
            <stop offset="0%" stopColor="#FFF5C0" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#FFF5C0" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="tt-sun" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF4C2" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#FDE047" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#FDE047" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Matahari hangat di cakrawala */}
        <circle cx="760" cy="72" r="44" fill="url(#tt-sun)" className="tt-sun-glow" />
        <circle cx="760" cy="72" r="18" fill="#FFF7D6" opacity="0.88" />

        {/* Awan melintas */}
        <g className="tt-clouds">
          <CloudRow offset={0} />
          <CloudRow offset={960} />
        </g>

        {/* Pegunungan Garut jauh */}
        <g className="tt-far">
          <MountainRow offset={0} />
          <MountainRow offset={960} />
        </g>

        {/* Perbukitan & pinus */}
        <g className="tt-mid">
          <HillsRow offset={0} />
          <HillsRow offset={960} />
        </g>

        {/* Jalan aspal */}
        <rect x="0" y="180" width="960" height="40" fill="#17314A" />
        <rect x="0" y="180" width="960" height="3.5" fill="#7CC9FA" opacity="0.65" />
        <g className="tt-road-dashes" fill="#E8F5FF" opacity="0.72">
          {Array.from({ length: 14 }, (_, i) => (
            <rect key={i} x={i * 80} y="197" width="42" height="4.5" rx="2.2" />
          ))}
        </g>

        {/* Mobil petualang + Maskot Rusa NEMPO */}
        <g className="tt-car-cruise">
          {/* Bayangan mobil */}
          <ellipse cx="482" cy="199" rx="108" ry="8" fill="#0B1E30" opacity="0.45" />

          {/* Asap lucu di belakang knalpot */}
          <circle cx="364" cy="176" r="6" fill="#E8F5FF" className="tt-puff-1" />
          <circle cx="358" cy="172" r="7.5" fill="#FFFFFF" className="tt-puff-2" />
          <circle cx="362" cy="178" r="5" fill="#BAE6FD" className="tt-puff-3" />

          {/* Bodi mobil & penumpang */}
          <g className="tt-car-body">
            {/* Sorot lampu depan */}
            <polygon points="586,144 688,124 688,184 586,162" fill="url(#tt-headlight)" />

            {/* Ban serep belakang */}
            <rect x="369" y="128" width="16" height="38" rx="7" fill="#2A2625" stroke="#5A3A28" strokeWidth="2.4" />
            <rect x="373" y="136" width="6" height="22" rx="3" fill="#47403D" />

            {/* Koper & matras di bagasi belakang */}
            <rect x="394" y="114" width="38" height="22" rx="5" fill="#0EA5E9" stroke="#5A3A28" strokeWidth="2.2" />
            <rect x="404" y="114" width="5" height="22" fill="#FFF8E9" opacity="0.75" />
            <rect x="418" y="114" width="5" height="22" fill="#FFF8E9" opacity="0.75" />
            <ellipse cx="412" cy="109" rx="14" ry="6.5" fill="#EFB43A" stroke="#5A3A28" strokeWidth="2" />
            <circle cx="424" cy="109" r="3.2" fill="#FFF8E9" stroke="#5A3A28" strokeWidth="1.4" />

            {/* Roll bar belakang */}
            <path d="M440 132 V98 Q440 90 448 90 H460" fill="none" stroke="#5A3A28" strokeWidth="5" strokeLinecap="round" />
            <path d="M440 132 V98 Q440 90 448 90 H460" fill="none" stroke="#FFF8E9" strokeWidth="2" strokeLinecap="round" />

            {/* Maskot Rusa NEMPO menyetir */}
            <g>
              {/* Syal berkibar ditiup angin */}
              <g className="tt-scarf">
                <path d="M472 117 Q452 111 434 117 Q448 125 470 123 Z" fill="#EF4444" stroke="#5A3A28" strokeWidth="1.8" strokeLinejoin="round" />
                <path d="M462 117 L446 119" stroke="#FDE047" strokeWidth="2" strokeLinecap="round" />
              </g>

              {/* Bahu rusa */}
              <path d="M466 135 C466 122 475 116 488 116 C501 116 508 123 508 135 Z" fill="#A9713F" stroke="#5A3A28" strokeWidth="2.2" />
              <path d="M484 135 C484 126 488 122 494 122 C500 122 503 126 503 135 Z" fill="#F8EBD4" opacity="0.9" />
              {/* Kerah syal */}
              <rect x="472" y="114" width="28" height="8" rx="4" fill="#EF4444" stroke="#5A3A28" strokeWidth="1.8" />

              {/* Kepala & Tanduk Emas Rusa */}
              <g className="tt-deer-head">
                {/* Tanduk emas khas maskot NEMPO */}
                <g fill="none" strokeLinecap="round" strokeLinejoin="round">
                  {/* Tanduk kiri (belakang) */}
                  <path d="M480 90 C473 82 467 74 463 65 M473 81 L478 72 M468 74 L460 72" stroke="#5A3A28" strokeWidth="5.4" />
                  <path d="M480 90 C473 82 467 74 463 65 M473 81 L478 72 M468 74 L460 72" stroke="url(#tt-antler-gold)" strokeWidth="3.2" />
                  {/* Tanduk kanan (depan) */}
                  <path d="M494 89 C500 80 506 72 511 63 M500 79 L496 70 M506 72 L515 70" stroke="#5A3A28" strokeWidth="5.4" />
                  <path d="M494 89 C500 80 506 72 511 63 M500 79 L496 70 M506 72 L515 70" stroke="url(#tt-antler-gold)" strokeWidth="3.2" />
                </g>

                {/* Telinga */}
                <ellipse cx="470" cy="96" rx="8.5" ry="4.5" transform="rotate(-24 470 96)" fill="#A9713F" stroke="#5A3A28" strokeWidth="2" />
                <ellipse cx="471" cy="96.5" rx="4.5" ry="2.2" transform="rotate(-24 471 96.5)" fill="#F0A79E" opacity="0.65" />
                <ellipse cx="504" cy="95" rx="7.5" ry="4" transform="rotate(18 504 95)" fill="#A9713F" stroke="#5A3A28" strokeWidth="2" />

                {/* Wajah rusa (sedikit menoleh ke kanan arah jalan) */}
                <path d="M489 85 C500 85 509 92 509 102 C509 111 501 116 489 116 C477 116 469 110 469 101 C469 91 478 85 489 85 Z" fill="#B67D49" stroke="#5A3A28" strokeWidth="2.2" />
                {/* Moncong krem */}
                <ellipse cx="498" cy="106" rx="10" ry="7.2" fill="#F8EBD4" stroke="#5A3A28" strokeWidth="1.5" />
                {/* Hidung */}
                <ellipse cx="503" cy="103" rx="4.2" ry="3" fill="#2E1A10" />
                <ellipse cx="502" cy="102" rx="1.2" ry="0.6" fill="#FFFFFF" opacity="0.6" />
                {/* Senyum ceria */}
                <path d="M495 109 Q499 112.5 503 109.5" fill="none" stroke="#5A3A28" strokeWidth="1.5" strokeLinecap="round" />
                {/* Mata berbinar */}
                <circle cx="485" cy="98" r="3" fill="#2E1A10" />
                <circle cx="484.2" cy="97" r="1.1" fill="#FFFFFF" />
                <circle cx="499" cy="97.5" r="2.8" fill="#2E1A10" />
                <circle cx="498.2" cy="96.5" r="1" fill="#FFFFFF" />
                {/* Pipi merah muda */}
                <ellipse cx="481" cy="105" rx="3.4" ry="2" fill="#F0A79E" opacity="0.65" />
              </g>

              {/* Setir & kuku memegang setir */}
              <line x1="518" y1="133" x2="527" y2="117" stroke="#5A3A28" strokeWidth="3.2" strokeLinecap="round" />
              <ellipse cx="527" cy="117" rx="3.5" ry="9" transform="rotate(24 527 117)" fill="none" stroke="#5A3A28" strokeWidth="3" />
              <path d="M504 126 L521 120" stroke="#5A3A28" strokeWidth="7.5" strokeLinecap="round" />
              <path d="M504 126 L521 120" stroke="#A9713F" strokeWidth="4.2" strokeLinecap="round" />
              <circle cx="523" cy="119" r="4.2" fill="#8A5A31" stroke="#5A3A28" strokeWidth="1.8" />
            </g>

            {/* Kaca depan jeep */}
            <path d="M530 132 L519 98 L525 96 L538 132 Z" fill="#E8F5FF" stroke="#5A3A28" strokeWidth="2.4" strokeLinejoin="round" />
            <line x1="523" y1="104" x2="531" y2="124" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.85" />

            {/* Bodi utama mobil jeep petualang */}
            <path
              d="M386 132 H534 L548 134 C570 134 584 142 586 155 L587 171 C587 176 583 180 578 180 H392 C386 180 382 176 382 170 V138 C382 134 384 132 386 132 Z"
              fill="#F97316"
              stroke="#5A3A28"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            {/* Garis trim krem + biru khas NEMPO */}
            <rect x="385" y="148" width="198" height="9" fill="#FFF8E9" />
            <rect x="385" y="154" width="198" height="4" fill="#0194F3" />
            {/* Garis pintu & gagang */}
            <path d="M460 134 V178 M524 134 V178" stroke="#5A3A28" strokeWidth="1.8" opacity="0.45" />
            <rect x="496" y="141" width="12" height="3.6" rx="1.8" fill="#5A3A28" />
            {/* Lampu depan & belakang */}
            <ellipse cx="584" cy="151" rx="4.5" ry="6.5" fill="#FFF4C2" stroke="#5A3A28" strokeWidth="2" />
            <rect x="382" y="145" width="5" height="12" rx="2" fill="#EF4444" stroke="#5A3A28" strokeWidth="1.6" />
            {/* Bumper depan & belakang */}
            <rect x="374" y="168" width="16" height="8" rx="4" fill="#FFF8E9" stroke="#5A3A28" strokeWidth="2.2" />
            <rect x="577" y="168" width="18" height="8" rx="4" fill="#FFF8E9" stroke="#5A3A28" strokeWidth="2.2" />
            {/* Lengkungan fender roda */}
            <path d="M398 180 A24 24 0 0 1 446 180" fill="#17314A" stroke="#5A3A28" strokeWidth="2.4" />
            <path d="M518 180 A24 24 0 0 1 566 180" fill="#17314A" stroke="#5A3A28" strokeWidth="2.4" />
          </g>

          {/* Roda berputar */}
          <Wheel cx={422} cy={179} />
          <Wheel cx={542} cy={179} />
        </g>
      </svg>
    </div>
  );
}
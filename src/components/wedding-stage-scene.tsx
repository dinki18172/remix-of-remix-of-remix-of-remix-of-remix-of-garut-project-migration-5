function Flower({ x, y, small = false }: { x: number; y: number; small?: boolean }) {
  return <g transform={`translate(${x} ${y}) scale(${small ? .65 : 1})`}>
    <ellipse className="ws-leaf" cx="-13" cy="5" rx="15" ry="5" transform="rotate(-25)" />
    <ellipse className="ws-leaf" cx="13" cy="5" rx="15" ry="5" transform="rotate(25)" />
    <g className="ws-petal">{[0, 72, 144, 216, 288].map(angle => <ellipse key={angle} cy="-6" rx="7" ry="9" transform={`rotate(${angle})`} />)}</g>
    <circle className="ws-gold" r="4" />
  </g>;
}

function HappyFace() {
  return <>
    <g className="ws-cheek"><ellipse cx="-23" cy="10" rx="8" ry="5" /><ellipse cx="23" cy="10" rx="8" ry="5" /></g>
    <g className="ws-smile"><path d="M-22 0 Q-16 -9 -10 0 M10 0 Q16 -9 22 0" /><path d="M-7 12 Q0 22 7 12" /></g>
    <ellipse className="ws-skin-shade" cy="8" rx="3" ry="2" />
  </>;
}

function Groom() {
  return <g transform="translate(340 248)"><g className="ws-sway">
    <ellipse className="ws-shadow" cy="4" rx="36" ry="5" />
    <rect className="ws-suit" x="-23" y="-36" width="19" height="34" rx="8" /><rect className="ws-suit" x="4" y="-36" width="19" height="34" rx="8" />
    <path className="ws-ink" d="M-24 -8 Q-34 -6 -31 1 H-3 V-8Z M4 -8 V1 H32 Q35 -6 24 -8Z" />
    <path className="ws-suit" d="M-24 -79 Q0 -90 24 -79 L30 -27 Q0 -18 -30 -27Z" />
    <path className="ws-paper" d="M-14 -82 L0 -45 L14 -82Z" />
    <path className="ws-suit-light" d="M-22 -79 L-7 -46 L-15 -42 L0 -27 L-6 -75Z M22 -79 L7 -46 L15 -42 L0 -27 L6 -75Z" />
    <path className="ws-rose" d="M0 -72 Q-15 -84 -12 -67 Q-8 -63 0 -69 Q15 -57 12 -74 Q8 -79 0 -72Z" />
    <circle className="ws-gold" cy="-38" r="2" />
    <g className="ws-wave"><path className="ws-suit" d="M-23 -77 Q-36 -79 -39 -100 L-52 -96 Q-48 -64 -27 -57Z" /><ellipse className="ws-skin" cx="-47" cy="-107" rx="10" ry="12" /><path className="ws-skin" d="M-54 -112 Q-60 -126 -55 -126 Q-52 -127 -48 -114Z M-46 -114 Q-49 -133 -43 -130 L-41 -113Z" /></g>
    <path className="ws-suit" d="M22 -78 Q33 -80 40 -57 L49 -55 L48 -43 Q28 -40 22 -59Z" /><ellipse className="ws-skin" cx="48" cy="-49" rx="10" ry="7" />
    <g transform="translate(0 -115)">
      <ellipse className="ws-skin" cx="-36" cy="2" rx="7" ry="9" /><ellipse className="ws-skin" cx="36" cy="2" rx="7" ry="9" />
      <path className="ws-ink" d="M-36 1 Q-46 -46 -8 -47 Q34 -53 38 -16 L36 5Z" />
      <ellipse className="ws-skin" cy="2" rx="35" ry="33" />
      <path className="ws-ink" d="M-36 -5 Q-39 -43 -3 -43 Q39 -45 36 -8 Q22 -10 18 -27 Q2 -9 -21 -12 L-14 -21 Q-27 -14 -36 -5Z" />
      <path className="ws-hair-shine" d="M-25 -30 Q-8 -43 10 -35" />
      <HappyFace />
    </g>
    <g transform="translate(19 -66)"><Flower x={0} y={0} small /></g>
  </g></g>;
}

function Bride() {
  return <g transform="translate(440 248)"><g className="ws-sway ws-bride">
    <ellipse className="ws-shadow" cy="4" rx="45" ry="5" />
    <path className="ws-paper ws-veil" d="M-35 -123 Q-44 -162 0 -164 Q44 -162 35 -123 L53 -14 Q0 10 -53 -14Z" />
    <path className="ws-blush" d="M-20 -80 Q0 -92 20 -80 L44 -5 Q0 10 -44 -5Z" />
    <path className="ws-paper" d="M-16 -78 Q0 -66 16 -78 Q17 -47 32 -21 L40 -7 Q0 4 -40 -7 Q-18 -41 -16 -78Z" />
    <path className="ws-gold-line" fill="none" strokeWidth="1.5" d="M-17 -48 Q0 -42 17 -48 M-26 -18 Q0 -7 26 -18" />
    <path className="ws-skin-light" d="M-19 -76 Q-30 -69 -35 -56 L-48 -55 L-49 -44 Q-26 -39 -16 -62Z" /><ellipse className="ws-skin-light" cx="-48" cy="-49" rx="10" ry="7" />
    <path className="ws-skin-light" d="M19 -76 Q35 -60 14 -45 L7 -52 Q21 -60 12 -69Z" />
    <g transform="translate(0 -115)">
      <circle className="ws-ink" cy="-33" r="19" />
      <ellipse className="ws-ink" cy="-3" rx="38" ry="38" />
      <ellipse className="ws-skin-light" cy="3" rx="34" ry="32" />
      <path className="ws-ink" d="M-36 -1 Q-38 -38 0 -39 Q38 -38 36 -1 Q20 -10 13 -27 Q-6 -10 -30 -13Z" />
      <HappyFace />
      <circle className="ws-gold" cx="-34" cy="13" r="3" /><circle className="ws-gold" cx="34" cy="13" r="3" />
      <path className="ws-gold-line" fill="none" strokeWidth="3" d="M-26 -28 Q0 -48 26 -28" />
      <Flower x={-19} y={-32} small /><Flower x={0} y={-38} small /><Flower x={19} y={-32} small />
    </g>
    <g transform="translate(6 -50)"><path className="ws-leaf" d="M-12 -3 L0 22 L12 -3Z" /><path className="ws-rose" d="M-2 12 l-8 16 9 -4 6 5 2 -17Z" /><Flower x={-9} y={-4} small /><Flower x={9} y={-4} small /><Flower x={0} y={-12} small /></g>
    <g className="ws-gold" opacity=".6">{[-25, -10, 8, 24].map((x, i) => <circle key={x} cx={x} cy={-20 + i % 2 * 6} r="1.5" />)}</g>
  </g></g>;
}

/** Lightweight, smiling chibi newlyweds with CSS-only animation. */
export function WeddingStageScene() {
  return <div className="wedding-stage pointer-events-none select-none" aria-hidden="true">
    <svg viewBox="0 0 780 280" preserveAspectRatio="xMidYMax meet">
      <path className="ws-backdrop" d="M236 252 V118 A154 108 0 0 1 544 118 V252Z" />
      <path className="ws-gold-line" fill="none" strokeWidth="3" d="M224 249 V115 A166 110 0 0 1 556 115 V249" />
      <path className="ws-paper ws-curtain" opacity=".8" d="M237 52 Q250 129 285 164 Q248 193 251 251 H236Z" />
      <path className="ws-paper ws-curtain" opacity=".8" d="M543 52 Q530 129 495 164 Q532 193 529 251 H544Z" />
      <path className="ws-gold-line" fill="none" strokeWidth="1.5" d="M273 42 Q390 112 507 42" />
      {[300, 330, 360, 390, 420, 450, 480].map((x,i) => <path key={x} className={i%2 ? 'ws-paper' : 'ws-petal'} d={`M${x-5} ${58 + (3-Math.abs(3-i))*7} l10 0 -5 12Z`} />)}
      <rect className="ws-gold" x="280" y="198" width="220" height="49" rx="20" />
      <rect className="ws-paper" x="288" y="205" width="204" height="33" rx="15" />
      {[218, 562].map(x => <g key={x}><path className="ws-paper ws-gold-line" strokeWidth="2" d={`M${x-17} 248 l-5 -43 h44 l-5 43Z`} /><path className="ws-leaf" d={`M${x} 218 q-36 -41 -27 -80 q35 23 27 80 q-2 -53 29 -73 q8 38 -29 73Z`} /><Flower x={x} y={174} /><Flower x={x-17} y={191} small /><Flower x={x+17} y={191} small /></g>)}
      {[[230, 95], [237, 65], [258, 40], [282, 24], [311, 15], [548, 98], [541, 67], [523, 42]].map(([x,y]) => x !== undefined && y !== undefined ? <Flower key={x} x={x} y={y} small /> : null)}
      <rect className="ws-gold" x="195" y="250" width="390" height="8" rx="4" />
      <rect className="ws-paper" x="178" y="258" width="424" height="11" rx="5" />
      <rect className="ws-blush" x="160" y="269" width="460" height="11" rx="5" />
      <Groom /><Bride />
      <path className="ws-rose ws-heart" d="M390 100 C375 81 366 101 390 116 C414 101 405 81 390 100Z" />
      <path className="ws-rose ws-heart ws-heart-late" d="M490 118 C480 105 474 120 490 130 C506 120 500 105 490 118Z" />
    </svg>
  </div>;
}

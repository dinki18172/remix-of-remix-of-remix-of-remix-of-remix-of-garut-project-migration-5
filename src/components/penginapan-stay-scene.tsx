const windows = [
  [391, 115], [429, 115], [467, 115], [505, 115],
  [391, 143], [429, 143], [467, 143], [505, 143],
] as const;

function Tree({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g className="stay-tree" transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x="-4" y="-33" width="8" height="38" rx="4" className="stay-tree-trunk" />
      <circle cx="-11" cy="-40" r="18" className="stay-leaf-dark" />
      <circle cx="11" cy="-42" r="20" className="stay-leaf" />
      <circle cx="0" cy="-59" r="21" className="stay-leaf-light" />
    </g>
  );
}

export function PenginapanStayScene() {
  return (
    <div className="stay-scene" aria-hidden="true">
      <svg viewBox="0 0 900 250" preserveAspectRatio="xMidYMax meet">
        <defs>
          <linearGradient id="stay-hotel-face" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" className="stay-hotel-top" />
            <stop offset="1" className="stay-hotel-bottom" />
          </linearGradient>
        </defs>

        <g className="stay-sun">
          <circle cx="746" cy="52" r="34" className="stay-sun-halo" />
          <circle cx="746" cy="52" r="20" className="stay-sun-core" />
        </g>

        <g className="stay-cloud">
          <ellipse cx="125" cy="47" rx="42" ry="12" className="stay-cloud-fill" />
          <circle cx="108" cy="40" r="16" className="stay-cloud-fill" />
          <circle cx="132" cy="34" r="21" className="stay-cloud-fill" />
        </g>
        <g className="stay-cloud stay-cloud-two">
          <ellipse cx="604" cy="35" rx="31" ry="9" className="stay-cloud-fill" />
          <circle cx="593" cy="29" r="12" className="stay-cloud-fill" />
          <circle cx="612" cy="25" r="15" className="stay-cloud-fill" />
        </g>

        <path d="M0 162 L106 82 L189 145 L294 66 L415 156 L552 90 L687 167 L781 109 L900 176 L900 205 L0 205 Z" className="stay-mountain-back" />
        <path d="M0 178 Q150 119 294 165 T596 162 Q748 107 900 167 V232 H0 Z" className="stay-hill" />

        <g className="stay-smoke">
          <circle cx="210" cy="77" r="7" className="stay-smoke-fill" />
          <circle cx="217" cy="62" r="9" className="stay-smoke-fill stay-smoke-late" />
        </g>

        <g className="stay-building stay-villa">
          <ellipse cx="195" cy="213" rx="94" ry="9" className="stay-ground-shadow" />
          <rect x="127" y="130" width="139" height="79" rx="9" className="stay-wall" />
          <path d="M110 137 L195 68 L283 137 Z" className="stay-roof" />
          <path d="M127 137 L195 83 L266 137 Z" className="stay-roof-light" />
          <rect x="203" y="91" width="15" height="31" rx="3" className="stay-chimney" />
          <rect x="144" y="151" width="35" height="31" rx="6" className="stay-window" />
          <path d="M161.5 151 V182 M144 166.5 H179" className="stay-window-line" />
          <rect x="207" y="150" width="32" height="59" rx="6" className="stay-door" />
          <circle cx="231" cy="180" r="2.5" className="stay-door-knob" />
          <rect x="120" y="204" width="153" height="9" rx="4.5" className="stay-porch" />
        </g>

        <g className="stay-building stay-hotel">
          <ellipse cx="449" cy="218" rx="116" ry="10" className="stay-ground-shadow" />
          <rect x="360" y="83" width="179" height="132" rx="12" fill="url(#stay-hotel-face)" />
          <rect x="377" y="66" width="145" height="32" rx="12" className="stay-sign" />
          <text x="449" y="87" textAnchor="middle" className="stay-sign-text">NEMPO STAY</text>
          {windows.map(([x, y], index) => (
            <g key={`${x}-${y}`}>
              <rect x={x} y={y} width="25" height="19" rx="5" className={`stay-window stay-window-${index % 3}`} />
              <path d={`M${x + 12.5} ${y + 2} V${y + 17}`} className="stay-window-line" />
            </g>
          ))}
          <rect x="421" y="172" width="57" height="43" rx="8" className="stay-door" />
          <path d="M449.5 174 V213" className="stay-window-line" />
          <rect x="349" y="207" width="201" height="10" rx="5" className="stay-porch" />
          <circle cx="366" cy="91" r="4" className="stay-sign-dot" />
          <circle cx="533" cy="91" r="4" className="stay-sign-dot" />
        </g>

        <g className="stay-building stay-homestay">
          <ellipse cx="704" cy="215" rx="92" ry="9" className="stay-ground-shadow" />
          <rect x="640" y="139" width="133" height="72" rx="10" className="stay-wall" />
          <path d="M623 145 L705 79 L791 145 Z" className="stay-roof" />
          <path d="M641 145 L705 94 L772 145 Z" className="stay-roof-light" />
          <rect x="654" y="157" width="39" height="28" rx="6" className="stay-window" />
          <path d="M673.5 157 V185 M654 171 H693" className="stay-window-line" />
          <rect x="719" y="154" width="32" height="57" rx="6" className="stay-door-interior" />
          <g className="stay-entry-door">
            <rect x="719" y="154" width="32" height="57" rx="6" className="stay-door" />
            <circle cx="727" cy="183" r="2.5" className="stay-door-knob" />
          </g>
          <rect x="632" y="205" width="149" height="9" rx="4.5" className="stay-porch" />
          <path d="M638 151 V200 M777 151 V200" className="stay-house-trim" />
        </g>

        <Tree x={78} y={211} scale={0.95} />
        <Tree x={298} y={214} scale={0.72} />
        <Tree x={590} y={214} scale={0.72} />
        <Tree x={824} y={213} scale={0.95} />

        <path d="M0 224 Q142 206 280 226 T584 225 Q742 203 900 225 V250 H0 Z" className="stay-foreground" />
        <path d="M30 231 Q125 223 214 231 M624 232 Q729 222 808 232" className="stay-ground-line" />

        <g transform="translate(280 0)">
        <g className="stay-traveler">
          <ellipse cx="326" cy="224" rx="28" ry="5" className="stay-ground-shadow" />
          <g className="stay-traveler-body">
          <circle cx="322" cy="167" r="14" className="stay-skin" />
          <path d="M308 164 Q310 148 325 148 Q338 150 338 165 Q328 156 308 164 Z" className="stay-hair" />
          <path d="M312 181 Q322 174 333 181 L339 210 H304 Z" className="stay-shirt" />
          <path d="M312 187 Q302 191 300 200 M333 188 L349 193" className="stay-wave-arm" />
          <circle cx="300" cy="200" r="4" className="stay-skin" />
          <path d="M313 209 L311 222" className="stay-leg stay-leg-left" />
          <path d="M330 209 L335 222" className="stay-leg stay-leg-right" />
          <rect x="343" y="194" width="25" height="27" rx="5" className="stay-suitcase" />
          <path d="M350 194 V186 H361 V194 M351 221 V225 M361 221 V225" className="stay-suitcase-line" />
          <circle cx="317" cy="166" r="1.7" className="stay-face" />
          <circle cx="327" cy="166" r="1.7" className="stay-face" />
          <path d="M318 172 Q322 176 326 172" className="stay-smile" />
          </g>
        </g>
        </g>
      </svg>
    </div>
  );
}

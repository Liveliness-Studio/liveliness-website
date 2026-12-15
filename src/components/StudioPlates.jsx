import { ArrowUpRight } from './Icons.jsx';
import { STUDIO_PLATES } from '../data/site.js';

function OrbitArt() {
  const stars = [
    [48, 90, 1.6, 0.7], [112, 148, 1, 0.5], [516, 82, 1.8, 0.8], [548, 190, 1.1, 0.5],
    [74, 332, 1.2, 0.55], [540, 406, 1.5, 0.6], [118, 566, 1, 0.45], [486, 620, 1.7, 0.65],
    [212, 62, 1.1, 0.5], [398, 44, 0.9, 0.45], [560, 540, 1, 0.4], [40, 642, 1.3, 0.5],
    [196, 668, 0.9, 0.4], [430, 112, 1, 0.5],
  ];
  return (
    <svg viewBox="0 0 600 720" preserveAspectRatio="xMidYMid slice" role="img" aria-label="轨道与透镜星球插画">
      <defs>
        <linearGradient id="p1-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#090706" />
          <stop offset="0.55" stopColor="#0b1424" />
          <stop offset="1" stopColor="#04070c" />
        </linearGradient>
        <radialGradient id="p1-sphere" cx="0.36" cy="0.3" r="0.82">
          <stop offset="0" stopColor="#c6e6ff" />
          <stop offset="0.2" stopColor="#6aa8d8" />
          <stop offset="0.5" stopColor="#2c5c8f" />
          <stop offset="0.8" stopColor="#0d1c30" />
          <stop offset="1" stopColor="#05070e" />
        </radialGradient>
        <radialGradient id="p1-halo" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#5cd6ff" stopOpacity="0.38" />
          <stop offset="0.55" stopColor="#3f7fc0" stopOpacity="0.14" />
          <stop offset="1" stopColor="#5cd6ff" stopOpacity="0" />
        </radialGradient>
        <clipPath id="p1-clip">
          <circle cx="300" cy="372" r="166" />
        </clipPath>
      </defs>

      <rect width="600" height="720" fill="url(#p1-bg)" />
      {stars.map(([x, y, r, o], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#dcedff" opacity={o} />
      ))}

      <circle cx="300" cy="372" r="310" fill="url(#p1-halo)" />

      <g transform="rotate(-22 300 372)" fill="none">
        <ellipse cx="300" cy="372" rx="272" ry="92" stroke="#5cd6ff" strokeOpacity="0.62" strokeWidth="1.4" />
        <ellipse cx="300" cy="372" rx="286" ry="104" stroke="#5cd6ff" strokeOpacity="0.18" strokeWidth="1" strokeDasharray="2 8" />
        <ellipse cx="300" cy="372" rx="224" ry="66" stroke="#e7f2ff" strokeOpacity="0.28" strokeWidth="1" />
      </g>

      <circle cx="300" cy="372" r="166" fill="url(#p1-sphere)" />

      <g clipPath="url(#p1-clip)">
        <g transform="rotate(-24 300 372)" fill="none" stroke="#cfeaff" strokeLinecap="round">
          <path d="M152 342 C 224 300, 376 300, 448 342" strokeWidth="2" strokeOpacity="0.55" />
          <path d="M168 376 C 236 342, 364 342, 432 376" strokeWidth="1.4" strokeOpacity="0.45" />
          <path d="M160 410 C 232 386, 368 386, 440 410" strokeWidth="2.4" strokeOpacity="0.5" />
          <path d="M186 444 C 246 430, 354 430, 414 444" strokeWidth="1.2" strokeOpacity="0.4" />
          <path d="M146 306 C 226 250, 374 250, 454 306" strokeWidth="1.2" strokeOpacity="0.35" />
          <path d="M198 266 C 258 234, 342 234, 402 266" strokeWidth="2" strokeOpacity="0.25" />
          <path d="M212 478 C 264 496, 336 496, 388 478" strokeWidth="1.4" strokeOpacity="0.35" />
        </g>
        <g transform="rotate(-30 252 316)">
          <ellipse cx="252" cy="316" rx="92" ry="48" fill="#fff7e8" opacity="0.16" />
        </g>
        <ellipse cx="338" cy="448" rx="98" ry="38" fill="#5cd6ff" opacity="0.16" />
      </g>

      <circle cx="300" cy="372" r="166" fill="none" stroke="#95ddff" strokeOpacity="0.4" strokeWidth="1" />

      <g transform="rotate(-22 300 372)" fill="none">
        <path d="M28 372 A272 92 0 0 0 572 372" stroke="#060a12" strokeOpacity="0.55" strokeWidth="2" />
        <path d="M60 398 A245 78 0 0 0 540 398" stroke="#8fd9ff" strokeOpacity="0.8" strokeWidth="1.6" />
        <circle cx="538" cy="372" r="4" fill="#5cd6ff" />
      </g>

      <text x="34" y="50" className="svg-mono" fontSize="17" fill="#e7f2ff" opacity="0.82">PLATE 001 / THE OBSERVATORY</text>
      <text x="34" y="76" className="svg-mono" fontSize="13" fill="#8fd9ff" opacity="0.75">ORBIT · LENS · STAR TRAILS</text>
      <text x="566" y="668" textAnchor="end" className="svg-display" fontSize="116" fill="#e7f2ff" opacity="0.1">01</text>
    </svg>
  );
}

function CraftArt() {
  return (
    <svg viewBox="0 0 600 720" preserveAspectRatio="xMidYMid slice" role="img" aria-label="字体与网格构成的工作室海报">
      <defs>
        <pattern id="p2-grid" width="50" height="50" patternUnits="userSpaceOnUse">
          <path d="M50 0H0V50" fill="none" stroke="#131a28" strokeOpacity="0.09" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="600" height="720" fill="#e2e8f4" />
      <rect width="600" height="720" fill="url(#p2-grid)" />

      <path d="M0 552H600" stroke="#131a28" strokeWidth="1.5" strokeOpacity="0.85" />
      <path d="M372 0V720" stroke="#131a28" strokeWidth="1.5" strokeOpacity="0.85" />

      <rect x="372" y="0" width="228" height="200" fill="#5cd6ff" />
      <g transform="translate(486 100)" stroke="#131a28" strokeWidth="1.5" fill="none">
        <circle r="64" />
        <circle r="40" />
        <path d="M-82 0H82M0-82V82" />
        <circle r="7" fill="#131a28" />
      </g>

      <text x="26" y="48" className="svg-mono" fontSize="17" fill="#131a28">PLATE 002 / CRAFT</text>
      <text x="26" y="74" className="svg-mono" fontSize="13" fill="#131a28" opacity="0.62">GRID · TYPE · RHYTHM</text>

      <text x="82" y="232" className="svg-mono" fontSize="14" fill="#131a28" opacity="0.7">A LIVING SYSTEM IS</text>
      <text x="82" y="256" className="svg-mono" fontSize="14" fill="#131a28" opacity="0.7">DESIGNED, NOT ASSEMBLED.</text>

      <text x="-34" y="668" className="svg-display" fontSize="560" fill="#131a28" letterSpacing="-26">L</text>
      <text x="296" y="640" className="svg-display" fontSize="372" fill="#5cd6ff" stroke="#131a28" strokeWidth="3">/</text>

      <g transform="translate(404 256)">
        <rect width="164" height="164" fill="#131a28" />
        <text x="16" y="30" className="svg-mono" fontSize="13" fill="#eef2fb">LS / 002</text>
        <text x="16" y="96" className="svg-display" fontSize="58" fill="#eef2fb">FORM</text>
        <text x="16" y="148" className="svg-display" fontSize="58" fill="#5cd6ff">FEEL</text>
      </g>

      <g transform="translate(38 624)">
        <circle cx="8" cy="8" r="6" fill="#131a28" />
        <text x="24" y="13" className="svg-mono" fontSize="13" fill="#131a28">PIXEL / GRID / TYPE / MOTION</text>
      </g>
    </svg>
  );
}

function AgentArt() {
  const nodes = [
    { x: 96, y: 250, label: 'INTENT', r: 8, color: '#e7f2ff' },
    { x: 196, y: 168, label: 'PLAN', r: 7, color: '#5cd6ff' },
    { x: 300, y: 262, label: 'ACT', r: 15, color: '#5cd6ff', main: true },
    { x: 414, y: 168, label: 'TOOL', r: 8, color: '#e7f2ff' },
    { x: 500, y: 268, label: 'OBSERVE', r: 7, color: '#5cd6ff' },
    { x: 414, y: 378, label: 'MEMORY', r: 9, color: '#e7f2ff' },
    { x: 206, y: 384, label: 'DELIVER', r: 10, color: '#5cd6ff' },
    { x: 110, y: 476, label: 'INDEX', r: 5, color: '#e7f2ff' },
    { x: 488, y: 488, label: 'SKILL', r: 6, color: '#e7f2ff' },
    { x: 300, y: 520, label: 'CHECK', r: 7, color: '#5cd6ff' },
  ];
  const edges = [
    [0, 1], [0, 2], [1, 2], [1, 3], [2, 3], [2, 4], [3, 4], [2, 5], [3, 5],
    [2, 6], [5, 6], [4, 8], [5, 8], [6, 9], [4, 9], [0, 6], [7, 6], [7, 9], [5, 4], [9, 8],
  ];
  return (
    <svg viewBox="0 0 600 720" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Agent 工作流星座节点图">
      <defs>
        <linearGradient id="p3-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#07101b" />
          <stop offset="0.55" stopColor="#0b1626" />
          <stop offset="1" stopColor="#060a11" />
        </linearGradient>
        <radialGradient id="p3-halo" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#5cd6ff" stopOpacity="0.55" />
          <stop offset="0.5" stopColor="#5cd6ff" stopOpacity="0.12" />
          <stop offset="1" stopColor="#5cd6ff" stopOpacity="0" />
        </radialGradient>
        <pattern id="p3-grid" width="48" height="48" patternUnits="userSpaceOnUse">
          <path d="M48 0H0V48" fill="none" stroke="#b9d2f2" strokeOpacity="0.07" strokeWidth="1" />
        </pattern>
      </defs>

      <rect width="600" height="720" fill="url(#p3-bg)" />
      <rect width="600" height="720" fill="url(#p3-grid)" />

      <circle cx="300" cy="262" r="250" fill="url(#p3-halo)" />

      <g fill="none" strokeLinecap="round">
        {edges.map(([a, b], i) => (
          <line
            key={i}
            x1={nodes[a].x}
            y1={nodes[a].y}
            x2={nodes[b].x}
            y2={nodes[b].y}
            stroke={nodes[a].color === '#5cd6ff' || nodes[b].color === '#5cd6ff' ? '#5cd6ff' : '#b9d2f2'}
            strokeOpacity={a === 2 || b === 2 ? 0.5 : 0.2}
            strokeWidth={a === 2 || b === 2 ? 1.4 : 1}
          />
        ))}
        <circle cx="300" cy="262" r="92" stroke="#5cd6ff" strokeOpacity="0.35" strokeDasharray="3 7" />
        <circle cx="300" cy="262" r="150" stroke="#b9d2f2" strokeOpacity="0.15" />
      </g>

      {nodes.map((n) => (
        <g key={n.label}>
          {n.main && <circle cx={n.x} cy={n.y} r="44" fill="#5cd6ff" opacity="0.12" />}
          {n.main && <circle cx={n.x} cy={n.y} r="27" fill="none" stroke="#5cd6ff" strokeOpacity="0.55" />}
          <circle cx={n.x} cy={n.y} r={n.r} fill={n.color} />
          {n.main && <circle cx={n.x} cy={n.y} r="5" fill="#060a13" />}
          <text
            x={n.x + (n.x > 430 ? -14 : 14)}
            y={n.y - 14}
            textAnchor={n.x > 430 ? 'end' : 'start'}
            className="svg-mono"
            fontSize="12"
            fill="#e9eef6"
            opacity="0.85"
          >
            {n.label}
          </text>
        </g>
      ))}

      <text x="34" y="50" className="svg-mono" fontSize="17" fill="#e7f2ff">PLATE 003 / AGENT</text>
      <text x="34" y="76" className="svg-mono" fontSize="13" fill="#5cd6ff" opacity="0.9">THINK → PLAN → ACT → DELIVER</text>

      <g transform="translate(34 612)">
        <rect width="250" height="68" fill="#060a13" fillOpacity="0.72" stroke="#5cd6ff" strokeOpacity="0.45" />
        <circle cx="22" cy="24" r="4" fill="#5cd6ff" />
        <text x="36" y="29" className="svg-mono" fontSize="12" fill="#e7f2ff">AGENT ONLINE / LOOP ACTIVE</text>
        <text x="22" y="50" className="svg-mono" fontSize="11" fill="#b9d2f2" opacity="0.75">tools 6 · memory 12 · steps 05</text>
      </g>
    </svg>
  );
}

function SignalArt() {
  return (
    <svg viewBox="0 0 600 720" preserveAspectRatio="xMidYMid slice" role="img" aria-label="暖金色信号波纹插画">
      <defs>
        <linearGradient id="p4-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7eddff" />
          <stop offset="0.48" stopColor="#3f9fe0" />
          <stop offset="1" stopColor="#1f4e7e" />
        </linearGradient>
        <radialGradient id="p4-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff1cf" stopOpacity="0.85" />
          <stop offset="0.5" stopColor="#ffd276" stopOpacity="0.25" />
          <stop offset="1" stopColor="#ffd276" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="600" height="720" fill="url(#p4-bg)" />
      <circle cx="380" cy="390" r="330" fill="url(#p4-glow)" />

      <g transform="translate(380 390)" fill="none" stroke="#1a110a">
        <circle r="64" strokeWidth="2" strokeOpacity="0.9" fill="#5cd6ff" fillOpacity="0.4" />
        <circle r="110" strokeWidth="1.5" strokeOpacity="0.7" />
        <circle r="158" strokeWidth="1.5" strokeOpacity="0.55" />
        <circle r="210" strokeWidth="1.2" strokeOpacity="0.42" strokeDasharray="2 9" />
        <circle r="266" strokeWidth="1.2" strokeOpacity="0.3" />
        <circle r="330" strokeWidth="1" strokeOpacity="0.22" />
      </g>

      <path
        d="M-20 390 C 40 390, 60 320, 104 320 S 160 460, 214 460 264 268, 318 268 366 512, 420 512 466 300, 520 300 566 390, 630 390"
        fill="none"
        stroke="#140d08"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path
        d="M-20 404 C 60 404, 88 360, 142 360 S 214 462, 276 462 336 330, 398 330 456 470, 520 470 590 404, 640 404"
        fill="none"
        stroke="#fff3dd"
        strokeWidth="2"
        strokeOpacity="0.75"
      />

      <g transform="translate(356 366)">
        <circle r="28" fill="#060a13" />
        <circle r="7" fill="#5cd6ff" />
        <circle r="46" fill="none" stroke="#060a13" strokeOpacity="0.45" />
      </g>

      <text x="34" y="50" className="svg-mono" fontSize="17" fill="#140d08">PLATE 004 / SIGNAL</text>
      <text x="34" y="76" className="svg-mono" fontSize="13" fill="#140d08" opacity="0.75">EVERY INTERACTION LEAVES A TRACE</text>

      <g transform="translate(34 596)">
        <rect width="212" height="86" fill="#140d08" />
        <text x="18" y="32" className="svg-display" fontSize="25" fill="#ffcf78">STAY ALIVE.</text>
        <text x="18" y="56" className="svg-mono" fontSize="12" fill="#f6ead6">RESPOND · ADAPT · RESONATE</text>
        <text x="18" y="74" className="svg-mono" fontSize="11" fill="#5cd6ff">LS / SIGNAL 004</text>
      </g>

      <text x="566" y="676" textAnchor="end" className="svg-display" fontSize="120" fill="#140d08" opacity="0.16">04</text>
    </svg>
  );
}

const ART = {
  '001': OrbitArt,
  '002': CraftArt,
  '003': AgentArt,
  '004': SignalArt,
};

export default function StudioPlates() {
  return (
    <div className="plates">
      {STUDIO_PLATES.map((plate, i) => {
        const Art = ART[plate.id];
        return (
          <figure
            className={`plate plate-${plate.theme}`}
            key={plate.id}
            data-reveal
            style={{ '--d': `${i * 90}ms` }}
          >
            <div className="plate-art">
              <Art />
            </div>
            <figcaption className="plate-cap">
              <div className="plate-cap-main">
                <span className="plate-id mono">PLATE / {plate.id}</span>
                <h3>{plate.title}</h3>
                <p>{plate.cn}</p>
              </div>
              <span className="plate-arrow" aria-hidden="true">
                <ArrowUpRight size={18} />
              </span>
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}

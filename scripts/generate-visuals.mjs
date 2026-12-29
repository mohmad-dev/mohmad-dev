import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = dirname(dirname(fileURLToPath(import.meta.url)));
const assetsDir = `${rootDir}/assets`;
const cardsDir = `${assetsDir}/cards`;
mkdirSync(cardsDir, { recursive: true });

function esc(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

// === ZERO-LAG GPU-COMPOSITED 3D PROJECTION FOR CYBER-TERMINAL ===
// Renders a razor-sharp 3D-projected icosahedron + counter-rotating inner octahedron
// using PURE GPU CSS transform:rotate() (ZERO CPU-bound SMIL <animate> tags!)
function buildGpu3DPolyhedronSvg({ cx, cy, scale, isDark, colorPrimary, colorSecondary, colorCore }) {
  const phi = (1 + Math.sqrt(5)) / 2;
  const rawIco = [
    [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
    [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
    [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1],
  ].map(([x, y, z]) => {
    const len = Math.hypot(x, y, z);
    return [x / len, y / len, z / len];
  });

  const icoEdges = [];
  for (let i = 0; i < rawIco.length; i++) {
    for (let j = i + 1; j < rawIco.length; j++) {
      const d = Math.hypot(rawIco[i][0] - rawIco[j][0], rawIco[i][1] - rawIco[j][1], rawIco[i][2] - rawIco[j][2]);
      if (d < 1.15) icoEdges.push([i, j]);
    }
  }

  const rIn = 0.54;
  const rawOct = [[rIn, 0, 0], [-rIn, 0, 0], [0, rIn, 0], [0, -rIn, 0], [0, 0, rIn], [0, 0, -rIn]];
  const octEdges = [
    [0, 2], [0, 3], [0, 4], [0, 5],
    [1, 2], [1, 3], [1, 4], [1, 5],
    [2, 4], [4, 3], [3, 5], [5, 2],
  ];

  const FOV = 3.5;
  function project(v, rx, ry, rz) {
    let [x, y, z] = v;
    const c1 = Math.cos(rx), s1 = Math.sin(rx);
    [y, z] = [y * c1 - z * s1, y * s1 + z * c1];
    const c2 = Math.cos(ry), s2 = Math.sin(ry);
    [x, z] = [x * c2 + z * s2, -x * s2 + z * c2];
    const c3 = Math.cos(rz), s3 = Math.sin(rz);
    [x, y] = [x * c3 - y * s3, x * s3 + y * c3];
    const persp = FOV / (FOV - z);
    return {
      x: cx + x * scale * persp,
      y: cy - y * scale * persp,
      depth: Math.max(0.24, Math.min(1.0, (z + 1.2) / 2.3)),
    };
  }

  const icoPts = rawIco.map((v) => project(v, 0.44, 0.58, 0.16));
  const octPts = rawOct.map((v) => project(v, -0.36, 0.85, 0.25));
  const fmt = (n) => n.toFixed(1);

  const icoLines = icoEdges
    .map(([a, b]) => {
      const op = (((icoPts[a].depth + icoPts[b].depth) / 2) * (isDark ? 0.92 : 0.85)).toFixed(2);
      return `<line x1="${fmt(icoPts[a].x)}" y1="${fmt(icoPts[a].y)}" x2="${fmt(icoPts[b].x)}" y2="${fmt(icoPts[b].y)}" stroke="${colorPrimary}" stroke-opacity="${op}" stroke-width="1.35" stroke-linecap="round"/>`;
    })
    .join("\n        ");

  const icoDots = icoPts
    .map((p, idx) => {
      const dotColor = idx % 4 === 0 ? colorCore : (idx % 2 === 0 ? colorPrimary : colorSecondary);
      const r = (1.8 + p.depth * 1.9).toFixed(1);
      return `<circle cx="${fmt(p.x)}" cy="${fmt(p.y)}" r="${r}" fill="${dotColor}" fill-opacity="${p.depth.toFixed(2)}"/>`;
    })
    .join("\n        ");

  const octLines = octEdges
    .map(([a, b]) => {
      const op = (((octPts[a].depth + octPts[b].depth) / 2) * 0.88).toFixed(2);
      return `<line x1="${fmt(octPts[a].x)}" y1="${fmt(octPts[a].y)}" x2="${fmt(octPts[b].x)}" y2="${fmt(octPts[b].y)}" stroke="${colorSecondary}" stroke-opacity="${op}" stroke-width="1.2" stroke-linecap="round"/>`;
    })
    .join("\n        ");

  return `<!-- Outer 3D Icosahedron (GPU-composited slow rotation) -->
      <g class="spin-cw">
        ${icoLines}
        ${icoDots}
      </g>
      <!-- Inner 3D Octahedron Nucleus (GPU-composited counter-rotation) -->
      <g class="spin-ccw">
        ${octLines}
      </g>`;
}

function renderTerminal(mode) {
  const isDark = mode === "dark";
  const c = isDark
    ? {
        bg1: "#060B11",
        bg2: "#0B131E",
        chrome: "#0E1723",
        tabBg: "#132030",
        border: "#1E3044",
        divider: "#1A2939",
        title: "#F8FAFC",
        text: "#E2E8F0",
        muted: "#8298AE",
        dim: "#4B6278",
        green: "#34D399",
        cyan: "#38BDF8",
        amber: "#FBBF24",
        purple: "#A78BFA",
        panelBg: "#080E16",
        barTrack: "#132030",
        pillBg: "#0B2920",
        pillText: "#6EE7B7",
      }
    : {
        bg1: "#FFFFFF",
        bg2: "#F8FAFC",
        chrome: "#F1F5F9",
        tabBg: "#FFFFFF",
        border: "#CBD5E1",
        divider: "#E2E8F0",
        title: "#0F172A",
        text: "#1E293B",
        muted: "#475569",
        dim: "#94A3B8",
        green: "#059669",
        cyan: "#0284C7",
        amber: "#B45309",
        purple: "#6D28D9",
        panelBg: "#F8FAFC",
        barTrack: "#E2E8F0",
        pillBg: "#D1FAE5",
        pillText: "#065F46",
      };

  const poly3d = buildGpu3DPolyhedronSvg({
    cx: 142,
    cy: 162,
    scale: 52,
    isDark,
    colorPrimary: c.green,
    colorSecondary: c.cyan,
    colorCore: c.amber,
  });

  const rows = [
    { key: "role", val: "Full-Stack Systems Architect · OSS Toolmaker", color: c.title, bold: true },
    { key: "edu", val: "Computer Science · Nahda University, Egypt", color: c.text },
    { key: "stack", val: "Laravel 13 · Next.js 16 · TypeScript · PostgreSQL · Flutter", color: c.cyan },
    { key: "upstream", val: "Superset ★76k · Sentry ★46k · Symfony ★31k · AngularFire", color: c.amber, bold: true },
    { key: "impact", val: "2,304 contribs/yr · 51 repos · 48 merged PRs · 20 contribs", color: c.green, bold: true },
    { key: "publish", val: "npm (@mohmad-dev/*) · Packagist · MIT Zero-Deps", color: c.purple },
    { key: "shipped", val: "Matrahi 3D · Excellence ERP (79 tests) · Vita · MagicOFit", color: c.text },
  ];

  const rowSvg = rows
    .map((r, i) => {
      const y = 122 + i * 24;
      return `<text x="294" y="${y}" class="mono" font-size="11.5" font-weight="700" fill="${c.green}">${esc(r.key)}</text>
    <text x="366" y="${y}" class="mono" font-size="11.5" fill="${c.dim}">:</text>
    <text x="380" y="${y}" class="mono" font-size="11.5" ${r.bold ? 'font-weight="700"' : ""} fill="${r.color}">${esc(r.val)}</text>`;
    })
    .join("\n    ");

  const gauges = [
    { label: "SYSTEMS & BACKEND", detail: "Laravel 13 · 9-Domain Monoliths", color: c.green, w: 174 },
    { label: "ZERO-DEP CI & OSS", detail: "11 CLIs · 11 Laravel Pkgs", color: c.cyan, w: 170 },
    { label: "MENA / RTL & 3D UI", detail: "Arabic Bidi · Next.js 16 · WebGL", color: c.purple, w: 164 },
  ];

  const gaugeSvg = gauges
    .map((g, i) => {
      const gx = 294 + i * 198;
      return `<text x="${gx}" y="318" class="mono" font-size="9.5" font-weight="700" letter-spacing="0.4" fill="${g.color}">${esc(g.label)}</text>
    <rect x="${gx}" y="326" width="184" height="7" rx="3.5" fill="${c.barTrack}"/>
    <rect x="${gx}" y="326" width="${g.w}" height="7" rx="3.5" fill="${g.color}"/>
    <text x="${gx}" y="348" class="mono" font-size="9.5" fill="${c.muted}">${esc(g.detail)}</text>`;
    })
    .join("\n    ");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 920 392" width="920" height="392" role="img" aria-label="mohmad-dev 3D GPU cyber terminal (${mode})">
  <defs>
    <linearGradient id="tBg_${mode}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${c.bg1}"/>
      <stop offset="100%" stop-color="${c.bg2}"/>
    </linearGradient>
    <radialGradient id="t3dGlow_${mode}" cx="50%" cy="46%" r="52%">
      <stop offset="0%" stop-color="${c.green}" stop-opacity="${isDark ? "0.20" : "0.10"}"/>
      <stop offset="55%" stop-color="${c.cyan}" stop-opacity="${isDark ? "0.08" : "0.04"}"/>
      <stop offset="100%" stop-color="${c.green}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="tBeam_${mode}" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${c.green}" stop-opacity="0"/>
      <stop offset="45%" stop-color="${c.green}" stop-opacity="0.95"/>
      <stop offset="65%" stop-color="${c.cyan}" stop-opacity="0.9"/>
      <stop offset="100%" stop-color="${c.cyan}" stop-opacity="0"/>
    </linearGradient>
    <clipPath id="tClip_${mode}">
      <rect x="1" y="1" width="918" height="390" rx="15"/>
    </clipPath>
    <clipPath id="tPaneClip_${mode}">
      <rect x="22" y="56" width="240" height="314" rx="11"/>
    </clipPath>
  </defs>

  <style>
    .mono { font-family: ui-monospace, 'JetBrains Mono', 'Cascadia Code', 'SFMono-Regular', Menlo, Consolas, monospace; }
    .blink { animation: blink 1.1s steps(1, end) infinite; }
    .spin-cw { transform-origin: 142px 162px; animation: spinCw 24s linear infinite; }
    .spin-ccw { transform-origin: 142px 162px; animation: spinCcw 16s linear infinite; }
    @keyframes blink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
    @keyframes spinCw { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
    @keyframes spinCcw { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
    @media (prefers-reduced-motion: reduce) {
      .blink, .spin-cw, .spin-ccw { animation: none !important; }
    }
  </style>

  <g clip-path="url(#tClip_${mode})">
    <rect x="0" y="0" width="920" height="392" fill="url(#tBg_${mode})"/>
    <rect x="0" y="0" width="920" height="2.5" fill="url(#tBeam_${mode})"/>

    <!-- Sleek Ghostty/Warp Chrome Bar -->
    <rect x="0" y="2.5" width="920" height="38" fill="${c.chrome}"/>
    <line x1="0" y1="40.5" x2="920" y2="40.5" stroke="${c.divider}" stroke-width="1"/>
    <circle cx="22" cy="21" r="5" fill="#FF5F56"/>
    <circle cx="40" cy="21" r="5" fill="#FFBD2E"/>
    <circle cx="58" cy="21" r="5" fill="#27C93F"/>

    <rect x="82" y="9" width="248" height="24" rx="6" fill="${c.tabBg}" stroke="${c.divider}" stroke-width="1"/>
    <circle cx="96" cy="21" r="3.2" fill="${c.green}"/>
    <text x="108" y="25" class="mono" font-size="11" font-weight="600" fill="${c.title}">zsh // mohmad-dev@architect</text>
    <text x="348" y="25" class="mono" font-size="11" fill="${c.muted}">3d-viewport</text>
    <text x="444" y="25" class="mono" font-size="11" fill="${c.dim}">|</text>
    <text x="460" y="25" class="mono" font-size="11" fill="${c.muted}">shipproof:verified</text>

    <rect x="786" y="10" width="114" height="22" rx="11" fill="${c.pillBg}" stroke="${c.green}" stroke-opacity="0.4"/>
    <circle cx="800" cy="21" r="3" fill="${c.green}"/>
    <text x="811" y="24.5" class="mono" font-size="10" font-weight="700" fill="${c.pillText}">git:main ✓</text>

    <!-- LEFT PANE: GPU-SMOOTH 3D HOLOGRAPHIC POLYHEDRON VIEWPORT -->
    <rect x="22" y="56" width="240" height="314" rx="11" fill="${c.panelBg}" stroke="${c.divider}" stroke-width="1"/>
    <g clip-path="url(#tPaneClip_${mode})">
      <rect x="22" y="56" width="240" height="225" fill="url(#t3dGlow_${mode})"/>

      <g stroke="${c.green}" stroke-opacity="${isDark ? "0.14" : "0.12"}" stroke-width="0.9">
        <line x1="22" y1="242" x2="262" y2="242"/>
        <line x1="22" y1="254" x2="262" y2="254"/>
        <line x1="22" y1="270" x2="262" y2="270"/>
        <line x1="142" y1="230" x2="30" y2="282"/>
        <line x1="142" y1="230" x2="86" y2="282"/>
        <line x1="142" y1="230" x2="142" y2="282"/>
        <line x1="142" y1="230" x2="198" y2="282"/>
        <line x1="142" y1="230" x2="254" y2="282"/>
      </g>

      <g stroke="${c.green}" stroke-opacity="0.45" stroke-width="1.2" fill="none">
        <path d="M32 76 V66 H42"/>
        <path d="M242 66 H252 V76"/>
        <path d="M32 248 V258 H42"/>
        <path d="M242 258 H252 V248"/>
      </g>

      <text x="44" y="75" class="mono" font-size="9" font-weight="700" fill="${c.muted}">3D.MESH // ICOSAHEDRON</text>
      <circle cx="142" cy="162" r="66" fill="none" stroke="${c.cyan}" stroke-opacity="0.24" stroke-width="1" stroke-dasharray="4 4"/>
      <circle cx="142" cy="162" r="78" fill="none" stroke="${c.green}" stroke-opacity="0.14" stroke-width="0.9" stroke-dasharray="2 6"/>
      ${poly3d}
      <circle cx="142" cy="162" r="4.2" fill="${c.green}"/>
    </g>

    <line x1="36" y1="286" x2="248" y2="286" stroke="${c.divider}" stroke-width="1"/>
    <text x="142" y="308" text-anchor="middle" class="mono" font-size="13.5" font-weight="700" letter-spacing="1.8" fill="${c.title}">MOHMAD-DEV</text>
    <text x="142" y="325" text-anchor="middle" class="mono" font-size="10" fill="${c.muted}">BENI SUEF · EGYPT</text>
    <rect x="46" y="336" width="192" height="24" rx="12" fill="${c.pillBg}" stroke="${c.green}" stroke-opacity="0.45"/>
    <text x="142" y="352" text-anchor="middle" class="mono" font-size="10.5" font-weight="700" fill="${c.pillText}">2,304 CONTRIBS / YR</text>

    <!-- RIGHT PANE: INTERACTIVE SHELL + ACHIEVEMENTS + GAUGES -->
    <text x="294" y="76" class="mono" font-size="13" font-weight="700" fill="${c.green}">❯</text>
    <text x="310" y="76" class="mono" font-size="13" font-weight="700" fill="${c.title}">mohmad-dev</text>
    <text x="398" y="76" class="mono" font-size="12.5" fill="${c.cyan}">--profile</text>
    <text x="472" y="76" class="mono" font-size="12.5" fill="${c.amber}">--verified</text>
    <text x="556" y="76" class="mono" font-size="12.5" fill="${c.purple}">--3d</text>
    <rect x="596" y="63" width="8.5" height="16" rx="1.5" fill="${c.green}" class="blink"/>
    <text x="892" y="75" text-anchor="end" class="mono" font-size="10" fill="${c.muted}">GraphQL verified</text>
    <line x1="294" y1="90" x2="892" y2="90" stroke="${c.divider}" stroke-width="1" stroke-dasharray="3 3"/>

    ${rowSvg}

    <line x1="294" y1="294" x2="892" y2="294" stroke="${c.divider}" stroke-width="1"/>
    ${gaugeSvg}

    <text x="294" y="370" class="mono" font-size="9.5" fill="${c.dim}">READY // MIT ZERO-DEPS · EVIDENCE OVER ASSERTIONS</text>
    <text x="892" y="370" text-anchor="end" class="mono" font-size="9.5" fill="${c.green}">[ ● 3D GPU MODE ]</text>
  </g>

  <rect x="1" y="1" width="918" height="390" rx="15" fill="none" stroke="${c.border}" stroke-width="1.3"/>
</svg>
`;
}

// === ZERO-LAG 3D ISOMETRIC VECTOR MICRO-SCULPTURES FOR BENTO CARDS ===
function isoArt(id, accent, isDark) {
  const shadeL = isDark ? "#0D1E2E" : "#E2E8F0";
  const shadeR = isDark ? "#13293D" : "#CBD5E1";
  const topFill = accent;
  const stroke = accent;

  switch (id) {
    case "matrahi":
      return `<g transform="translate(344, 26)">
        <polygon points="36,78 72,60 36,42 0,60" fill="${accent}" fill-opacity="0.10" stroke="${stroke}" stroke-opacity="0.45" stroke-width="1"/>
        <polygon points="36,12 52,20 36,28 20,20" fill="${topFill}" fill-opacity="0.88"/>
        <polygon points="20,20 36,28 36,64 20,56" fill="${shadeL}" stroke="${stroke}" stroke-opacity="0.55" stroke-width="0.9"/>
        <polygon points="52,20 36,28 36,64 52,56" fill="${shadeR}" stroke="${stroke}" stroke-opacity="0.55" stroke-width="0.9"/>
        <polygon points="22,36 34,42 22,48 10,42" fill="${topFill}" fill-opacity="0.65"/>
        <polygon points="10,42 22,48 22,68 10,62" fill="${shadeL}" stroke="${stroke}" stroke-opacity="0.55" stroke-width="0.9"/>
        <polygon points="34,42 22,48 22,68 34,62" fill="${shadeR}" stroke="${stroke}" stroke-opacity="0.55" stroke-width="0.9"/>
        <polygon points="50,30 62,36 50,42 38,36" fill="${topFill}" fill-opacity="0.78"/>
        <polygon points="38,36 50,42 50,68 38,62" fill="${shadeL}" stroke="${stroke}" stroke-opacity="0.55" stroke-width="0.9"/>
        <polygon points="62,36 50,42 50,68 62,62" fill="${shadeR}" stroke="${stroke}" stroke-opacity="0.55" stroke-width="0.9"/>
        <circle cx="36" cy="5" r="3.4" fill="${accent}"/>
      </g>`;

    case "excellence":
      return `<g transform="translate(344, 26)">
        <polygon points="36,44 62,56 36,68 10,56" fill="${accent}" fill-opacity="0.22" stroke="${stroke}" stroke-width="1"/>
        <polygon points="10,56 36,68 36,80 10,68" fill="${shadeL}" stroke="${stroke}" stroke-opacity="0.6" stroke-width="0.9"/>
        <polygon points="62,56 36,68 36,80 62,68" fill="${shadeR}" stroke="${stroke}" stroke-opacity="0.6" stroke-width="0.9"/>
        <polygon points="36,26 62,38 36,50 10,38" fill="${accent}" fill-opacity="0.38" stroke="${stroke}" stroke-width="1"/>
        <polygon points="10,38 36,50 36,60 10,48" fill="${shadeL}" stroke="${stroke}" stroke-opacity="0.65" stroke-width="0.9"/>
        <polygon points="62,38 36,50 36,60 62,48" fill="${shadeR}" stroke="${stroke}" stroke-opacity="0.65" stroke-width="0.9"/>
        <polygon points="36,8 62,20 36,32 10,20" fill="${topFill}" fill-opacity="0.85" stroke="${stroke}" stroke-width="1"/>
        <polygon points="10,20 36,32 36,42 10,30" fill="${shadeL}" stroke="${stroke}" stroke-opacity="0.7" stroke-width="0.9"/>
        <polygon points="62,20 36,32 36,42 62,30" fill="${shadeR}" stroke="${stroke}" stroke-opacity="0.7" stroke-width="0.9"/>
      </g>`;

    case "egypt-id":
      return `<g transform="translate(344, 24)">
        <polygon points="36,6 66,26 56,66 36,78 16,66 6,26" fill="${accent}" fill-opacity="0.12" stroke="${stroke}" stroke-opacity="0.65" stroke-width="1.2"/>
        <polygon points="36,6 66,26 36,42 6,26" fill="${topFill}" fill-opacity="0.45"/>
        <polygon points="6,26 36,42 36,78 16,66" fill="${shadeL}" stroke="${stroke}" stroke-opacity="0.6" stroke-width="0.9"/>
        <polygon points="66,26 36,42 36,78 56,66" fill="${shadeR}" stroke="${stroke}" stroke-opacity="0.6" stroke-width="0.9"/>
        <polygon points="36,24 48,34 36,52 24,34" fill="${accent}" fill-opacity="0.92"/>
        <circle cx="36" cy="36" r="3" fill="#FFFFFF"/>
      </g>`;

    case "ci-suite":
      return `<g transform="translate(344, 24)">
        <ellipse cx="36" cy="44" rx="34" ry="14" fill="none" stroke="${accent}" stroke-opacity="0.55" stroke-width="1.2" stroke-dasharray="6 4"/>
        <polygon points="36,16 58,28 36,40 14,28" fill="${topFill}" fill-opacity="0.82" stroke="${stroke}" stroke-width="1"/>
        <polygon points="14,28 36,40 36,64 14,52" fill="${shadeL}" stroke="${stroke}" stroke-opacity="0.65" stroke-width="1"/>
        <polygon points="58,28 36,40 36,64 58,52" fill="${shadeR}" stroke="${stroke}" stroke-opacity="0.65" stroke-width="1"/>
        <path d="M29 44 L34 49 L45 37" fill="none" stroke="${accent}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
      </g>`;

    case "vita-magicofit":
      return `<g transform="translate(344, 24)">
        <polygon points="36,6 60,38 36,72 12,38" fill="${accent}" fill-opacity="0.16" stroke="${stroke}" stroke-width="1.2"/>
        <polygon points="36,6 60,38 36,38" fill="${topFill}" fill-opacity="0.72"/>
        <polygon points="36,6 12,38 36,38" fill="${topFill}" fill-opacity="0.35"/>
        <polygon points="12,38 36,38 36,72" fill="${shadeL}" stroke="${stroke}" stroke-opacity="0.6" stroke-width="0.9"/>
        <polygon points="60,38 36,38 36,72" fill="${shadeR}" stroke="${stroke}" stroke-opacity="0.6" stroke-width="0.9"/>
        <circle cx="36" cy="38" r="5" fill="${accent}"/>
      </g>`;

    case "rd-lab":
    default:
      return `<g transform="translate(344, 24)">
        <circle cx="36" cy="40" r="30" fill="none" stroke="${accent}" stroke-opacity="0.28" stroke-width="1" stroke-dasharray="3 4"/>
        <polygon points="36,10 62,40 36,70 10,40" fill="none" stroke="${stroke}" stroke-width="1.3"/>
        <line x1="10" y1="40" x2="62" y2="40" stroke="${stroke}" stroke-opacity="0.6" stroke-width="1"/>
        <line x1="36" y1="10" x2="36" y2="70" stroke="${stroke}" stroke-opacity="0.6" stroke-width="1"/>
        <polygon points="36,22 50,40 36,58 22,40" fill="${accent}" fill-opacity="0.45" stroke="${stroke}" stroke-width="1"/>
        <circle cx="36" cy="10" r="3" fill="${accent}"/>
        <circle cx="62" cy="40" r="3" fill="${accent}"/>
        <circle cx="10" cy="40" r="3" fill="${accent}"/>
        <circle cx="36" cy="70" r="3" fill="${accent}"/>
        <circle cx="36" cy="40" r="4.2" fill="#FFFFFF"/>
      </g>`;
  }
}

const CARDS = [
  { id: "matrahi", tag: "PRODUCTION · LIVE", accentDark: "#34D399", accentLight: "#059669", title: "Matrahi Real Estate", line1: "9-domain Laravel 13 modular monolith & 3D", line2: "MapLibre spatial discovery + Flutter app.", stack: "Laravel 13 · PostgreSQL · 3D MapLibre · Flutter", metric: "matrahi.co190.com ↗" },
  { id: "excellence", tag: "PRODUCTION · 79 TESTS", accentDark: "#38BDF8", accentLight: "#0284C7", title: "Excellence CRM & ERP", line1: "Full business operations CRM/ERP showcase", line2: "verified by 79 PHPUnit tests (323 asserts).", stack: "Laravel 13 · Filament 5.7 · PostgreSQL · PHPUnit", metric: "Live Admin Demo ↗" },
  { id: "egypt-id", tag: "OSS · 20 CONTRIBUTORS", accentDark: "#FBBF24", accentLight: "#B45309", title: "egypt-id-js v1.28.0", line1: "Zero-dep 14-digit Egyptian National ID", line2: "parser & redactor — 20 external PRs merged.", stack: "TypeScript · Zero-Deps · Vitest · npm", metric: "22 Forks · npm ↗" },
  { id: "ci-suite", tag: "CI SAFETY · SARIF", accentDark: "#A78BFA", accentLight: "#6D28D9", title: "ShipProof & RTLGuard", line1: "Zero-dep pre-ship SHA-256 release gate +", line2: "RTL, bidi, env & migration safety CLIs.", stack: "TypeScript CLI · GitHub Actions · SARIF · npm", metric: "11 CLI Tools · npm ↗" },
  { id: "vita-magicofit", tag: "SAAS & COMMERCE", accentDark: "#FB7185", accentLight: "#E11D48", title: "Vita Clinic & MagicOFit", line1: "Multi-tenant AES-256 clinic SaaS (Next 15)", line2: "& headless bilingual Medusa v2 storefront.", stack: "Next.js 15/16 · Drizzle · Medusa v2 · Redis", metric: "magicofit.shop ↗" },
  { id: "rd-lab", tag: "AI · APPSEC · EDGE", accentDark: "#2DD4BF", accentLight: "#0D9488", title: "ACER · Z.A.C.K. · ACR", line1: "Autonomous OWASP security agent, YOLOv8", line2: "ESP32 edge tracker & MCP compatibility hub.", stack: "Python · FastAPI · Ollama · LangGraph · ESP32", metric: "Explore R&D Lab ↗" },
];

function renderCard(card, mode) {
  const isDark = mode === "dark";
  const accent = isDark ? card.accentDark : card.accentLight;
  const bg = isDark ? "#080E16" : "#FFFFFF";
  const bg2 = isDark ? "#0E1824" : "#F8FAFC";
  const border = isDark ? "#1E3044" : "#CBD5E1";
  const title = isDark ? "#F8FAFC" : "#0F172A";
  const body = isDark ? "#CBD5E1" : "#334155";
  const muted = isDark ? "#8298AE" : "#64748B";
  const divider = isDark ? "#1A2939" : "#E2E8F0";

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 442 174" width="442" height="174" role="img" aria-label="${esc(card.title)}">
  <defs>
    <linearGradient id="cbg_${card.id}_${mode}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${bg}"/>
      <stop offset="100%" stop-color="${bg2}"/>
    </linearGradient>
    <radialGradient id="cglow_${card.id}_${mode}" cx="86%" cy="38%" r="40%">
      <stop offset="0%" stop-color="${accent}" stop-opacity="${isDark ? "0.18" : "0.10"}"/>
      <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="cclip_${card.id}_${mode}">
      <rect x="1" y="1" width="440" height="172" rx="13"/>
    </clipPath>
  </defs>
  <style>
    .sans { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; }
    .mono { font-family: ui-monospace, 'JetBrains Mono', 'Cascadia Code', Menlo, Consolas, monospace; }
  </style>
  <g clip-path="url(#cclip_${card.id}_${mode})">
    <rect x="0" y="0" width="442" height="174" fill="url(#cbg_${card.id}_${mode})"/>
    <rect x="0" y="0" width="442" height="174" fill="url(#cglow_${card.id}_${mode})"/>
    <rect x="0" y="0" width="442" height="3" fill="${accent}"/>

    <circle cx="24" cy="28" r="3.6" fill="${accent}"/>
    <text x="35" y="32" class="mono" font-size="10.5" font-weight="700" letter-spacing="0.6" fill="${accent}">${esc(card.tag)}</text>

    ${isoArt(card.id, accent, isDark)}

    <text x="22" y="66" class="sans" font-size="19.5" font-weight="700" fill="${title}">${esc(card.title)}</text>
    <text x="22" y="92" class="sans" font-size="12.5" fill="${body}">${esc(card.line1)}</text>
    <text x="22" y="111" class="sans" font-size="12.5" fill="${body}">${esc(card.line2)}</text>

    <line x1="22" y1="132" x2="420" y2="132" stroke="${divider}" stroke-width="1"/>
    <text x="22" y="154" class="mono" font-size="10" fill="${muted}">${esc(card.stack)}</text>
    <text x="420" y="154" text-anchor="end" class="mono" font-size="10" font-weight="700" fill="${accent}">${esc(card.metric)}</text>
  </g>
  <rect x="1" y="1" width="440" height="172" rx="13" fill="none" stroke="${border}" stroke-width="1.2"/>
</svg>
`;
}

writeFileSync(`${assetsDir}/terminal-dark.svg`, renderTerminal("dark"), "utf8");
writeFileSync(`${assetsDir}/terminal-light.svg`, renderTerminal("light"), "utf8");

for (const card of CARDS) {
  writeFileSync(`${cardsDir}/${card.id}-dark.svg`, renderCard(card, "dark"), "utf8");
  writeFileSync(`${cardsDir}/${card.id}-light.svg`, renderCard(card, "light"), "utf8");
}

console.log("Generated zero-lag GPU 3D terminal + 12 zero-lag 3D isometric Bento cards.");

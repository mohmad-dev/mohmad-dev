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

// === TRUE 3D POLYHEDRON PROJECTION MATH FOR 60FPS PURE-SVG SMIL ANIMATION ===
function build3DPolyhedronSvg({ cx, cy, scale, isDark, colorPrimary, colorSecondary, colorCore }) {
  // Unit Icosahedron vertices (12 vertices, 30 edges)
  const phi = (1 + Math.sqrt(5)) / 2;
  const rawIco = [
    [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
    [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
    [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1],
  ].map(([x, y, z]) => {
    const len = Math.hypot(x, y, z);
    return [x / len, y / len, z / len];
  });

  // Connect pairs at minimum icosahedron edge distance (~1.0515 on unit sphere)
  const icoEdges = [];
  for (let i = 0; i < rawIco.length; i++) {
    for (let j = i + 1; j < rawIco.length; j++) {
      const d = Math.hypot(
        rawIco[i][0] - rawIco[j][0],
        rawIco[i][1] - rawIco[j][1],
        rawIco[i][2] - rawIco[j][2]
      );
      if (d < 1.15) icoEdges.push([i, j]);
    }
  }

  // Inner counter-rotating Octahedron (6 vertices, 12 edges)
  const rIn = 0.52;
  const rawOct = [
    [rIn, 0, 0], [-rIn, 0, 0],
    [0, rIn, 0], [0, -rIn, 0],
    [0, 0, rIn], [0, 0, -rIn],
  ];
  const octEdges = [
    [0, 2], [0, 3], [0, 4], [0, 5],
    [1, 2], [1, 3], [1, 4], [1, 5],
    [2, 4], [4, 3], [3, 5], [5, 2],
  ];

  const STEPS = 36; // 37 keyframes (0..36, where 36 === 0 for exact seamless loop)
  const FOV = 3.4;

  function project(v, rx, ry, rz) {
    let [x, y, z] = v;
    // Rotate X
    const cy1 = Math.cos(rx), sy1 = Math.sin(rx);
    [y, z] = [y * cy1 - z * sy1, y * sy1 + z * cy1];
    // Rotate Y
    const cy2 = Math.cos(ry), sy2 = Math.sin(ry);
    [x, z] = [x * cy2 + z * sy2, -x * sy2 + z * cy2];
    // Rotate Z
    const cy3 = Math.cos(rz), sy3 = Math.sin(rz);
    [x, y] = [x * cy3 - y * sy3, x * sy3 + y * cy3];

    const persp = FOV / (FOV - z);
    const sx = cx + x * scale * persp;
    const sy = cy - y * scale * persp;
    // Depth factor [0.22..1.0] for atmospheric front/back separation
    const depth = Math.max(0.18, Math.min(1.0, (z + 1.25) / 2.35));
    return { x: sx, y: sy, z, depth };
  }

  // Precompute all frames for icosahedron & octahedron
  const icoFrames = [];
  const octFrames = [];
  for (let s = 0; s <= STEPS; s++) {
    const t = s / STEPS;
    const a = t * Math.PI * 2;
    const rx = 0.42 + Math.sin(a) * 0.28;
    const ry = a;
    const rz = Math.cos(a) * 0.18;
    icoFrames.push(rawIco.map((v) => project(v, rx, ry, rz)));

    const orx = -0.35 + Math.cos(a) * 0.35;
    const ory = -a * 2;
    const orz = a;
    octFrames.push(rawOct.map((v) => project(v, orx, ory, orz)));
  }

  const fmt = (n) => n.toFixed(1);
  const dur = "10s";

  const icoLinesSvg = icoEdges
    .map(([a, b]) => {
      const x1v = icoFrames.map((f) => fmt(f[a].x)).join(";");
      const y1v = icoFrames.map((f) => fmt(f[a].y)).join(";");
      const x2v = icoFrames.map((f) => fmt(f[b].x)).join(";");
      const y2v = icoFrames.map((f) => fmt(f[b].y)).join(";");
      const opv = icoFrames
        .map((f) => (((f[a].depth + f[b].depth) / 2) * (isDark ? 0.92 : 0.85)).toFixed(2))
        .join(";");
      const f0 = icoFrames[0];
      return `<line x1="${fmt(f0[a].x)}" y1="${fmt(f0[a].y)}" x2="${fmt(f0[b].x)}" y2="${fmt(f0[b].y)}" stroke="${colorPrimary}" stroke-width="1.35" stroke-linecap="round">
        <animate attributeName="x1" values="${x1v}" dur="${dur}" repeatCount="indefinite"/>
        <animate attributeName="y1" values="${y1v}" dur="${dur}" repeatCount="indefinite"/>
        <animate attributeName="x2" values="${x2v}" dur="${dur}" repeatCount="indefinite"/>
        <animate attributeName="y2" values="${y2v}" dur="${dur}" repeatCount="indefinite"/>
        <animate attributeName="stroke-opacity" values="${opv}" dur="${dur}" repeatCount="indefinite"/>
      </line>`;
    })
    .join("\n      ");

  const octLinesSvg = octEdges
    .map(([a, b]) => {
      const x1v = octFrames.map((f) => fmt(f[a].x)).join(";");
      const y1v = octFrames.map((f) => fmt(f[a].y)).join(";");
      const x2v = octFrames.map((f) => fmt(f[b].x)).join(";");
      const y2v = octFrames.map((f) => fmt(f[b].y)).join(";");
      const opv = octFrames
        .map((f) => (((f[a].depth + f[b].depth) / 2) * 0.9).toFixed(2))
        .join(";");
      const f0 = octFrames[0];
      return `<line x1="${fmt(f0[a].x)}" y1="${fmt(f0[a].y)}" x2="${fmt(f0[b].x)}" y2="${fmt(f0[b].y)}" stroke="${colorSecondary}" stroke-width="1.2" stroke-linecap="round">
        <animate attributeName="x1" values="${x1v}" dur="${dur}" repeatCount="indefinite"/>
        <animate attributeName="y1" values="${y1v}" dur="${dur}" repeatCount="indefinite"/>
        <animate attributeName="x2" values="${x2v}" dur="${dur}" repeatCount="indefinite"/>
        <animate attributeName="y2" values="${y2v}" dur="${dur}" repeatCount="indefinite"/>
        <animate attributeName="stroke-opacity" values="${opv}" dur="${dur}" repeatCount="indefinite"/>
      </line>`;
    })
    .join("\n      ");

  const icoDotsSvg = rawIco
    .map((_, idx) => {
      const cxv = icoFrames.map((f) => fmt(f[idx].x)).join(";");
      const cyv = icoFrames.map((f) => fmt(f[idx].y)).join(";");
      const rv = icoFrames.map((f) => (1.5 + f[idx].depth * 2.1).toFixed(1)).join(";");
      const opv = icoFrames.map((f) => Math.min(1, f[idx].depth + 0.12).toFixed(2)).join(";");
      const f0 = icoFrames[0][idx];
      const dotColor = idx % 4 === 0 ? colorCore : (idx % 2 === 0 ? colorPrimary : colorSecondary);
      return `<circle cx="${fmt(f0.x)}" cy="${fmt(f0.y)}" r="2.6" fill="${dotColor}">
        <animate attributeName="cx" values="${cxv}" dur="${dur}" repeatCount="indefinite"/>
        <animate attributeName="cy" values="${cyv}" dur="${dur}" repeatCount="indefinite"/>
        <animate attributeName="r" values="${rv}" dur="${dur}" repeatCount="indefinite"/>
        <animate attributeName="fill-opacity" values="${opv}" dur="${dur}" repeatCount="indefinite"/>
      </circle>`;
    })
    .join("\n      ");

  return `${octLinesSvg}\n      ${icoLinesSvg}\n      ${icoDotsSvg}`;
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
        accent: "#34D399",
        divider: "#1A2939",
        title: "#F8FAFC",
        text: "#E2E8F0",
        muted: "#8298AE",
        dim: "#4B6278",
        green: "#34D399",
        cyan: "#38BDF8",
        amber: "#FBBF24",
        purple: "#A78BFA",
        rose: "#FB7185",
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
        accent: "#059669",
        divider: "#E2E8F0",
        title: "#0F172A",
        text: "#1E293B",
        muted: "#475569",
        dim: "#94A3B8",
        green: "#059669",
        cyan: "#0284C7",
        amber: "#B45309",
        purple: "#6D28D9",
        rose: "#E11D48",
        panelBg: "#F8FAFC",
        barTrack: "#E2E8F0",
        pillBg: "#D1FAE5",
        pillText: "#065F46",
      };

  const poly3d = build3DPolyhedronSvg({
    cx: 142,
    cy: 162,
    scale: 54,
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
    { key: "impact", val: "2,301 contribs/yr · 51 repos · 48 merged PRs · 20 contribs", color: c.green, bold: true },
    { key: "publish", val: "npm (@mohmad-dev/*) · Packagist · MIT Zero-Deps", color: c.purple },
    { key: "shipped", val: "Matrahi 3D · Excellence ERP (79 tests) · Vita · MagicOFit", color: c.text },
  ];

  const rowSvg = rows
    .map((r, i) => {
      const y = 122 + i * 24;
      return `<g class="row-in" style="animation-delay:${(0.12 + i * 0.09).toFixed(2)}s">
      <text x="294" y="${y}" class="mono" font-size="11.5" font-weight="700" fill="${c.green}">${esc(r.key)}</text>
      <text x="366" y="${y}" class="mono" font-size="11.5" fill="${c.dim}">:</text>
      <text x="380" y="${y}" class="mono" font-size="11.5" ${r.bold ? 'font-weight="700"' : ""} fill="${r.color}">${esc(r.val)}</text>
    </g>`;
    })
    .join("\n    ");

  const gauges = [
    { label: "SYSTEMS & BACKEND", detail: "Laravel 13 · 9-Domain Monoliths", pct: 95, color: c.green, w: 174 },
    { label: "ZERO-DEP CI & OSS", detail: "11 CLIs · 11 Laravel Pkgs", pct: 93, color: c.cyan, w: 170 },
    { label: "MENA / RTL & 3D UI", detail: "Arabic Bidi · Next.js 16 · WebGL", pct: 91, color: c.purple, w: 164 },
  ];

  const gaugeSvg = gauges
    .map((g, i) => {
      const gx = 294 + i * 198;
      return `<g>
      <text x="${gx}" y="318" class="mono" font-size="9.5" font-weight="700" letter-spacing="0.4" fill="${g.color}">${esc(g.label)}</text>
      <rect x="${gx}" y="326" width="184" height="7" rx="3.5" fill="${c.barTrack}"/>
      <rect x="${gx}" y="326" width="${g.w}" height="7" rx="3.5" fill="${g.color}" class="bar-grow" style="animation-delay:${(0.5 + i * 0.14).toFixed(2)}s"/>
      <text x="${gx}" y="348" class="mono" font-size="9.5" fill="${c.muted}">${esc(g.detail)}</text>
    </g>`;
    })
    .join("\n    ");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 920 392" width="920" height="392" role="img" aria-label="mohmad-dev 3D animated cyber terminal (${mode})">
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
    <linearGradient id="tSheen_${mode}" x1="0%" y1="0%" x2="100%" y2="25%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="${isDark ? "0.045" : "0.18"}"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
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
    .blink { animation: blink 1.05s steps(1, end) infinite; }
    .pulse { animation: pulse 2.2s ease-in-out infinite; }
    .sheen { animation: sheen 7.5s ease-in-out infinite; }
    .row-in { opacity: 0; animation: fadeIn 0.45s ease-out forwards; }
    .bar-grow { transform-box: fill-box; transform-origin: left center; animation: barIn 0.9s cubic-bezier(0.22, 1, 0.36, 1) both; }
    @keyframes blink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
    @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(3px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes barIn { from { transform: scaleX(0.08); opacity: 0.4; } to { transform: scaleX(1); opacity: 1; } }
    @keyframes sheen { 0% { transform: translateX(-950px); } 40%, 100% { transform: translateX(950px); } }
    @media (prefers-reduced-motion: reduce) {
      .blink, .pulse, .sheen, .row-in, .bar-grow { animation: none !important; opacity: 1 !important; transform: none !important; }
    }
  </style>

  <g clip-path="url(#tClip_${mode})">
    <rect x="0" y="0" width="920" height="392" fill="url(#tBg_${mode})"/>

    <!-- Top Animated Luminous Edge Beam -->
    <rect x="0" y="0" width="920" height="2.5" fill="url(#tBeam_${mode})"/>

    <!-- Sleek Ghostty/Warp Beveled Chrome Bar -->
    <rect x="0" y="2.5" width="920" height="38" fill="${c.chrome}"/>
    <line x1="0" y1="40.5" x2="920" y2="40.5" stroke="${c.divider}" stroke-width="1"/>
    <circle cx="22" cy="21" r="5" fill="#FF5F56"/>
    <circle cx="40" cy="21" r="5" fill="#FFBD2E"/>
    <circle cx="58" cy="21" r="5" fill="#27C93F"/>

    <!-- Active Terminal Tab Pill -->
    <rect x="82" y="9" width="248" height="24" rx="6" fill="${c.tabBg}" stroke="${c.divider}" stroke-width="1"/>
    <circle cx="96" cy="21" r="3.2" fill="${c.green}" class="pulse"/>
    <text x="108" y="25" class="mono" font-size="11" font-weight="600" fill="${c.title}">zsh // mohmad-dev@architect</text>

    <!-- Inactive Second Tab -->
    <text x="348" y="25" class="mono" font-size="11" fill="${c.muted}">3d-viewport</text>
    <text x="444" y="25" class="mono" font-size="11" fill="${c.dim}">|</text>
    <text x="460" y="25" class="mono" font-size="11" fill="${c.muted}">shipproof:verified</text>

    <!-- Right Live Status Pill -->
    <rect x="786" y="10" width="114" height="22" rx="11" fill="${c.pillBg}" stroke="${c.green}" stroke-opacity="0.4"/>
    <circle cx="800" cy="21" r="3" fill="${c.green}" class="pulse"/>
    <text x="811" y="24.5" class="mono" font-size="10" font-weight="700" fill="${c.pillText}">git:main ✓</text>

    <!-- === LEFT PANE: LIVE 3D ROTATING POLYHEDRON HUD VIEWPORT === -->
    <rect x="22" y="56" width="240" height="314" rx="11" fill="${c.panelBg}" stroke="${c.divider}" stroke-width="1"/>
    <g clip-path="url(#tPaneClip_${mode})">
      <rect x="22" y="56" width="240" height="225" fill="url(#t3dGlow_${mode})"/>

      <!-- 3D Perspective Vanishing Floor Grid inside Viewport -->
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

      <!-- Subtle HUD Corner Reticles -->
      <g stroke="${c.green}" stroke-opacity="0.45" stroke-width="1.2" fill="none">
        <path d="M32 76 V66 H42"/>
        <path d="M242 66 H252 V76"/>
        <path d="M32 248 V258 H42"/>
        <path d="M242 258 H252 V248"/>
      </g>

      <!-- Top Viewport Tag -->
      <text x="44" y="75" class="mono" font-size="9" font-weight="700" fill="${c.muted}">3D.MESH // ICOSAHEDRON</text>

      <!-- Expanding Pulse Halo behind 3D Crystal -->
      <circle cx="142" cy="162" r="64" fill="none" stroke="${c.cyan}" stroke-opacity="0.22" stroke-width="1" stroke-dasharray="4 4">
        <animateTransform attributeName="transform" type="rotate" from="0 142 162" to="360 142 162" dur="18s" repeatCount="indefinite"/>
      </circle>
      <circle cx="142" cy="162" r="76" fill="none" stroke="${c.green}" stroke-opacity="0.14" stroke-width="0.9" stroke-dasharray="2 6">
        <animateTransform attributeName="transform" type="rotate" from="360 142 162" to="0 142 162" dur="24s" repeatCount="indefinite"/>
      </circle>

      <!-- TRUE MATHEMATICAL 3D ROTATING POLYHEDRON + COUNTER-ROTATING INNER CORE -->
      ${poly3d}

      <!-- Glowing Nucleus Dot -->
      <circle cx="142" cy="162" r="4.5" fill="${c.green}">
        <animate attributeName="r" values="3.5;5.8;3.5" dur="2.8s" repeatCount="indefinite"/>
        <animate attributeName="fill-opacity" values="0.9;0.45;0.9" dur="2.8s" repeatCount="indefinite"/>
      </circle>
    </g>

    <!-- Bottom Nameplate in Left Pane -->
    <line x1="36" y1="286" x2="248" y2="286" stroke="${c.divider}" stroke-width="1"/>
    <text x="142" y="308" text-anchor="middle" class="mono" font-size="13.5" font-weight="700" letter-spacing="1.8" fill="${c.title}">MOHMAD-DEV</text>
    <text x="142" y="325" text-anchor="middle" class="mono" font-size="10" fill="${c.muted}">BENI SUEF · EGYPT</text>
    <rect x="46" y="336" width="192" height="24" rx="12" fill="${c.pillBg}" stroke="${c.green}" stroke-opacity="0.45"/>
    <text x="142" y="352" text-anchor="middle" class="mono" font-size="10.5" font-weight="700" fill="${c.pillText}">2,301 CONTRIBS / YR</text>

    <!-- === RIGHT PANE: INTERACTIVE SHELL + ACHIEVEMENTS + ANIMATED GAUGES === -->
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

    <!-- Subtle Status Footer -->
    <text x="294" y="370" class="mono" font-size="9.5" fill="${c.dim}">READY // MIT ZERO-DEPS · EVIDENCE OVER ASSERTIONS</text>
    <text x="892" y="370" text-anchor="end" class="mono" font-size="9.5" fill="${c.green}">[ ● 3D ENGINE ACTIVE ]</text>

    <!-- Diagonal Holographic Glass Sheen Sweep -->
    <polygon points="0,0 180,0 90,392 -90,392" fill="url(#tSheen_${mode})" class="sheen"/>
  </g>

  <rect x="1" y="1" width="918" height="390" rx="15" fill="none" stroke="${c.border}" stroke-width="1.3"/>
</svg>
`;
}

// === CUSTOM 3D ISOMETRIC VECTOR MICRO-SCULPTURES FOR EACH BENTO CARD ===
function isoArt(id, accent, isDark) {
  const shadeL = isDark ? "#0D1E2E" : "#E2E8F0";
  const shadeR = isDark ? "#13293D" : "#CBD5E1";
  const topFill = accent;
  const stroke = accent;

  switch (id) {
    case "matrahi":
      // 3D Isometric Glass Skyline Towers + Floating Map Beacon
      return `<g transform="translate(344, 30)" class="float3d">
        <!-- Base isometric map grid diamond -->
        <polygon points="36,78 72,60 36,42 0,60" fill="${accent}" fill-opacity="0.10" stroke="${stroke}" stroke-opacity="0.45" stroke-width="1"/>
        <!-- Back tall tower -->
        <polygon points="36,12 52,20 36,28 20,20" fill="${topFill}" fill-opacity="0.88"/>
        <polygon points="20,20 36,28 36,64 20,56" fill="${shadeL}" stroke="${stroke}" stroke-opacity="0.55" stroke-width="0.9"/>
        <polygon points="52,20 36,28 36,64 52,56" fill="${shadeR}" stroke="${stroke}" stroke-opacity="0.55" stroke-width="0.9"/>
        <!-- Front-left medium tower -->
        <polygon points="22,36 34,42 22,48 10,42" fill="${topFill}" fill-opacity="0.65"/>
        <polygon points="10,42 22,48 22,68 10,62" fill="${shadeL}" stroke="${stroke}" stroke-opacity="0.55" stroke-width="0.9"/>
        <polygon points="34,42 22,48 22,68 34,62" fill="${shadeR}" stroke="${stroke}" stroke-opacity="0.55" stroke-width="0.9"/>
        <!-- Front-right sleek tower -->
        <polygon points="50,30 62,36 50,42 38,36" fill="${topFill}" fill-opacity="0.78"/>
        <polygon points="38,36 50,42 50,68 38,62" fill="${shadeL}" stroke="${stroke}" stroke-opacity="0.55" stroke-width="0.9"/>
        <polygon points="62,36 50,42 50,68 62,62" fill="${shadeR}" stroke="${stroke}" stroke-opacity="0.55" stroke-width="0.9"/>
        <!-- Pulsing floating beacon -->
        <circle cx="36" cy="5" r="3.2" fill="${accent}" class="pulse"/>
      </g>`;

    case "excellence":
      // 3D Isometric Stacked Modular ERP Cubes
      return `<g transform="translate(344, 30)" class="float3d">
        <!-- Bottom cube -->
        <polygon points="36,44 62,56 36,68 10,56" fill="${accent}" fill-opacity="0.22" stroke="${stroke}" stroke-width="1"/>
        <polygon points="10,56 36,68 36,80 10,68" fill="${shadeL}" stroke="${stroke}" stroke-opacity="0.6" stroke-width="0.9"/>
        <polygon points="62,56 36,68 36,80 62,68" fill="${shadeR}" stroke="${stroke}" stroke-opacity="0.6" stroke-width="0.9"/>
        <!-- Middle cube -->
        <polygon points="36,26 62,38 36,50 10,38" fill="${accent}" fill-opacity="0.38" stroke="${stroke}" stroke-width="1"/>
        <polygon points="10,38 36,50 36,60 10,48" fill="${shadeL}" stroke="${stroke}" stroke-opacity="0.65" stroke-width="0.9"/>
        <polygon points="62,38 36,50 36,60 62,48" fill="${shadeR}" stroke="${stroke}" stroke-opacity="0.65" stroke-width="0.9"/>
        <!-- Top lit cube -->
        <polygon points="36,8 62,20 36,32 10,20" fill="${topFill}" fill-opacity="0.85" stroke="${stroke}" stroke-width="1"/>
        <polygon points="10,20 36,32 36,42 10,30" fill="${shadeL}" stroke="${stroke}" stroke-opacity="0.7" stroke-width="0.9"/>
        <polygon points="62,20 36,32 36,42 62,30" fill="${shadeR}" stroke="${stroke}" stroke-opacity="0.7" stroke-width="0.9"/>
      </g>`;

    case "egypt-id":
      // 3D Isometric Crystal Identity Prism + Golden Core
      return `<g transform="translate(344, 28)" class="float3d">
        <polygon points="36,6 66,26 56,66 36,78 16,66 6,26" fill="${accent}" fill-opacity="0.12" stroke="${stroke}" stroke-opacity="0.65" stroke-width="1.2"/>
        <polygon points="36,6 66,26 36,42 6,26" fill="${topFill}" fill-opacity="0.45"/>
        <polygon points="6,26 36,42 36,78 16,66" fill="${shadeL}" stroke="${stroke}" stroke-opacity="0.6" stroke-width="0.9"/>
        <polygon points="66,26 36,42 36,78 56,66" fill="${shadeR}" stroke="${stroke}" stroke-opacity="0.6" stroke-width="0.9"/>
        <polygon points="36,24 48,34 36,52 24,34" fill="${accent}" fill-opacity="0.92"/>
        <circle cx="36" cy="36" r="3" fill="#FFFFFF" class="pulse"/>
      </g>`;

    case "ci-suite":
      // 3D Isometric Cryptographic Vault Cube + Orbiting Verification Ring
      return `<g transform="translate(344, 28)" class="float3d">
        <ellipse cx="36" cy="44" rx="34" ry="14" fill="none" stroke="${accent}" stroke-opacity="0.55" stroke-width="1.2" stroke-dasharray="6 4"/>
        <polygon points="36,16 58,28 36,40 14,28" fill="${topFill}" fill-opacity="0.82" stroke="${stroke}" stroke-width="1"/>
        <polygon points="14,28 36,40 36,64 14,52" fill="${shadeL}" stroke="${stroke}" stroke-opacity="0.65" stroke-width="1"/>
        <polygon points="58,28 36,40 36,64 58,52" fill="${shadeR}" stroke="${stroke}" stroke-opacity="0.65" stroke-width="1"/>
        <path d="M29 44 L34 49 L45 37" fill="none" stroke="${accent}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
      </g>`;

    case "vita-magicofit":
      // 3D Isometric Twin Faceted Diamond + Orbit Ring
      return `<g transform="translate(344, 28)" class="float3d">
        <polygon points="36,6 60,38 36,72 12,38" fill="${accent}" fill-opacity="0.16" stroke="${stroke}" stroke-width="1.2"/>
        <polygon points="36,6 60,38 36,38" fill="${topFill}" fill-opacity="0.72"/>
        <polygon points="36,6 12,38 36,38" fill="${topFill}" fill-opacity="0.35"/>
        <polygon points="12,38 36,38 36,72" fill="${shadeL}" stroke="${stroke}" stroke-opacity="0.6" stroke-width="0.9"/>
        <polygon points="60,38 36,38 36,72" fill="${shadeR}" stroke="${stroke}" stroke-opacity="0.6" stroke-width="0.9"/>
        <circle cx="36" cy="38" r="5" fill="${accent}" class="pulse"/>
      </g>`;

    case "rd-lab":
    default:
      // 3D Isometric Neural Octahedron + Radar Orbit
      return `<g transform="translate(344, 28)" class="float3d">
        <circle cx="36" cy="40" r="30" fill="none" stroke="${accent}" stroke-opacity="0.28" stroke-width="1" stroke-dasharray="3 4"/>
        <polygon points="36,10 62,40 36,70 10,40" fill="none" stroke="${stroke}" stroke-width="1.3"/>
        <line x1="10" y1="40" x2="62" y2="40" stroke="${stroke}" stroke-opacity="0.6" stroke-width="1"/>
        <line x1="36" y1="10" x2="36" y2="70" stroke="${stroke}" stroke-opacity="0.6" stroke-width="1"/>
        <polygon points="36,22 50,40 36,58 22,40" fill="${accent}" fill-opacity="0.45" stroke="${stroke}" stroke-width="1"/>
        <circle cx="36" cy="10" r="3" fill="${accent}"/>
        <circle cx="62" cy="40" r="3" fill="${accent}"/>
        <circle cx="10" cy="40" r="3" fill="${accent}"/>
        <circle cx="36" cy="70" r="3" fill="${accent}"/>
        <circle cx="36" cy="40" r="4.2" fill="#FFFFFF" class="pulse"/>
      </g>`;
  }
}

const CARDS = [
  {
    id: "matrahi",
    tag: "PRODUCTION · LIVE",
    accentDark: "#34D399",
    accentLight: "#059669",
    title: "Matrahi Real Estate",
    line1: "9-domain Laravel 13 modular monolith & 3D",
    line2: "MapLibre spatial discovery + Flutter app.",
    stack: "Laravel 13 · PostgreSQL · 3D MapLibre · Flutter",
    metric: "matrahi.co190.com ↗",
    delay: "0s",
  },
  {
    id: "excellence",
    tag: "PRODUCTION · 79 TESTS",
    accentDark: "#38BDF8",
    accentLight: "#0284C7",
    title: "Excellence CRM & ERP",
    line1: "Full business operations CRM/ERP showcase",
    line2: "verified by 79 PHPUnit tests (323 asserts).",
    stack: "Laravel 13 · Filament 5.7 · PostgreSQL · PHPUnit",
    metric: "Live Admin Demo ↗",
    delay: "1.1s",
  },
  {
    id: "egypt-id",
    tag: "OSS · 20 CONTRIBUTORS",
    accentDark: "#FBBF24",
    accentLight: "#B45309",
    title: "egypt-id-js v1.28.0",
    line1: "Zero-dep 14-digit Egyptian National ID",
    line2: "parser & redactor — 20 external PRs merged.",
    stack: "TypeScript · Zero-Deps · Vitest · npm",
    metric: "22 Forks · npm ↗",
    delay: "2.2s",
  },
  {
    id: "ci-suite",
    tag: "CI SAFETY · SARIF",
    accentDark: "#A78BFA",
    accentLight: "#6D28D9",
    title: "ShipProof & RTLGuard",
    line1: "Zero-dep pre-ship SHA-256 release gate +",
    line2: "RTL, bidi, env & migration safety CLIs.",
    stack: "TypeScript CLI · GitHub Actions · SARIF · npm",
    metric: "11 CLI Tools · npm ↗",
    delay: "3.3s",
  },
  {
    id: "vita-magicofit",
    tag: "SAAS & COMMERCE",
    accentDark: "#FB7185",
    accentLight: "#E11D48",
    title: "Vita Clinic & MagicOFit",
    line1: "Multi-tenant AES-256 clinic SaaS (Next 15)",
    line2: "& headless bilingual Medusa v2 storefront.",
    stack: "Next.js 15/16 · Drizzle · Medusa v2 · Redis",
    metric: "magicofit.shop ↗",
    delay: "4.4s",
  },
  {
    id: "rd-lab",
    tag: "AI · APPSEC · EDGE",
    accentDark: "#2DD4BF",
    accentLight: "#0D9488",
    title: "ACER · Z.A.C.K. · ACR",
    line1: "Autonomous OWASP security agent, YOLOv8",
    line2: "ESP32 edge tracker & MCP compatibility hub.",
    stack: "Python · FastAPI · Ollama · LangGraph · ESP32",
    metric: "Explore R&D Lab ↗",
    delay: "5.5s",
  },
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
    <linearGradient id="csheen_${card.id}_${mode}" x1="0%" y1="0%" x2="100%" y2="30%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="${isDark ? "0.05" : "0.22"}"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <clipPath id="cclip_${card.id}_${mode}">
      <rect x="1" y="1" width="440" height="172" rx="13"/>
    </clipPath>
  </defs>
  <style>
    .sans { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; }
    .mono { font-family: ui-monospace, 'JetBrains Mono', 'Cascadia Code', Menlo, Consolas, monospace; }
    .float3d { animation: float3d 4.2s ease-in-out infinite; animation-delay: ${card.delay}; }
    .pulse { animation: pulse 2.4s ease-in-out infinite; }
    .sheen { animation: sheen 8.5s ease-in-out infinite; animation-delay: ${card.delay}; }
    @keyframes float3d { 0%, 100% { transform: translate(344px, 28px); } 50% { transform: translate(344px, 22px); } }
    @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }
    @keyframes sheen { 0% { transform: translateX(-480px); } 30%, 100% { transform: translateX(480px); } }
    @media (prefers-reduced-motion: reduce) {
      .float3d, .pulse, .sheen { animation: none !important; }
    }
  </style>
  <g clip-path="url(#cclip_${card.id}_${mode})">
    <rect x="0" y="0" width="442" height="174" fill="url(#cbg_${card.id}_${mode})"/>
    <rect x="0" y="0" width="442" height="174" fill="url(#cglow_${card.id}_${mode})"/>

    <!-- Top signature accent hairline -->
    <rect x="0" y="0" width="442" height="3" fill="${accent}"/>

    <!-- Top Tag & Live Indicator -->
    <circle cx="24" cy="28" r="3.6" fill="${accent}" class="pulse"/>
    <text x="35" y="32" class="mono" font-size="10.5" font-weight="700" letter-spacing="0.6" fill="${accent}">${esc(card.tag)}</text>

    <!-- 3D Isometric Micro-Sculpture (Right Zone: x=344..418) -->
    ${isoArt(card.id, accent, isDark)}

    <!-- Card Title (Left Zone: x=22..328) -->
    <text x="22" y="66" class="sans" font-size="19.5" font-weight="700" fill="${title}">${esc(card.title)}</text>

    <!-- Concise 2-line Engineering Hook -->
    <text x="22" y="92" class="sans" font-size="12.5" fill="${body}">${esc(card.line1)}</text>
    <text x="22" y="111" class="sans" font-size="12.5" fill="${body}">${esc(card.line2)}</text>

    <!-- Bottom Stack & Live Link Bar -->
    <line x1="22" y1="132" x2="420" y2="132" stroke="${divider}" stroke-width="1"/>
    <text x="22" y="154" class="mono" font-size="10" fill="${muted}">${esc(card.stack)}</text>
    <text x="420" y="154" text-anchor="end" class="mono" font-size="10" font-weight="700" fill="${accent}">${esc(card.metric)}</text>

    <!-- Subtle Staggered Holographic Glass Sweep -->
    <polygon points="0,0 90,0 40,174 -50,174" fill="url(#csheen_${card.id}_${mode})" class="sheen"/>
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

console.log(`Generated 3D animated terminal SVGs + ${CARDS.length * 2} 3D isometric Bento cards successfully.`);

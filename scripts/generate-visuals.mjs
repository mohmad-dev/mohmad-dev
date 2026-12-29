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

function renderTerminal(mode) {
  const isDark = mode === "dark";
  const c = isDark
    ? {
        bg1: "#070B10",
        bg2: "#0B1118",
        chrome: "#0E1620",
        border: "#1E2D3D",
        accentBorder: "#10B981",
        divider: "#1B2836",
        title: "#F8FAFC",
        text: "#E2E8F0",
        muted: "#7E93A8",
        dim: "#4B6075",
        green: "#34D399",
        cyan: "#38BDF8",
        amber: "#FBBF24",
        purple: "#A78BFA",
        rose: "#FB7185",
        panelBg: "#0A1017",
        pillBg: "#0B2920",
        pillText: "#6EE7B7",
      }
    : {
        bg1: "#FFFFFF",
        bg2: "#F8FAFC",
        chrome: "#F1F5F9",
        border: "#CBD5E1",
        accentBorder: "#059669",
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
        pillBg: "#D1FAE5",
        pillText: "#065F46",
      };

  const rows = [
    { key: "role", val: "Full-Stack Systems Engineer · Open-Source Toolmaker", color: c.title, bold: true },
    { key: "edu", val: "Computer Science · Nahda University, Egypt", color: c.text },
    { key: "stack", val: "Laravel 13 · Next.js 16 · TypeScript · PostgreSQL · Python · Flutter", color: c.cyan },
    { key: "activity", val: "2,301 contributions (12mo) · 976 commits · 48 merged PRs", color: c.green, bold: true },
    { key: "upstream", val: "Apache Superset ★76k · Sentry ★46k · Symfony ★31k · AngularFire ★7.8k", color: c.amber, bold: true },
    { key: "oss", val: "51 original repos · 75 forks · 20 merged contributors (egypt-id-js)", color: c.text },
    { key: "publish", val: "npm (@mohmad-dev/*) · Packagist (mohmad-dev/*) · MIT Zero-Deps", color: c.purple },
    { key: "shipped", val: "Matrahi · Excellence ERP (79 tests) · Vita Clinic · MagicOFit", color: c.text },
  ];

  const rowSvg = rows
    .map((r, i) => {
      const y = 122 + i * 24;
      return `<text x="278" y="${y}" class="mono" font-size="11.5" font-weight="700" fill="${c.green}">${esc(r.key)}</text>` +
        `<text x="352" y="${y}" class="mono" font-size="11.5" fill="${c.dim}">:</text>` +
        `<text x="366" y="${y}" class="mono" font-size="11.5" ${r.bold ? 'font-weight="600"' : ""} fill="${r.color}">${esc(r.val)}</text>`;
    })
    .join("\n    ");

  const swatches = [c.green, c.cyan, c.amber, c.purple, c.rose, c.muted, c.title];
  const swatchSvg = swatches
    .map((hex, i) => `<rect x="${278 + i * 24}" y="314" width="18" height="10" rx="2.5" fill="${hex}"/>`)
    .join("\n    ");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 352" width="900" height="352" role="img" aria-label="mohmad-dev neofetch terminal (${mode})">
  <defs>
    <linearGradient id="termBg_${mode}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${c.bg1}"/>
      <stop offset="100%" stop-color="${c.bg2}"/>
    </linearGradient>
    <radialGradient id="termGlow_${mode}" cx="15%" cy="35%" r="48%">
      <stop offset="0%" stop-color="${c.accentBorder}" stop-opacity="${isDark ? "0.14" : "0.08"}"/>
      <stop offset="100%" stop-color="${c.accentBorder}" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="termClip_${mode}">
      <rect x="1" y="1" width="898" height="350" rx="14"/>
    </clipPath>
  </defs>
  <style>
    .mono { font-family: ui-monospace, 'JetBrains Mono', 'Cascadia Code', 'SFMono-Regular', Menlo, Consolas, monospace; }
    .blink { animation: blink 1.1s steps(1, end) infinite; }
    @keyframes blink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
  </style>

  <g clip-path="url(#termClip_${mode})">
    <rect x="0" y="0" width="900" height="352" fill="url(#termBg_${mode})"/>
    <rect x="0" y="0" width="900" height="352" fill="url(#termGlow_${mode})"/>

    <!-- Ghostty / Warp minimalist titlebar -->
    <rect x="0" y="0" width="900" height="38" fill="${c.chrome}"/>
    <line x1="0" y1="38" x2="900" y2="38" stroke="${c.divider}" stroke-width="1"/>
    <circle cx="22" cy="19" r="5" fill="#FF5F56"/>
    <circle cx="40" cy="19" r="5" fill="#FFBD2E"/>
    <circle cx="58" cy="19" r="5" fill="#27C93F"/>
    <text x="450" y="23" text-anchor="middle" class="mono" font-size="11.5" fill="${c.muted}">ghostty — mohmad-dev@egypt: ~/ — neofetch --verified</text>

    <!-- Left Pane: Sculptural Monogram & Live Signal -->
    <rect x="24" y="56" width="224" height="272" rx="10" fill="${c.panelBg}" stroke="${c.divider}" stroke-width="1"/>

    <!-- Geometric M// Emblem -->
    <g transform="translate(66, 84)">
      <polygon points="70,0 132,36 132,108 70,144 8,108 8,36" fill="none" stroke="${c.green}" stroke-opacity="0.35" stroke-width="1.5"/>
      <polygon points="70,12 122,42 122,102 70,132 18,102 18,42" fill="${c.green}" fill-opacity="${isDark ? "0.06" : "0.05"}" stroke="${c.cyan}" stroke-opacity="0.45" stroke-width="1"/>
      <path d="M40 98 V48 L70 76 L100 48 V98" fill="none" stroke="${c.title}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="70" cy="76" r="4.5" fill="${c.green}"/>
    </g>

    <text x="136" y="256" text-anchor="middle" class="mono" font-size="13" font-weight="700" letter-spacing="1.5" fill="${c.title}">MOHMAD-DEV</text>
    <text x="136" y="275" text-anchor="middle" class="mono" font-size="10.5" fill="${c.muted}">BENI SUEF · EGYPT</text>

    <rect x="44" y="290" width="184" height="24" rx="12" fill="${c.pillBg}" stroke="${c.green}" stroke-opacity="0.4"/>
    <text x="136" y="306" text-anchor="middle" class="mono" font-size="10.5" font-weight="700" fill="${c.pillText}">2,301 CONTRIBS / YR</text>

    <!-- Right Pane: Authentic Neofetch Header & Specs -->
    <text x="278" y="72" class="mono" font-size="13" font-weight="700" fill="${c.green}">mohmad-dev</text>
    <text x="362" y="72" class="mono" font-size="13" fill="${c.dim}">@</text>
    <text x="374" y="72" class="mono" font-size="13" font-weight="700" fill="${c.cyan}">production</text>
    <text x="466" y="72" class="mono" font-size="11.5" fill="${c.muted}">// verified github graphql telemetry</text>
    <rect x="744" y="59" width="8" height="15" rx="1" fill="${c.green}" class="blink"/>
    <line x1="278" y1="86" x2="872" y2="86" stroke="${c.divider}" stroke-width="1" stroke-dasharray="3 3"/>

    ${rowSvg}

    <line x1="278" y1="302" x2="872" y2="302" stroke="${c.divider}" stroke-width="1"/>
    ${swatchSvg}
    <text x="872" y="323" text-anchor="end" class="mono" font-size="10.5" fill="${c.muted}">MIT · zero-deps · evidence over assertions</text>
  </g>

  <rect x="1" y="1" width="898" height="350" rx="14" fill="none" stroke="${c.border}" stroke-width="1.2"/>
</svg>
`;
}

const CARDS = [
  {
    id: "matrahi",
    tag: "PRODUCTION · LIVE",
    accentDark: "#34D399",
    accentLight: "#059669",
    title: "Matrahi Real Estate",
    line1: "9-domain Laravel 13 modular monolith & 3D MapLibre",
    line2: "spatial discovery platform with Flutter mobile app.",
    stack: "Laravel 13 · PostgreSQL · 3D MapLibre · Flutter",
    metric: "matrahi.co190.com ↗",
  },
  {
    id: "excellence",
    tag: "PRODUCTION · 79 TESTS",
    accentDark: "#38BDF8",
    accentLight: "#0284C7",
    title: "Excellence CRM & ERP",
    line1: "Full business operations CRM/ERP showcase verified",
    line2: "by 79 PHPUnit tests and 323 strict assertions.",
    stack: "Laravel 13 · Filament 5.7 · PostgreSQL · PHPUnit",
    metric: "Live Admin Demo ↗",
  },
  {
    id: "egypt-id",
    tag: "OSS · 20 CONTRIBUTORS",
    accentDark: "#FBBF24",
    accentLight: "#B45309",
    title: "egypt-id-js v1.28.0",
    line1: "Zero-dependency 14-digit Egyptian National ID parser,",
    line2: "validator & safe redaction — 20 external PRs merged.",
    stack: "TypeScript · Zero-Deps · Vitest · npm",
    metric: "22 Forks · npm ↗",
  },
  {
    id: "ci-suite",
    tag: "CI SAFETY · SARIF",
    accentDark: "#A78BFA",
    accentLight: "#6D28D9",
    title: "ShipProof & RTLGuard",
    line1: "Zero-dep pre-ship SHA-256 release gate + automated",
    line2: "RTL, bidi, env & migration safety linters for CI.",
    stack: "TypeScript CLI · GitHub Actions · SARIF · npm",
    metric: "11 CLI Tools · npm ↗",
  },
  {
    id: "vita-magicofit",
    tag: "SAAS & COMMERCE",
    accentDark: "#FB7185",
    accentLight: "#E11D48",
    title: "Vita Clinic & MagicOFit",
    line1: "Multi-tenant AES-256 clinic SaaS (Next.js 15/Drizzle)",
    line2: "& headless bilingual Medusa v2 sports storefront.",
    stack: "Next.js 15/16 · Drizzle · Medusa v2 · Redis",
    metric: "magicofit.shop ↗",
  },
  {
    id: "rd-lab",
    tag: "AI · APPSEC · EDGE",
    accentDark: "#2DD4BF",
    accentLight: "#0D9488",
    title: "ACER · Z.A.C.K. · ACR",
    line1: "Autonomous OWASP security agent, YOLOv8/ESP32 edge",
    line2: "tracker & evidence-backed MCP compatibility registry.",
    stack: "Python · FastAPI · Ollama · LangGraph · ESP32",
    metric: "Explore R&D Lab ↗",
  },
];

function renderCard(card, mode) {
  const isDark = mode === "dark";
  const accent = isDark ? card.accentDark : card.accentLight;
  const bg = isDark ? "#0A1017" : "#FFFFFF";
  const bg2 = isDark ? "#0E1620" : "#F8FAFC";
  const border = isDark ? "#1E2D3D" : "#CBD5E1";
  const title = isDark ? "#F8FAFC" : "#0F172A";
  const body = isDark ? "#CBD5E1" : "#334155";
  const muted = isDark ? "#7E93A8" : "#64748B";
  const divider = isDark ? "#1B2836" : "#E2E8F0";

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 436 164" width="436" height="164" role="img" aria-label="${esc(card.title)}">
  <defs>
    <linearGradient id="cbg_${card.id}_${mode}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${bg}"/>
      <stop offset="100%" stop-color="${bg2}"/>
    </linearGradient>
    <clipPath id="cclip_${card.id}_${mode}">
      <rect x="1" y="1" width="434" height="162" rx="12"/>
    </clipPath>
  </defs>
  <style>
    .sans { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; }
    .mono { font-family: ui-monospace, 'JetBrains Mono', 'Cascadia Code', Menlo, Consolas, monospace; }
  </style>
  <g clip-path="url(#cclip_${card.id}_${mode})">
    <rect x="0" y="0" width="436" height="164" fill="url(#cbg_${card.id}_${mode})"/>
    <!-- Top signature accent hairline -->
    <rect x="0" y="0" width="436" height="3" fill="${accent}"/>

    <!-- Top Tag & Live Indicator -->
    <circle cx="24" cy="28" r="3.5" fill="${accent}"/>
    <text x="35" y="32" class="mono" font-size="10.5" font-weight="700" letter-spacing="0.6" fill="${accent}">${esc(card.tag)}</text>
    <text x="414" y="32" text-anchor="end" class="mono" font-size="10.5" font-weight="600" fill="${muted}">${esc(card.metric)}</text>

    <!-- Card Title -->
    <text x="22" y="64" class="sans" font-size="19" font-weight="700" fill="${title}">${esc(card.title)}</text>

    <!-- Concise 2-line Engineering Hook -->
    <text x="22" y="88" class="sans" font-size="12.5" fill="${body}">${esc(card.line1)}</text>
    <text x="22" y="106" class="sans" font-size="12.5" fill="${body}">${esc(card.line2)}</text>

    <!-- Bottom Stack Bar -->
    <line x1="22" y1="126" x2="414" y2="126" stroke="${divider}" stroke-width="1"/>
    <text x="22" y="146" class="mono" font-size="10.5" fill="${muted}">${esc(card.stack)}</text>
  </g>
  <rect x="1" y="1" width="434" height="162" rx="12" fill="none" stroke="${border}" stroke-width="1.1"/>
</svg>
`;
}

writeFileSync(`${assetsDir}/terminal-dark.svg`, renderTerminal("dark"), "utf8");
writeFileSync(`${assetsDir}/terminal-light.svg`, renderTerminal("light"), "utf8");

for (const card of CARDS) {
  writeFileSync(`${cardsDir}/${card.id}-dark.svg`, renderCard(card, "dark"), "utf8");
  writeFileSync(`${cardsDir}/${card.id}-light.svg`, renderCard(card, "light"), "utf8");
}

console.log(`Generated terminal SVGs + ${CARDS.length * 2} Bento card SVGs successfully.`);

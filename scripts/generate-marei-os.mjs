import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = dirname(dirname(fileURLToPath(import.meta.url)));
const assetsDir = `${rootDir}/assets`;
const dockDir = `${assetsDir}/dock`;
const divDir = `${assetsDir}/dividers`;
const trophyDir = `${assetsDir}/trophies`;

mkdirSync(dockDir, { recursive: true });
mkdirSync(divDir, { recursive: true });
mkdirSync(trophyDir, { recursive: true });

function esc(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function palette(mode) {
  return mode === "dark"
    ? {
        bg1: "#060B11",
        bg2: "#0B131E",
        panel: "#080E16",
        panel2: "#0E1824",
        border: "#1E3044",
        divider: "#1A2939",
        title: "#F8FAFC",
        text: "#E2E8F0",
        body: "#CBD5E1",
        muted: "#8298AE",
        dim: "#4B6278",
        green: "#34D399",
        cyan: "#38BDF8",
        amber: "#FBBF24",
        purple: "#A78BFA",
        rose: "#FB7185",
        teal: "#2DD4BF",
        pillBg: "#0B2920",
        pillText: "#6EE7B7",
      }
    : {
        bg1: "#FFFFFF",
        bg2: "#F8FAFC",
        panel: "#FFFFFF",
        panel2: "#F8FAFC",
        border: "#CBD5E1",
        divider: "#E2E8F0",
        title: "#0F172A",
        text: "#1E293B",
        body: "#334155",
        muted: "#475569",
        dim: "#94A3B8",
        green: "#059669",
        cyan: "#0284C7",
        amber: "#B45309",
        purple: "#6D28D9",
        rose: "#E11D48",
        teal: "#0D9488",
        pillBg: "#D1FAE5",
        pillText: "#065F46",
      };
}

// ============================================================================
// 1. UNIFIED MAREI OS GLASS NAVIGATION DOCK & ACTION PILLS (NO SHIELDS.IO!)
// ============================================================================
const NAV_PILLS = [
  { id: "nav-portfolio", label: "PORTFOLIO", sub: "LIVE", accentKey: "green", w: 146 },
  { id: "nav-matrahi", label: "MATRAHI 3D", sub: "APP", accentKey: "cyan", w: 146 },
  { id: "nav-magicofit", label: "MAGICOFIT", sub: "SHOP", accentKey: "rose", w: 146 },
  { id: "nav-npm", label: "NPM CLIs", sub: "11", accentKey: "purple", w: 142 },
  { id: "nav-packagist", label: "PACKAGIST", sub: "11", accentKey: "amber", w: 146 },
  { id: "nav-devwall", label: "DEV WALL", sub: "AR", accentKey: "teal", w: 142 },
];

const ACTION_PILLS = [
  { id: "act-sign", label: "▸ SIGN TERMINAL", sub: "1-CLICK", accentKey: "green", w: 210 },
  { id: "act-laravel", label: "+1 LARAVEL", sub: "VOTE", accentKey: "rose", w: 148 },
  { id: "act-nextjs", label: "+1 NEXT.JS", sub: "VOTE", accentKey: "cyan", w: 148 },
  { id: "act-oss", label: "+1 OSS CLIs", sub: "VOTE", accentKey: "purple", w: 154 },
  { id: "act-rtl", label: "+1 RTL/AR", sub: "VOTE", accentKey: "amber", w: 144 },
  { id: "act-sec", label: "+1 APPSEC", sub: "VOTE", accentKey: "teal", w: 144 },
];

function renderDockPill(item, mode) {
  const c = palette(mode);
  const accent = c[item.accentKey];
  const w = item.w;
  const h = 36;
  const subW = item.sub.length * 6.8 + 14;
  const subX = w - subW - 8;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(item.label)}">
  <defs>
    <linearGradient id="dp_${item.id}_${mode}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${c.panel}"/>
      <stop offset="100%" stop-color="${c.panel2}"/>
    </linearGradient>
  </defs>
  <style>
    .mono { font-family: ui-monospace, 'JetBrains Mono', 'Cascadia Code', Menlo, Consolas, monospace; }
  </style>
  <rect x="0.8" y="0.8" width="${w - 1.6}" height="${h - 1.6}" rx="9" fill="url(#dp_${item.id}_${mode})" stroke="${c.border}" stroke-width="1.1"/>
  <rect x="1" y="8" width="2.8" height="20" rx="1.4" fill="${accent}"/>
  <circle cx="14" cy="18" r="3" fill="${accent}"/>
  <text x="23" y="21.5" class="mono" font-size="10.5" font-weight="700" letter-spacing="0.4" fill="${c.title}">${esc(item.label)}</text>
  <rect x="${subX.toFixed(1)}" y="9.5" width="${subW.toFixed(1)}" height="17" rx="5" fill="${accent}" fill-opacity="${mode === "dark" ? "0.14" : "0.12"}" stroke="${accent}" stroke-opacity="0.4" stroke-width="0.8"/>
  <text x="${(subX + subW / 2).toFixed(1)}" y="21" text-anchor="middle" class="mono" font-size="8.8" font-weight="700" fill="${accent}">${esc(item.sub)}</text>
</svg>
`;
}

// ============================================================================
// 2. ANIMATED CIRCUIT LASER SECTION DIVIDERS
// ============================================================================
const DIVIDERS = [
  { id: "div-01", num: "01", title: "UPSTREAM TROPHY VAULT", meta: "4 GLOBAL MERGED PRs", accentKey: "green" },
  { id: "div-02", num: "02", title: "LIVE CODING HEARTBEAT", meta: "AUTO-SYNCED EVERY 6H", accentKey: "cyan" },
  { id: "div-03", num: "03", title: "FLAGSHIP 3D SYSTEMS & X-RAY", meta: "PRODUCTION + OSS", accentKey: "purple" },
  { id: "div-04", num: "04", title: "INTERACTIVE MULTIPLAYER TERMINAL", meta: "LIVE GITHUB ACTIONS", accentKey: "amber" },
  { id: "div-05", num: "05", title: "3D CONTRIBUTION SKYLINE & SNAKE", meta: "2,304 CONTRIBS / YR", accentKey: "green" },
  { id: "div-06", num: "06", title: "OPEN-SOURCE ECOSYSTEM ORBIT", meta: "51 REPOS · 22 PACKAGES", accentKey: "teal" },
];

function renderDivider(div, mode) {
  const c = palette(mode);
  const accent = c[div.accentKey];
  const isDark = mode === "dark";
  const badgeW = div.title.length * 7.6 + 64;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 920 34" width="920" height="34" role="img" aria-label="${esc(div.num + ' ' + div.title)}">
  <defs>
    <linearGradient id="dl_${div.id}_${mode}" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${accent}" stop-opacity="0"/>
      <stop offset="50%" stop-color="${accent}" stop-opacity="1"/>
      <stop offset="100%" stop-color="${c.cyan}" stop-opacity="0"/>
    </linearGradient>
    <clipPath id="dc_${div.id}_${mode}">
      <rect x="0" y="0" width="920" height="34"/>
    </clipPath>
  </defs>
  <style>
    .mono { font-family: ui-monospace, 'JetBrains Mono', 'Cascadia Code', Menlo, Consolas, monospace; }
    .laser { animation: laser 5.2s ease-in-out infinite; }
    @keyframes laser { 0% { transform: translateX(-220px); } 100% { transform: translateX(960px); } }
    @media (prefers-reduced-motion: reduce) { .laser { animation: none !important; } }
  </style>
  <g clip-path="url(#dc_${div.id}_${mode})">
    <!-- Base circuit hairline -->
    <line x1="0" y1="17" x2="920" y2="17" stroke="${c.divider}" stroke-width="1.2"/>
    <!-- Animated laser pulse traveling along circuit line -->
    <rect x="0" y="15.8" width="180" height="2.4" rx="1.2" fill="url(#dl_${div.id}_${mode})" class="laser"/>

    <!-- Left HUD Section Pill -->
    <rect x="0" y="4" width="${badgeW.toFixed(0)}" height="26" rx="7" fill="${c.panel}" stroke="${c.border}" stroke-width="1.1"/>
    <rect x="1" y="9" width="3" height="16" rx="1.5" fill="${accent}"/>
    <text x="14" y="20.5" class="mono" font-size="10.5" font-weight="700" fill="${accent}">${esc(div.num)} //</text>
    <text x="52" y="20.5" class="mono" font-size="10.8" font-weight="700" letter-spacing="0.6" fill="${c.title}">${esc(div.title)}</text>

    <!-- Right HUD Telemetry Tag -->
    <rect x="752" y="6" width="168" height="22" rx="6" fill="${c.panel}" stroke="${c.divider}" stroke-width="1"/>
    <circle cx="764" cy="17" r="2.6" fill="${accent}"/>
    <text x="774" y="20.5" class="mono" font-size="9.5" font-weight="700" fill="${isDark ? c.muted : c.muted}">${esc(div.meta)}</text>
  </g>
</svg>
`;
}

// ============================================================================
// 3. 3D HOLOGRAPHIC UPSTREAM TROPHY VAULT PLAQUES (DIRECT TO REAL MERGED PRs!)
// ============================================================================
const TROPHIES = [
  {
    id: "superset",
    org: "APACHE",
    repo: "Superset",
    stars: "★ 76.2K",
    pr: "PR #48689",
    scope: "Core CSS Fix · Docs",
    accentKey: "green",
    delay: "0s",
  },
  {
    id: "sentry",
    org: "GETSENTRY",
    repo: "Sentry",
    stars: "★ 46.1K",
    pr: "PR #135954",
    scope: "Feedback UI Flex Fix",
    accentKey: "purple",
    delay: "1.3s",
  },
  {
    id: "symfony",
    org: "SYMFONY",
    repo: "Symfony",
    stars: "★ 31.5K",
    pr: "PR #70623",
    scope: "Validator Arabic i18n",
    accentKey: "cyan",
    delay: "2.6s",
  },
  {
    id: "angularfire",
    org: "ANGULAR",
    repo: "AngularFire",
    stars: "★ 7.8K",
    pr: "PR #3873",
    scope: "@font-face Docs Fix",
    accentKey: "amber",
    delay: "3.9s",
  },
];

function renderTrophy(t, mode) {
  const c = palette(mode);
  const accent = c[t.accentKey];
  const isDark = mode === "dark";
  const shadeL = isDark ? "#0C1B2A" : "#E2E8F0";
  const shadeR = isDark ? "#13283D" : "#CBD5E1";

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 222 142" width="222" height="142" role="img" aria-label="${esc(t.org + ' ' + t.repo + ' ' + t.pr + ' Merged')}">
  <defs>
    <linearGradient id="trbg_${t.id}_${mode}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${c.panel}"/>
      <stop offset="100%" stop-color="${c.panel2}"/>
    </linearGradient>
    <radialGradient id="trglow_${t.id}_${mode}" cx="82%" cy="28%" r="48%">
      <stop offset="0%" stop-color="${accent}" stop-opacity="${isDark ? "0.22" : "0.12"}"/>
      <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="trsheen_${t.id}_${mode}" x1="0%" y1="0%" x2="100%" y2="30%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="${isDark ? "0.065" : "0.26"}"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <clipPath id="trclip_${t.id}_${mode}">
      <rect x="1" y="1" width="220" height="140" rx="13"/>
    </clipPath>
  </defs>
  <style>
    .sans { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; }
    .mono { font-family: ui-monospace, 'JetBrains Mono', 'Cascadia Code', Menlo, Consolas, monospace; }
    .lev { animation: lev 3.8s ease-in-out infinite; animation-delay: ${t.delay}; }
    .sheen { animation: sheen 7.2s ease-in-out infinite; animation-delay: ${t.delay}; }
    @keyframes lev { 0%, 100% { transform: translate(162px, 18px); } 50% { transform: translate(162px, 13px); } }
    @keyframes sheen { 0% { transform: translateX(-250px); } 30%, 100% { transform: translateX(260px); } }
    @media (prefers-reduced-motion: reduce) { .lev, .sheen { animation: none !important; } }
  </style>
  <g clip-path="url(#trclip_${t.id}_${mode})">
    <rect x="0" y="0" width="222" height="142" fill="url(#trbg_${t.id}_${mode})"/>
    <rect x="0" y="0" width="222" height="142" fill="url(#trglow_${t.id}_${mode})"/>
    <rect x="0" y="0" width="222" height="3" fill="${accent}"/>

    <!-- Floating 3D Holographic Trophy Crystal Emblem (Top Right) -->
    <g transform="translate(162, 18)" class="lev">
      <polygon points="22,0 42,18 22,42 2,18" fill="${accent}" fill-opacity="0.14" stroke="${accent}" stroke-width="1.1"/>
      <polygon points="22,0 42,18 22,18" fill="${accent}" fill-opacity="0.72"/>
      <polygon points="22,0 2,18 22,18" fill="${accent}" fill-opacity="0.34"/>
      <polygon points="2,18 22,18 22,42" fill="${shadeL}" stroke="${accent}" stroke-opacity="0.55" stroke-width="0.8"/>
      <polygon points="42,18 22,18 22,42" fill="${shadeR}" stroke="${accent}" stroke-opacity="0.55" stroke-width="0.8"/>
      <circle cx="22" cy="18" r="2.8" fill="#FFFFFF"/>
    </g>

    <!-- Org + Star Count -->
    <text x="16" y="26" class="mono" font-size="9.5" font-weight="700" letter-spacing="0.8" fill="${c.muted}">${esc(t.org)}</text>
    <text x="16" y="50" class="sans" font-size="18.5" font-weight="800" fill="${c.title}">${esc(t.repo)}</text>
    <text x="16" y="70" class="mono" font-size="11.5" font-weight="700" fill="${accent}">${esc(t.stars)}</text>

    <!-- Scope -->
    <text x="16" y="94" class="sans" font-size="11" fill="${c.body}">${esc(t.scope)}</text>

    <!-- Bottom Merged Stamp Bar -->
    <line x1="14" y1="106" x2="208" y2="106" stroke="${c.divider}" stroke-width="1"/>
    <rect x="14" y="114" width="84" height="19" rx="9.5" fill="${c.pillBg}" stroke="${c.green}" stroke-opacity="0.45" stroke-width="0.9"/>
    <text x="56" y="126.5" text-anchor="middle" class="mono" font-size="9" font-weight="700" fill="${c.pillText}">MERGED ✓</text>
    <text x="208" y="126.5" text-anchor="end" class="mono" font-size="9.5" font-weight="700" fill="${accent}">${esc(t.pr)} ↗</text>

    <!-- Diagonal holographic sheen -->
    <polygon points="0,0 56,0 20,142 -36,142" fill="url(#trsheen_${t.id}_${mode})" class="sheen"/>
  </g>
  <rect x="1" y="1" width="220" height="140" rx="13" fill="none" stroke="${c.border}" stroke-width="1.15"/>
</svg>
`;
}

// ============================================================================
// 4. ANIMATED SYSTEM ARCHITECTURE X-RAY BLUEPRINTS (LIVE MOVING DATA PACKETS!)
// ============================================================================
function renderXrayMatrahi(mode) {
  const c = palette(mode);
  const isDark = mode === "dark";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 920 224" width="920" height="224" role="img" aria-label="Matrahi 9-Domain Modular Monolith Animated Architecture X-Ray">
  <defs>
    <linearGradient id="xmBg_${mode}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${c.bg1}"/>
      <stop offset="100%" stop-color="${c.bg2}"/>
    </linearGradient>
    <pattern id="xmGrid_${mode}" width="24" height="24" patternUnits="userSpaceOnUse">
      <path d="M 24 0 L 0 0 0 24" fill="none" stroke="${c.green}" stroke-opacity="${isDark ? "0.06" : "0.07"}" stroke-width="0.8"/>
    </pattern>
    <clipPath id="xmClip_${mode}">
      <rect x="1" y="1" width="918" height="222" rx="13"/>
    </clipPath>
  </defs>
  <style>
    .sans { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; }
    .mono { font-family: ui-monospace, 'JetBrains Mono', 'Cascadia Code', Menlo, Consolas, monospace; }
  </style>
  <g clip-path="url(#xmClip_${mode})">
    <rect x="0" y="0" width="920" height="224" fill="url(#xmBg_${mode})"/>
    <rect x="0" y="0" width="920" height="224" fill="url(#xmGrid_${mode})"/>
    <rect x="0" y="0" width="920" height="2.5" fill="${c.green}"/>

    <text x="22" y="27" class="mono" font-size="10.5" font-weight="700" fill="${c.green}">X-RAY BLUEPRINT // MATRAHI REAL ESTATE — 9-DOMAIN MODULAR MONOLITH</text>
    <text x="898" y="27" text-anchor="end" class="mono" font-size="10" fill="${c.muted}">LIVE PRODUCTION · matrahi.co190.com</text>
    <line x1="22" y1="38" x2="898" y2="38" stroke="${c.divider}" stroke-width="1"/>

    <!-- Animated Data-Flow Circuit Paths -->
    <path id="mFlow1" d="M 196 100 H 274" fill="none" stroke="${c.cyan}" stroke-width="1.6" stroke-dasharray="4 4"/>
    <path id="mFlow2" d="M 196 168 H 236 V 136 H 274" fill="none" stroke="${c.green}" stroke-width="1.6" stroke-dasharray="4 4"/>
    <path id="mFlow3" d="M 556 102 H 632" fill="none" stroke="${c.purple}" stroke-width="1.6" stroke-dasharray="4 4"/>
    <path id="mFlow4" d="M 556 154 H 632" fill="none" stroke="${c.amber}" stroke-width="1.6" stroke-dasharray="4 4"/>

    <!-- Moving Glowing Packets -->
    <circle r="3.8" fill="${c.cyan}"><animateMotion dur="2.2s" repeatCount="indefinite"><mpath href="#mFlow1"/></animateMotion></circle>
    <circle r="3.8" fill="${c.green}"><animateMotion dur="2.6s" repeatCount="indefinite"><mpath href="#mFlow2"/></animateMotion></circle>
    <circle r="3.8" fill="${c.purple}"><animateMotion dur="2.0s" repeatCount="indefinite"><mpath href="#mFlow3"/></animateMotion></circle>
    <circle r="3.8" fill="${c.amber}"><animateMotion dur="2.4s" repeatCount="indefinite"><mpath href="#mFlow4"/></animateMotion></circle>

    <!-- Column 1: Client Surfaces -->
    <rect x="22" y="64" width="174" height="68" rx="9" fill="${c.panel}" stroke="${c.cyan}" stroke-opacity="0.55" stroke-width="1.1"/>
    <text x="34" y="85" class="mono" font-size="9.5" font-weight="700" fill="${c.cyan}">CLIENT // 3D WEB</text>
    <text x="34" y="103" class="sans" font-size="13" font-weight="700" fill="${c.title}">3D MapLibre Portal</text>
    <text x="34" y="120" class="mono" font-size="9.5" fill="${c.muted}">RTL Arabic · Spatial UI</text>

    <rect x="22" y="142" width="174" height="58" rx="9" fill="${c.panel}" stroke="${c.green}" stroke-opacity="0.55" stroke-width="1.1"/>
    <text x="34" y="162" class="mono" font-size="9.5" font-weight="700" fill="${c.green}">CLIENT // MOBILE</text>
    <text x="34" y="180" class="sans" font-size="13" font-weight="700" fill="${c.title}">Flutter Native App</text>
    <text x="34" y="193" class="mono" font-size="9.5" fill="${c.muted}">Sanctum API · Push Sync</text>

    <!-- Column 2: Laravel 13 9-Domain Core -->
    <rect x="274" y="56" width="282" height="146" rx="11" fill="${c.panel}" stroke="${c.green}" stroke-width="1.4"/>
    <rect x="274" y="56" width="282" height="24" rx="11" fill="${c.pillBg}"/>
    <text x="415" y="72" text-anchor="middle" class="mono" font-size="10" font-weight="700" fill="${c.pillText}">LARAVEL 13 · 9-DOMAIN MODULAR CORE</text>
    <rect x="288" y="90" width="80" height="26" rx="5" fill="${c.panel2}" stroke="${c.divider}"/><text x="328" y="106.5" text-anchor="middle" class="mono" font-size="9.5" fill="${c.title}">Listings</text>
    <rect x="375" y="90" width="80" height="26" rx="5" fill="${c.panel2}" stroke="${c.divider}"/><text x="415" y="106.5" text-anchor="middle" class="mono" font-size="9.5" fill="${c.title}">Spatial/Geo</text>
    <rect x="462" y="90" width="80" height="26" rx="5" fill="${c.panel2}" stroke="${c.divider}"/><text x="502" y="106.5" text-anchor="middle" class="mono" font-size="9.5" fill="${c.title}">Auth/RBAC</text>
    <rect x="288" y="124" width="80" height="26" rx="5" fill="${c.panel2}" stroke="${c.divider}"/><text x="328" y="140.5" text-anchor="middle" class="mono" font-size="9.5" fill="${c.title}">CRM Leads</text>
    <rect x="375" y="124" width="80" height="26" rx="5" fill="${c.panel2}" stroke="${c.divider}"/><text x="415" y="140.5" text-anchor="middle" class="mono" font-size="9.5" fill="${c.title}">Billing</text>
    <rect x="462" y="124" width="80" height="26" rx="5" fill="${c.panel2}" stroke="${c.divider}"/><text x="502" y="140.5" text-anchor="middle" class="mono" font-size="9.5" fill="${c.title}">Media CDN</text>
    <text x="415" y="176" text-anchor="middle" class="mono" font-size="9.5" fill="${c.cyan}">Strict Domain Boundaries · Filament Admin</text>
    <text x="415" y="191" text-anchor="middle" class="mono" font-size="9.5" fill="${c.muted}">+ Search · Notifications · Audit Domains</text>

    <!-- Column 3: Data & Infra Layer -->
    <rect x="632" y="64" width="266" height="66" rx="9" fill="${c.panel}" stroke="${c.purple}" stroke-opacity="0.55" stroke-width="1.1"/>
    <text x="646" y="85" class="mono" font-size="9.5" font-weight="700" fill="${c.purple}">DATA // SPATIAL PERSISTENCE</text>
    <text x="646" y="103" class="sans" font-size="13" font-weight="700" fill="${c.title}">PostgreSQL + Geo Indexing</text>
    <text x="646" y="119" class="mono" font-size="9.5" fill="${c.muted}">Transactional Integrity · Safe Migrations</text>

    <rect x="632" y="140" width="266" height="62" rx="9" fill="${c.panel}" stroke="${c.amber}" stroke-opacity="0.55" stroke-width="1.1"/>
    <text x="646" y="160" class="mono" font-size="9.5" font-weight="700" fill="${c.amber}">ASYNC // CACHE &amp; VERIFICATION</text>
    <text x="646" y="178" class="sans" font-size="13" font-weight="700" fill="${c.title}">Redis Queues + ShipProof Gate</text>
    <text x="646" y="193" class="mono" font-size="9.5" fill="${c.muted}">HTTP 200 Live Probes · Automated CI</text>
  </g>
  <rect x="1" y="1" width="918" height="222" rx="13" fill="none" stroke="${c.border}" stroke-width="1.2"/>
</svg>
`;
}

function renderXrayShipproof(mode) {
  const c = palette(mode);
  const isDark = mode === "dark";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 920 200" width="920" height="200" role="img" aria-label="ShipProof and RTLGuard Zero-Dependency CI Pipeline Animated X-Ray">
  <defs>
    <linearGradient id="xsBg_${mode}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${c.bg1}"/>
      <stop offset="100%" stop-color="${c.bg2}"/>
    </linearGradient>
    <pattern id="xsGrid_${mode}" width="24" height="24" patternUnits="userSpaceOnUse">
      <path d="M 24 0 L 0 0 0 24" fill="none" stroke="${c.purple}" stroke-opacity="${isDark ? "0.06" : "0.07"}" stroke-width="0.8"/>
    </pattern>
    <clipPath id="xsClip_${mode}">
      <rect x="1" y="1" width="918" height="198" rx="13"/>
    </clipPath>
  </defs>
  <style>
    .sans { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; }
    .mono { font-family: ui-monospace, 'JetBrains Mono', 'Cascadia Code', Menlo, Consolas, monospace; }
  </style>
  <g clip-path="url(#xsClip_${mode})">
    <rect x="0" y="0" width="920" height="200" fill="url(#xsBg_${mode})"/>
    <rect x="0" y="0" width="920" height="200" fill="url(#xsGrid_${mode})"/>
    <rect x="0" y="0" width="920" height="2.5" fill="${c.purple}"/>

    <text x="22" y="27" class="mono" font-size="10.5" font-weight="700" fill="${c.purple}">X-RAY PIPELINE // ZERO-DEPENDENCY CI SAFETY ENGINE (11 NPM CLIs)</text>
    <text x="898" y="27" text-anchor="end" class="mono" font-size="10" fill="${c.muted}">MIT · NODE.JS ZERO-DEPS · SARIF</text>
    <line x1="22" y1="38" x2="898" y2="38" stroke="${c.divider}" stroke-width="1"/>

    <!-- Pipeline Circuit Lines -->
    <path id="sFlow1" d="M 204 114 H 264" fill="none" stroke="${c.cyan}" stroke-width="1.6" stroke-dasharray="4 4"/>
    <path id="sFlow2" d="M 604 114 H 664" fill="none" stroke="${c.green}" stroke-width="1.6" stroke-dasharray="4 4"/>

    <circle r="3.8" fill="${c.cyan}"><animateMotion dur="1.8s" repeatCount="indefinite"><mpath href="#sFlow1"/></animateMotion></circle>
    <circle r="3.8" fill="${c.green}"><animateMotion dur="1.8s" repeatCount="indefinite"><mpath href="#sFlow2"/></animateMotion></circle>

    <!-- Stage 1: Trigger -->
    <rect x="22" y="64" width="182" height="106" rx="10" fill="${c.panel}" stroke="${c.cyan}" stroke-opacity="0.55" stroke-width="1.1"/>
    <text x="36" y="86" class="mono" font-size="9.5" font-weight="700" fill="${c.cyan}">STAGE 01 // INPUT</text>
    <text x="36" y="108" class="sans" font-size="14" font-weight="700" fill="${c.title}">PR &amp; Release Diff</text>
    <text x="36" y="128" class="mono" font-size="9.5" fill="${c.muted}">git diff · .env · SQL</text>
    <text x="36" y="144" class="mono" font-size="9.5" fill="${c.muted}">TSX · Blade · Liquid</text>
    <text x="36" y="160" class="mono" font-size="9.5" fill="${c.green}">Zero npm install wait</text>

    <!-- Stage 2: Parallel Zero-Dep Analyzers -->
    <rect x="264" y="56" width="340" height="122" rx="11" fill="${c.panel}" stroke="${c.purple}" stroke-width="1.35"/>
    <text x="434" y="76" text-anchor="middle" class="mono" font-size="10" font-weight="700" fill="${c.purple}">STAGE 02 // PARALLEL STATIC ANALYZERS</text>
    <rect x="278" y="88" width="150" height="36" rx="6" fill="${c.panel2}" stroke="${c.divider}"/>
    <text x="288" y="104" class="mono" font-size="10" font-weight="700" fill="${c.green}">rtlguard · bidi-guard</text>
    <text x="288" y="118" class="mono" font-size="8.8" fill="${c.muted}">CSS logical &amp; Arabic i18n</text>

    <rect x="440" y="88" width="150" height="36" rx="6" fill="${c.panel2}" stroke="${c.divider}"/>
    <text x="450" y="104" class="mono" font-size="10" font-weight="700" fill="${c.amber}">envpilot · schemapilot</text>
    <text x="450" y="118" class="mono" font-size="8.8" fill="${c.muted}">Secret leaks &amp; SQL locks</text>

    <rect x="278" y="132" width="150" height="36" rx="6" fill="${c.panel2}" stroke="${c.divider}"/>
    <text x="288" y="148" class="mono" font-size="10" font-weight="700" fill="${c.cyan}">changeradar · apptruth</text>
    <text x="288" y="162" class="mono" font-size="8.8" fill="${c.muted}">Breaking diffs &amp; TLS check</text>

    <rect x="440" y="132" width="150" height="36" rx="6" fill="${c.panel2}" stroke="${c.divider}"/>
    <text x="450" y="148" class="mono" font-size="10" font-weight="700" fill="${c.rose}">webhook-verify · bug2fix</text>
    <text x="450" y="162" class="mono" font-size="8.8" fill="${c.muted}">HMAC crypto &amp; traces</text>

    <!-- Stage 3: Proof Output -->
    <rect x="664" y="64" width="234" height="106" rx="10" fill="${c.panel}" stroke="${c.green}" stroke-opacity="0.65" stroke-width="1.2"/>
    <text x="678" y="86" class="mono" font-size="9.5" font-weight="700" fill="${c.green}">STAGE 03 // PROOF OUTPUT</text>
    <text x="678" y="108" class="sans" font-size="14" font-weight="700" fill="${c.title}">SHA-256 Proof Receipt</text>
    <text x="678" y="128" class="mono" font-size="9.5" fill="${c.muted}">GitHub Code Scanning SARIF</text>
    <text x="678" y="144" class="mono" font-size="9.5" fill="${c.muted}">Signed Evidence Passport</text>
    <rect x="678" y="151" width="112" height="14" rx="4" fill="${c.pillBg}"/>
    <text x="734" y="161" text-anchor="middle" class="mono" font-size="8.5" font-weight="700" fill="${c.pillText}">DOGFOODED WEEKLY ✓</text>
  </g>
  <rect x="1" y="1" width="918" height="198" rx="13" fill="none" stroke="${c.border}" stroke-width="1.2"/>
</svg>
`;
}

// ============================================================================
// 5. 3D OPEN-SOURCE ECOSYSTEM ORBIT MAP (51 REPOS · 22 PACKAGES)
// ============================================================================
function renderEcosystemOrbit(mode) {
  const c = palette(mode);
  const isDark = mode === "dark";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 920 280" width="920" height="280" role="img" aria-label="mohmad-dev 3D Open-Source Ecosystem Orbital Map">
  <defs>
    <linearGradient id="eoBg_${mode}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${c.bg1}"/>
      <stop offset="100%" stop-color="${c.bg2}"/>
    </linearGradient>
    <radialGradient id="eoCore_${mode}" cx="50%" cy="52%" r="44%">
      <stop offset="0%" stop-color="${c.green}" stop-opacity="${isDark ? "0.22" : "0.10"}"/>
      <stop offset="55%" stop-color="${c.cyan}" stop-opacity="${isDark ? "0.06" : "0.03"}"/>
      <stop offset="100%" stop-color="${c.green}" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="eoClip_${mode}">
      <rect x="1" y="1" width="918" height="278" rx="14"/>
    </clipPath>
  </defs>
  <style>
    .sans { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; }
    .mono { font-family: ui-monospace, 'JetBrains Mono', 'Cascadia Code', Menlo, Consolas, monospace; }
  </style>
  <g clip-path="url(#eoClip_${mode})">
    <rect x="0" y="0" width="920" height="280" fill="url(#eoBg_${mode})"/>
    <rect x="0" y="0" width="920" height="280" fill="url(#eoCore_${mode})"/>
    <rect x="0" y="0" width="920" height="2.5" fill="${c.teal}"/>

    <!-- 3D Perspective Tilted Orbital Rings -->
    <path id="orbInner" d="M 320 144 A 140 46 0 1 0 600 144 A 140 46 0 1 0 320 144" fill="none" stroke="${c.green}" stroke-opacity="0.48" stroke-width="1.2"/>
    <path id="orbMid" d="M 210 144 A 250 76 0 1 0 710 144 A 250 76 0 1 0 210 144" fill="none" stroke="${c.cyan}" stroke-opacity="0.38" stroke-width="1.15" stroke-dasharray="5 4"/>
    <path id="orbOuter" d="M 90 144 A 370 108 0 1 0 830 144 A 370 108 0 1 0 90 144" fill="none" stroke="${c.purple}" stroke-opacity="0.32" stroke-width="1.1" stroke-dasharray="3 5"/>

    <!-- Smoothly Orbiting 3D Ecosystem Satellites -->
    <circle r="4.5" fill="${c.green}"><animateMotion dur="9s" repeatCount="indefinite"><mpath href="#orbInner"/></animateMotion></circle>
    <circle r="4" fill="${c.cyan}"><animateMotion dur="14s" repeatCount="indefinite"><mpath href="#orbMid"/></animateMotion></circle>
    <circle r="4" fill="${c.amber}"><animateMotion dur="14s" begin="-7s" repeatCount="indefinite"><mpath href="#orbMid"/></animateMotion></circle>
    <circle r="4.5" fill="${c.purple}"><animateMotion dur="20s" repeatCount="indefinite"><mpath href="#orbOuter"/></animateMotion></circle>
    <circle r="4" fill="${c.teal}"><animateMotion dur="20s" begin="-10s" repeatCount="indefinite"><mpath href="#orbOuter"/></animateMotion></circle>

    <!-- Central Core Emblem -->
    <circle cx="460" cy="144" r="46" fill="${c.panel}" stroke="${c.green}" stroke-width="1.5"/>
    <circle cx="460" cy="144" r="38" fill="${c.green}" fill-opacity="0.08" stroke="${c.cyan}" stroke-opacity="0.4" stroke-dasharray="3 3"/>
    <text x="460" y="139" text-anchor="middle" class="mono" font-size="11" font-weight="800" fill="${c.title}">MOHMAD-DEV</text>
    <text x="460" y="155" text-anchor="middle" class="mono" font-size="9" font-weight="700" fill="${c.green}">51 REPOS</text>

    <!-- 4 Orbit Domain Node Callouts (Crisp Non-Overlapping Quadrants) -->
    <!-- Top-Left: Zero-Dep CI CLIs -->
    <rect x="24" y="24" width="218" height="72" rx="10" fill="${c.panel}" stroke="${c.purple}" stroke-opacity="0.55" stroke-width="1.1"/>
    <text x="36" y="43" class="mono" font-size="9.5" font-weight="700" fill="${c.purple}">ORBIT 01 · 11 NPM CI CLIs</text>
    <text x="36" y="61" class="mono" font-size="10.5" font-weight="700" fill="${c.title}">shipproof · rtlguard</text>
    <text x="36" y="78" class="mono" font-size="9.5" fill="${c.muted}">bidi-guard · envpilot · bug2fix</text>

    <!-- Top-Right: Laravel MENA Packagist -->
    <rect x="678" y="24" width="218" height="72" rx="10" fill="${c.panel}" stroke="${c.amber}" stroke-opacity="0.55" stroke-width="1.1"/>
    <text x="690" y="43" class="mono" font-size="9.5" font-weight="700" fill="${c.amber}">ORBIT 02 · 11 LARAVEL PKGs</text>
    <text x="690" y="61" class="mono" font-size="10.5" font-weight="700" fill="${c.title}">arabify · safemigrate</text>
    <text x="690" y="78" class="mono" font-size="9.5" fill="${c.muted}">egypt-pay · stateflow · idempotency</text>

    <!-- Bottom-Left: TypeScript Arabic Toolkits -->
    <rect x="24" y="184" width="218" height="72" rx="10" fill="${c.panel}" stroke="${c.green}" stroke-opacity="0.55" stroke-width="1.1"/>
    <text x="36" y="203" class="mono" font-size="9.5" font-weight="700" fill="${c.green}">ORBIT 03 · 11 TS TOOLKITS</text>
    <text x="36" y="221" class="mono" font-size="10.5" font-weight="700" fill="${c.title}">egypt-id-js (20 contribs)</text>
    <text x="36" y="238" class="mono" font-size="9.5" fill="${c.muted}">arabic-kit · next-rtl-kit · ar-faker</text>

    <!-- Bottom-Right: Production + AI/Security R&D -->
    <rect x="678" y="184" width="218" height="72" rx="10" fill="${c.panel}" stroke="${c.cyan}" stroke-opacity="0.55" stroke-width="1.1"/>
    <text x="690" y="203" class="mono" font-size="9.5" font-weight="700" fill="${c.cyan}">ORBIT 04 · APPS &amp; R&amp;D LAB</text>
    <text x="690" y="221" class="mono" font-size="10.5" font-weight="700" fill="${c.title}">Matrahi · Excellence · Vita</text>
    <text x="690" y="238" class="mono" font-size="9.5" fill="${c.muted}">ACER AppSec · Z.A.C.K. · ACR</text>
  </g>
  <rect x="1" y="1" width="918" height="278" rx="14" fill="none" stroke="${c.border}" stroke-width="1.2"/>
</svg>
`;
}

for (const mode of ["dark", "light"]) {
  for (const pill of [...NAV_PILLS, ...ACTION_PILLS]) {
    writeFileSync(`${dockDir}/${pill.id}-${mode}.svg`, renderDockPill(pill, mode), "utf8");
  }
  for (const div of DIVIDERS) {
    writeFileSync(`${divDir}/${div.id}-${mode}.svg`, renderDivider(div, mode), "utf8");
  }
  for (const t of TROPHIES) {
    writeFileSync(`${trophyDir}/${t.id}-${mode}.svg`, renderTrophy(t, mode), "utf8");
  }
  writeFileSync(`${assetsDir}/xray-matrahi-${mode}.svg`, renderXrayMatrahi(mode), "utf8");
  writeFileSync(`${assetsDir}/xray-shipproof-${mode}.svg`, renderXrayShipproof(mode), "utf8");
  writeFileSync(`${assetsDir}/ecosystem-orbit-${mode}.svg`, renderEcosystemOrbit(mode), "utf8");
}

console.log("Generated MAREI OS unified Dock (24), Circuit Dividers (12), 3D Trophies (8), X-Ray Diagrams (4), and 3D Ecosystem Orbit (2).");

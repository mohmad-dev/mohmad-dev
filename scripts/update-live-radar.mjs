import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = dirname(dirname(fileURLToPath(import.meta.url)));
const assetsDir = `${rootDir}/assets`;
mkdirSync(assetsDir, { recursive: true });

const USERNAME = process.env.GITHUB_REPOSITORY_OWNER || "mohmad-dev";
const TOKEN = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || "";

function esc(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function truncate(str, max) {
  const clean = String(str || "").replace(/\s+/g, " ").trim();
  return clean.length > max ? clean.slice(0, max - 1) + "…" : clean;
}

async function fetchLiveTelemetry() {
  const query = `{
    user(login: "${USERNAME}") {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks { contributionDays { date contributionCount } }
        }
      }
      repositories(first: 8, ownerAffiliations: OWNER, isFork: false, orderBy: {field: PUSHED_AT, direction: DESC}) {
        nodes {
          name
          pushedAt
          primaryLanguage { name }
          defaultBranchRef { target { ... on Commit { messageHeadline committedDate } } }
        }
      }
    }
  }`;

  if (!TOKEN) {
    throw new Error("GITHUB_TOKEN is required to fetch live telemetry.");
  }

  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${TOKEN}`,
      "User-Agent": "mohmad-dev-live-radar",
    },
    body: JSON.stringify({ query }),
  });

  if (!res.ok) {
    throw new Error(`GitHub GraphQL error: HTTP ${res.status}`);
  }
  const json = await res.json();
  if (json.errors) {
    throw new Error(`GraphQL errors: ${JSON.stringify(json.errors)}`);
  }

  const user = json.data.user;
  const allDays = user.contributionsCollection.contributionCalendar.weeks.flatMap((w) => w.contributionDays);
  const last30 = allDays.slice(-30);
  const last7Total = last30.slice(-7).reduce((s, d) => s + d.contributionCount, 0);
  const peakDay = last30.reduce((best, d) => (d.contributionCount > best.contributionCount ? d : best), {
    date: "—",
    contributionCount: 0,
  });

  // Pick latest non-profile original repo so visitors see actual engineering work
  const repos = user.repositories.nodes || [];
  const activeRepo = repos.find((r) => r.name.toLowerCase() !== USERNAME.toLowerCase()) || repos[0];

  const cairoNow = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Cairo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());

  return {
    total12Mo: user.contributionsCollection.contributionCalendar.totalContributions,
    last30,
    last7Total,
    peakDay,
    activeRepoName: activeRepo?.name || "shipproof",
    activeRepoLang: activeRepo?.primaryLanguage?.name || "TypeScript",
    activeCommitMsg: truncate(activeRepo?.defaultBranchRef?.target?.messageHeadline || "chore: active development", 42),
    cairoStamp: `${cairoNow} EET`,
  };
}

function buildEkgPath(days, x0, yBottom, width, height) {
  const maxVal = Math.max(10, ...days.map((d) => d.contributionCount));
  const stepX = width / Math.max(1, days.length - 1);
  const pts = days.map((d, i) => {
    const x = x0 + i * stepX;
    // Slight logarithmic lift so small active days still show visible heartbeat blips alongside 400+ spikes
    const norm = d.contributionCount === 0 ? 0 : Math.pow(d.contributionCount / maxVal, 0.62);
    const y = yBottom - norm * height;
    return [x, y];
  });
  const lineD = pts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const areaD = `${lineD} L${(x0 + width).toFixed(1)},${yBottom.toFixed(1)} L${x0.toFixed(1)},${yBottom.toFixed(1)} Z`;
  const lastPt = pts[pts.length - 1];
  return { lineD, areaD, lastPt };
}

function renderRadar(data, mode) {
  const isDark = mode === "dark";
  const c = isDark
    ? {
        bg1: "#060B11",
        bg2: "#0B131E",
        panel: "#080E16",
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
        pillBg: "#0B2920",
        pillText: "#6EE7B7",
      }
    : {
        bg1: "#FFFFFF",
        bg2: "#F8FAFC",
        panel: "#F8FAFC",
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
        pillBg: "#D1FAE5",
        pillText: "#065F46",
      };

  const { lineD, areaD, lastPt } = buildEkgPath(data.last30, 212, 134, 384, 72);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 920 176" width="920" height="176" role="img" aria-label="Live Coding Heartbeat and EKG Radar (${mode})">
  <defs>
    <linearGradient id="rb_${mode}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${c.bg1}"/>
      <stop offset="100%" stop-color="${c.bg2}"/>
    </linearGradient>
    <linearGradient id="ekgFill_${mode}" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${c.green}" stop-opacity="${isDark ? "0.34" : "0.22"}"/>
      <stop offset="100%" stop-color="${c.green}" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="sweep_${mode}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${c.green}" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="${c.green}" stop-opacity="0"/>
    </linearGradient>
    <clipPath id="rclip_${mode}">
      <rect x="1" y="1" width="918" height="174" rx="14"/>
    </clipPath>
  </defs>
  <style>
    .sans { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; }
    .mono { font-family: ui-monospace, 'JetBrains Mono', 'Cascadia Code', Menlo, Consolas, monospace; }
    .pulse { animation: pulse 2s ease-in-out infinite; }
    .ekg-line { stroke-dasharray: 640; animation: ekgDraw 4.2s ease-in-out infinite; }
    @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }
    @keyframes ekgDraw { 0% { stroke-dashoffset: 640; } 55%, 100% { stroke-dashoffset: 0; } }
    @media (prefers-reduced-motion: reduce) { .pulse, .ekg-line { animation: none !important; stroke-dashoffset: 0 !important; } }
  </style>

  <g clip-path="url(#rclip_${mode})">
    <rect x="0" y="0" width="920" height="176" fill="url(#rb_${mode})"/>
    <rect x="0" y="0" width="920" height="2.5" fill="${c.cyan}"/>

    <!-- === LEFT ZONE: ROTATING LIVE TELEMETRY RADAR === -->
    <g transform="translate(94, 88)">
      <circle cx="0" cy="0" r="56" fill="${c.panel}" stroke="${c.green}" stroke-opacity="0.32" stroke-width="1"/>
      <circle cx="0" cy="0" r="38" fill="none" stroke="${c.green}" stroke-opacity="0.22" stroke-width="1" stroke-dasharray="3 3"/>
      <circle cx="0" cy="0" r="20" fill="none" stroke="${c.cyan}" stroke-opacity="0.25" stroke-width="1"/>
      <line x1="-56" y1="0" x2="56" y2="0" stroke="${c.divider}" stroke-width="0.9"/>
      <line x1="0" y1="-56" x2="0" y2="56" stroke="${c.divider}" stroke-width="0.9"/>

      <!-- Rotating radar sweep wedge -->
      <g>
        <path d="M 0 0 L 0 -55 A 55 55 0 0 1 48 -27 Z" fill="url(#sweep_${mode})"/>
        <line x1="0" y1="0" x2="0" y2="-55" stroke="${c.green}" stroke-width="1.6"/>
        <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="4.8s" repeatCount="indefinite"/>
      </g>

      <!-- Live Radar Blips -->
      <circle cx="24" cy="-22" r="3.2" fill="${c.green}" class="pulse"/>
      <circle cx="-30" cy="14" r="2.6" fill="${c.cyan}" class="pulse"/>
      <circle cx="16" cy="30" r="2.6" fill="${c.amber}" class="pulse"/>
      <circle cx="0" cy="0" r="3.8" fill="${c.green}"/>
    </g>
    <text x="94" y="160" text-anchor="middle" class="mono" font-size="9" font-weight="700" fill="${c.green}">RADAR // ACTIVE</text>

    <!-- Vertical Divider 1 -->
    <line x1="184" y1="20" x2="184" y2="156" stroke="${c.divider}" stroke-width="1"/>

    <!-- === CENTER ZONE: REAL 30-DAY COMMIT EKG WAVEFORM === -->
    <circle cx="214" cy="28" r="3.5" fill="${c.green}" class="pulse"/>
    <text x="225" y="32" class="mono" font-size="10.5" font-weight="700" fill="${c.green}">30-DAY COMMIT EKG</text>
    <text x="596" y="32" text-anchor="end" class="mono" font-size="10" font-weight="700" fill="${c.cyan}">7D: ${data.last7Total.toLocaleString("en-US")} · PEAK: ${data.peakDay.contributionCount}/DAY</text>

    <!-- Subtle EKG Baseline Grid -->
    <line x1="212" y1="62" x2="596" y2="62" stroke="${c.divider}" stroke-width="0.8" stroke-dasharray="2 4"/>
    <line x1="212" y1="98" x2="596" y2="98" stroke="${c.divider}" stroke-width="0.8" stroke-dasharray="2 4"/>
    <line x1="212" y1="134" x2="596" y2="134" stroke="${c.divider}" stroke-width="1"/>

    <!-- Waveform Area + Animated Pulse Stroke -->
    <path d="${areaD}" fill="url(#ekgFill_${mode})"/>
    <path d="${lineD}" fill="none" stroke="${c.green}" stroke-opacity="0.28" stroke-width="2"/>
    <path d="${lineD}" fill="none" stroke="${c.green}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="ekg-line"/>

    <!-- Current Heartbeat Tip Dot -->
    <circle cx="${lastPt[0].toFixed(1)}" cy="${lastPt[1].toFixed(1)}" r="4.2" fill="${c.cyan}" class="pulse"/>

    <text x="212" y="155" class="mono" font-size="9" fill="${c.muted}">${esc(data.last30[0]?.date || "")}</text>
    <text x="404" y="155" text-anchor="middle" class="mono" font-size="9" fill="${c.dim}">12MO TOTAL: ${data.total12Mo.toLocaleString("en-US")} CONTRIBUTIONS</text>
    <text x="596" y="155" text-anchor="end" class="mono" font-size="9" fill="${c.green}">TODAY</text>

    <!-- Vertical Divider 2 -->
    <line x1="622" y1="20" x2="622" y2="156" stroke="${c.divider}" stroke-width="1"/>

    <!-- === RIGHT ZONE: NOW BUILDING LIVE CARD === -->
    <rect x="642" y="20" width="96" height="20" rx="10" fill="${c.pillBg}" stroke="${c.green}" stroke-opacity="0.45"/>
    <text x="690" y="33" text-anchor="middle" class="mono" font-size="9" font-weight="700" fill="${c.pillText}">NOW BUILDING</text>
    <text x="898" y="33" text-anchor="end" class="mono" font-size="9.5" fill="${c.amber}">${esc(data.activeRepoLang)}</text>

    <text x="642" y="68" class="sans" font-size="19" font-weight="800" fill="${c.title}">${esc(data.activeRepoName)}</text>
    <text x="642" y="92" class="mono" font-size="10" fill="${c.muted}">LATEST COMMIT:</text>
    <text x="642" y="110" class="mono" font-size="10.2" fill="${c.cyan}">${esc(data.activeCommitMsg)}</text>

    <line x1="642" y1="126" x2="898" y2="126" stroke="${c.divider}" stroke-width="1"/>
    <text x="642" y="146" class="mono" font-size="9.5" fill="${c.muted}">SYNCED: ${esc(data.cairoStamp)}</text>
    <text x="642" y="161" class="mono" font-size="9" fill="${c.dim}">AUTO-UPDATED VIA GITHUB ACTIONS</text>
  </g>
  <rect x="1" y="1" width="918" height="174" rx="14" fill="none" stroke="${c.border}" stroke-width="1.2"/>
</svg>
`;
}

const data = await fetchLiveTelemetry();
writeFileSync(`${assetsDir}/live-radar-dark.svg`, renderRadar(data, "dark"), "utf8");
writeFileSync(`${assetsDir}/live-radar-light.svg`, renderRadar(data, "light"), "utf8");
console.log(`Generated Live Radar SVGs — repo=${data.activeRepoName}, 12mo=${data.total12Mo}, 7d=${data.last7Total}, peak=${data.peakDay.contributionCount}`);

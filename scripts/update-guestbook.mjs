import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = dirname(dirname(fileURLToPath(import.meta.url)));
const dataPath = `${rootDir}/data/guestbook.json`;
const assetsDir = `${rootDir}/assets`;
mkdirSync(assetsDir, { recursive: true });

function esc(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function sanitize(str, maxLen) {
  return String(str || "")
    .replace(/[\r\n\t]+/g, " ")
    .replace(/[<>`]/g, "")
    .trim()
    .slice(0, maxLen);
}

const state = JSON.parse(readFileSync(dataPath, "utf8"));

// Optional CLI update mode triggered by GitHub Actions on new issue
const issueTitle = process.env.ISSUE_TITLE || "";
const issueAuthor = sanitize(process.env.ISSUE_AUTHOR || "", 32);
let actionNote = "";

if (issueTitle && issueAuthor) {
  const lower = issueTitle.trim().toLowerCase();
  const today = new Date().toISOString().slice(0, 10);

  if (lower.startsWith("guestbook:")) {
    const rawMsg = issueTitle.slice(issueTitle.indexOf(":") + 1);
    const msg = sanitize(rawMsg, 64);
    if (msg.length >= 2) {
      // Prevent duplicate consecutive spam from same user
      state.entries = [
        { user: issueAuthor, message: msg, date: today },
        ...state.entries.filter((e) => !(e.user === issueAuthor && e.message === msg)),
      ].slice(0, 5);
      actionNote = `Signed live terminal as @${issueAuthor}: "${msg}"`;
    }
  } else if (lower.startsWith("endorse:")) {
    const rawSkill = sanitize(issueTitle.slice(issueTitle.indexOf(":") + 1), 24).toLowerCase();
    const map = {
      laravel: "Laravel",
      "next.js": "Next.js",
      nextjs: "Next.js",
      oss: "OSS CLIs",
      "oss clis": "OSS CLIs",
      rtl: "RTL/AR",
      "rtl/ar": "RTL/AR",
      arabic: "RTL/AR",
      appsec: "AppSec",
      security: "AppSec",
    };
    const key = map[rawSkill];
    if (key) {
      state.endorsements[key] = (state.endorsements[key] || 0) + 1;
      actionNote = `Endorsed ${key} (+1) from @${issueAuthor} (now ${state.endorsements[key]})`;
    }
  }

  writeFileSync(dataPath, JSON.stringify(state, null, 2) + "\n", "utf8");
}

function renderGuestbook(mode) {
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
        rose: "#FB7185",
        teal: "#2DD4BF",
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
        rose: "#E11D48",
        teal: "#0D9488",
        pillBg: "#D1FAE5",
        pillText: "#065F46",
      };

  const skills = [
    { name: "Laravel", color: c.rose },
    { name: "Next.js", color: c.cyan },
    { name: "OSS CLIs", color: c.purple },
    { name: "RTL/AR", color: c.amber },
    { name: "AppSec", color: c.teal },
  ];

  const entries = (state.entries || []).slice(0, 5);
  const rowCount = Math.max(2, entries.length);
  const promptY = 66 + rowCount * 24 + 10;
  const chipY = promptY + 14;
  const totalH = chipY + 46;

  const skillChips = skills
    .map((s, i) => {
      const x = 22 + i * 176;
      const count = state.endorsements[s.name] || 0;
      return `<g>
      <rect x="${x}" y="${chipY}" width="166" height="28" rx="7" fill="${c.panel}" stroke="${c.divider}" stroke-width="1"/>
      <circle cx="${x + 14}" cy="${chipY + 14}" r="3" fill="${s.color}"/>
      <text x="${x + 25}" y="${chipY + 17.5}" class="mono" font-size="10.2" font-weight="700" fill="${c.title}">${esc(s.name)}</text>
      <rect x="${x + 116}" y="${chipY + 5.5}" width="42" height="17" rx="5" fill="${s.color}" fill-opacity="${isDark ? "0.14" : "0.12"}"/>
      <text x="${x + 137}" y="${chipY + 17}" text-anchor="middle" class="mono" font-size="9.5" font-weight="700" fill="${s.color}">+${count}</text>
    </g>`;
    })
    .join("\n    ");

  const rowsSvg = entries
    .map((e, i) => {
      const y = 72 + i * 24;
      return `<text x="24" y="${y}" class="mono" font-size="10.5" fill="${c.dim}">[${esc(e.date)}]</text>
    <text x="114" y="${y}" class="mono" font-size="10.5" font-weight="700" fill="${c.green}">@${esc(e.user)}</text>
    <text x="234" y="${y}" class="mono" font-size="10.5" fill="${c.cyan}">❯</text>
    <text x="248" y="${y}" class="mono" font-size="10.5" fill="${c.text}">${esc(e.message)}</text>`;
    })
    .join("\n    ");

  const hintRow = entries.length < 2
    ? `<text x="24" y="96" class="mono" font-size="10.5" fill="${c.dim}">[auto-sync]</text>
    <text x="114" y="96" class="mono" font-size="10.5" font-weight="700" fill="${c.amber}">@actions</text>
    <text x="234" y="96" class="mono" font-size="10.5" fill="${c.cyan}">❯</text>
    <text x="248" y="96" class="mono" font-size="10.5" fill="${c.muted}">Click Sign Terminal or +1 Vote below — updates README in ~15s!</text>`
    : "";

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 920 ${totalH}" width="920" height="${totalH}" role="img" aria-label="Interactive Multiplayer Visitor Terminal Log (${mode})">
  <defs>
    <linearGradient id="gb_${mode}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${c.bg1}"/>
      <stop offset="100%" stop-color="${c.bg2}"/>
    </linearGradient>
    <clipPath id="gbclip_${mode}">
      <rect x="1" y="1" width="918" height="${totalH - 2}" rx="14"/>
    </clipPath>
  </defs>
  <style>
    .mono { font-family: ui-monospace, 'JetBrains Mono', 'Cascadia Code', Menlo, Consolas, monospace; }
    .pulse { animation: pulse 2s ease-in-out infinite; }
    .blink { animation: blink 1.1s steps(1, end) infinite; }
    @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }
    @keyframes blink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
    @media (prefers-reduced-motion: reduce) { .pulse, .blink { animation: none !important; } }
  </style>
  <g clip-path="url(#gbclip_${mode})">
    <rect x="0" y="0" width="920" height="${totalH}" fill="url(#gb_${mode})"/>
    <rect x="0" y="0" width="920" height="2.5" fill="${c.amber}"/>

    <!-- Header Bar -->
    <circle cx="24" cy="27" r="3.6" fill="${c.green}" class="pulse"/>
    <text x="36" y="31" class="mono" font-size="11" font-weight="700" fill="${c.title}">MULTIPLAYER VISITOR LOG // LIVE GITHUB ACTIONS TERMINAL</text>
    <rect x="752" y="16" width="146" height="22" rx="11" fill="${c.pillBg}" stroke="${c.green}" stroke-opacity="0.45"/>
    <text x="825" y="30" text-anchor="middle" class="mono" font-size="9.5" font-weight="700" fill="${c.pillText}">INTERACTIVE · OPEN</text>
    <line x1="22" y1="46" x2="898" y2="46" stroke="${c.divider}" stroke-width="1"/>

    <!-- Live Visitor Log Stream -->
    ${rowsSvg}
    ${hintRow}

    <!-- Live Waiting Prompt -->
    <text x="24" y="${promptY}" class="mono" font-size="10" fill="${c.muted}">❯ awaiting next visitor signal via 1-click button below</text>
    <rect x="378" y="${promptY - 10}" width="7.5" height="12.5" rx="1" fill="${c.green}" class="blink"/>
    <text x="898" y="${promptY}" text-anchor="end" class="mono" font-size="9.5" fill="${c.amber}">STACK ENDORSEMENTS (LIVE COUNTERS)</text>

    <!-- Stack Endorsement Live Counters -->
    ${skillChips}
  </g>
  <rect x="1" y="1" width="918" height="${totalH - 2}" rx="14" fill="none" stroke="${c.border}" stroke-width="1.2"/>
</svg>
`;
}

writeFileSync(`${assetsDir}/guestbook-dark.svg`, renderGuestbook("dark"), "utf8");
writeFileSync(`${assetsDir}/guestbook-light.svg`, renderGuestbook("light"), "utf8");
console.log(actionNote || "Rendered Guestbook Dark & Light SVGs from data/guestbook.json.");

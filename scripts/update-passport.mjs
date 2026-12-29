import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ENDPOINTS = [
  { label: "Portfolio", url: "https://portfolio-mohamed-marei-d284.vercel.app/" },
  { label: "Matrahi", url: "https://matrahi.co190.com" },
  { label: "MagicOFit", url: "https://www.magicofit.shop" },
  { label: "DevWall", url: "https://mohmad-dev.github.io/arabic-dev-wall/" },
];

function esc(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function runShipProof() {
  const args = ["-y", "@mohmad-dev/shipproof", "check", ".", "--skip", "manifest", "--format", "json"];
  if (process.argv.includes("--allow-dirty")) {
    args.push("--allow-dirty");
  }
  const isWin = process.platform === "win32";
  const cmd = isWin ? "npx.cmd" : "npx";
  let stdout = "";
  try {
    stdout = execFileSync(cmd, args, {
      encoding: "utf8",
      shell: isWin,
      stdio: ["ignore", "pipe", "pipe"],
    });
  } catch (err) {
    stdout = err.stdout ? String(err.stdout) : "";
    if (!stdout.trim().startsWith("{")) {
      throw err;
    }
  }
  return JSON.parse(stdout);
}

async function probeEndpoint({ label, url }) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  const start = Date.now();
  try {
    const res = await fetch(url, {
      method: "GET",
      redirect: "follow",
      signal: controller.signal,
      headers: { "user-agent": "mohmad-dev-live-passport/1.0" },
    });
    const ms = Date.now() - start;
    const ok = res.status >= 200 && res.status < 400;
    return { label, code: `${res.status}`, ok, ms };
  } catch {
    return { label, code: "ERR", ok: false, ms: null };
  } finally {
    clearTimeout(timer);
  }
}

function renderPassportSvg({ mode, report, checks }) {
  const isDark = mode === "dark";
  const palette = isDark
    ? {
        bg: "#090F15",
        border: "#1E3230",
        headerBg: "#0D171C",
        text: "#E2E8F0",
        muted: "#7E93A6",
        accent: "#34D399",
        badgeBg: "#0B2920",
        badgeStroke: "#10B981",
        badgeText: "#6EE7B7",
        warnText: "#FBBF24",
        errText: "#F87171",
        pillBg: "#0E1A22",
        pillStroke: "#1E3240",
      }
    : {
        bg: "#F8FAFC",
        border: "#CBD5E1",
        headerBg: "#ECFDF5",
        text: "#0F172A",
        muted: "#475569",
        accent: "#059669",
        badgeBg: "#D1FAE5",
        badgeStroke: "#059669",
        badgeText: "#065F46",
        warnText: "#B45309",
        errText: "#DC2626",
        pillBg: "#FFFFFF",
        pillStroke: "#CBD5E1",
      };

  const dateUtc = (report.timestamp || new Date().toISOString()).slice(0, 10);
  const version = esc(report.version || "1.5.1");
  const commit = esc(report.git?.commit || "main");
  const receipt = esc(report.receiptHash ? String(report.receiptHash).slice(0, 14) : "n/a");
  const gateLabel = report.passed ? "PASS" : `CHECK(${report.summary?.errors ?? 0})`;
  const gateColor = report.passed ? palette.badgeText : palette.warnText;

  const pillWidth = 201;
  const pillGap = 16;
  const startX = 24;

  const probePills = checks
    .map((c, idx) => {
      const x = startX + idx * (pillWidth + pillGap);
      const dotColor = c.ok ? palette.accent : palette.errText;
      const msText = c.ms !== null ? `${c.ms}ms` : "down";
      return [
        `<rect x="${x}" y="52" width="${pillWidth}" height="28" rx="6" fill="${palette.pillBg}" stroke="${palette.pillStroke}" stroke-width="1"/>`,
        `<circle cx="${x + 14}" cy="66" r="3.5" fill="${dotColor}"/>`,
        `<text x="${x + 25}" y="70" class="mono" font-size="11" font-weight="600" fill="${palette.text}">${esc(c.label)}</text>`,
        `<text x="${x + pillWidth - 10}" y="70" text-anchor="end" class="mono" font-size="10.5" fill="${palette.muted}">${esc(c.code)} · ${esc(msText)}</text>`,
      ].join("\n    ");
    })
    .join("\n    ");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 94" width="900" height="94" role="img" aria-label="Live ShipProof Engineering Passport (${mode})">
  <style>
    .mono { font-family: ui-monospace, 'Cascadia Code', 'JetBrains Mono', 'SFMono-Regular', Menlo, Consolas, monospace; }
  </style>
  <rect x="1" y="1" width="898" height="92" rx="10" fill="${palette.bg}" stroke="${palette.border}" stroke-width="1.1"/>
  <path d="M11 1 H889 Q899 1 899 11 V39 H1 V11 Q1 1 11 1 Z" fill="${palette.headerBg}"/>
  <line x1="1" y1="39" x2="899" y2="39" stroke="${palette.border}" stroke-width="1"/>

  <text x="24" y="24" class="mono" font-size="11.5" font-weight="700" fill="${palette.accent}">$</text>
  <text x="38" y="24" class="mono" font-size="11.5" fill="${palette.text}">npx @mohmad-dev/shipproof check .</text>

  <rect x="292" y="10" width="58" height="20" rx="5" fill="${palette.badgeBg}" stroke="${palette.badgeStroke}" stroke-opacity="0.45"/>
  <text x="321" y="24" text-anchor="middle" class="mono" font-size="10.5" font-weight="700" fill="${gateColor}">${esc(gateLabel)}</text>

  <text x="364" y="24" class="mono" font-size="11" fill="${palette.muted}">v${version} · sha256:${receipt} · @${commit}</text>
  <text x="876" y="24" text-anchor="end" class="mono" font-size="10.5" fill="${palette.muted}">${esc(dateUtc)} UTC</text>

  <g>
    ${probePills}
  </g>
</svg>
`;
}

async function main() {
  const report = runShipProof();
  const checks = await Promise.all(ENDPOINTS.map(probeEndpoint));

  const rootDir = dirname(dirname(fileURLToPath(import.meta.url)));
  const assetsDir = `${rootDir}/assets`;
  mkdirSync(assetsDir, { recursive: true });

  writeFileSync(`${assetsDir}/passport-dark.svg`, renderPassportSvg({ mode: "dark", report, checks }), "utf8");
  writeFileSync(`${assetsDir}/passport-light.svg`, renderPassportSvg({ mode: "light", report, checks }), "utf8");

  console.log("Generated assets/passport-dark.svg and assets/passport-light.svg | receipt:", report.receiptHash);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

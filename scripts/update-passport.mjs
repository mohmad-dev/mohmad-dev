import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

const START_MARKER = "<!-- LIVE_PASSPORT:START -->";
const END_MARKER = "<!-- LIVE_PASSPORT:END -->";

const ENDPOINTS = [
  { name: "Portfolio", url: "https://portfolio-mohamed-marei-d284.vercel.app/" },
  { name: "Matrahi Real Estate", url: "https://matrahi.co190.com" },
  { name: "MagicOFit Store", url: "https://www.magicofit.shop" },
  { name: "Arabic Dev Wall", url: "https://mohmad-dev.github.io/arabic-dev-wall/" },
];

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

async function probeEndpoint({ name, url }) {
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
    return { name, url, status: ok ? `HTTP ${res.status}` : `HTTP ${res.status}`, ok, ms };
  } catch {
    return { name, url, status: "Unreachable", ok: false, ms: null };
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  const report = runShipProof();
  const checks = await Promise.all(ENDPOINTS.map(probeEndpoint));

  const dateUtc = (report.timestamp || new Date().toISOString()).slice(0, 10);
  const commit = report.git?.commit || "unknown";
  const receiptShort = report.receiptHash ? `\`${String(report.receiptHash).slice(0, 16)}\`` : "`n/a`";
  const gateStatus = report.passed ? "PASS" : `CHECK (${report.summary?.errors ?? 0} errors)`;
  const warnings = report.summary?.warnings ?? 0;

  const rows = checks
    .map((c) => {
      const icon = c.ok ? "Live" : "Check";
      const latency = c.ms !== null ? `${c.ms} ms` : "—";
      return `| [${c.name}](${c.url}) | ${icon} (${c.status}) | ${latency} |`;
    })
    .join("\n");

  const block = [
    START_MARKER,
    `> **Dogfooded with [\`@mohmad-dev/shipproof\`](https://github.com/mohmad-dev/shipproof) v${report.version || "1.0.0"}** · Gate: **${gateStatus}** (${warnings} warnings) · Commit: \`${commit}\` · SHA-256 Receipt: ${receiptShort} · Audited: \`${dateUtc} UTC\``,
    "",
    "| Live Surface | Probe Status | Response |",
    "| :--- | :--- | :--- |",
    rows,
    END_MARKER,
  ].join("\n");

  const readmePath = new URL("../README.md", import.meta.url);
  const current = readFileSync(readmePath, "utf8");
  const startIdx = current.indexOf(START_MARKER);
  const endIdx = current.indexOf(END_MARKER);

  if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) {
    throw new Error("LIVE_PASSPORT markers not found in README.md");
  }

  const updated =
    current.slice(0, startIdx) + block + current.slice(endIdx + END_MARKER.length);

  if (updated !== current) {
    writeFileSync(readmePath, updated, "utf8");
    console.log("Updated README.md with fresh Live Passport receipt:", report.receiptHash);
  } else {
    console.log("README.md Live Passport is already up to date.");
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

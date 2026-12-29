<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/hero-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/hero-light.svg" />
  <img alt="Mohamed Ahmed Marei — Cyber Terminal Header" src="./assets/hero-dark.svg" width="100%" />
</picture>

<br/>

<code><a href="https://portfolio-mohamed-marei-d284.vercel.app/">↗ portfolio</a></code>
&nbsp;·&nbsp;
<code><a href="https://matrahi.co190.com">↗ matrahi.co190.com</a></code>
&nbsp;·&nbsp;
<code><a href="https://www.magicofit.shop">↗ magicofit.shop</a></code>
&nbsp;·&nbsp;
<code><a href="https://mohmad-dev.github.io/arabic-dev-wall/">↗ arabic-dev-wall</a></code>
&nbsp;·&nbsp;
<code><a href="https://www.npmjs.com/~mohmad-dev">↗ npm</a></code>
&nbsp;·&nbsp;
<code><a href="https://packagist.org/packages/mohmad-dev/">↗ packagist</a></code>

<br/>

<a href="./.github/workflows/live-passport.yml">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/passport-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./assets/passport-light.svg" />
    <img alt="Live ShipProof Engineering Passport" src="./assets/passport-dark.svg" width="100%" />
  </picture>
</a>

</div>

---

### `01 // ARCHITECTURE TREE`

```text
~/mohmad-dev
├── production/         # Arabic/RTL SaaS, ERP/CRM, real estate & headless commerce
│   ├── matrahi         -> Laravel 13 (9-domain monolith) + 3D MapLibre + Flutter
│   ├── excellence-erp  -> Laravel 13 + Filament 5.7 + PostgreSQL (79 PHPUnit tests)
│   ├── vita-clinic     -> Next.js 15 + Drizzle ORM + Multi-Tenant AES-256 SaaS
│   └── magicofit       -> Next.js 16 + Medusa v2 + Redis bilingual storefront
│
├── ci-safety-clis/     # Zero-dependency release gates, linters & SARIF static analyzers
│   ├── shipproof       -> Pre-ship release gate + verifiable SHA-256 receipt
│   ├── rtlguard        -> CSS logical properties, RTL & bidi static linter
│   ├── bidi-guard      -> Arabic i18n QA (ar/en drift, 6-form CLDR plurals)
│   ├── envpilot        -> .env secret-leak & config-drift auditor
│   ├── schemapilot     -> SQL / Prisma / Drizzle / Laravel migration lock analyzer
│   └── changeradar · codepassport · apptruth · bug2fix · dataforge · webhook-verify
│
├── mena-oss/           # Open-source infrastructure for Arabic & Egyptian developers
│   ├── typescript/     -> egypt-id-js (v1.28 · 20 contributors), arabic-kit, next-rtl-kit
│   └── laravel/        -> arabify, egypt-pay, arabic-invoices (ZATCA), whatsapp-otp, safemigrate
│
└── rd-lab/             # Edge AI, MCP registries & local autonomous AppSec agents
    ├── agent-registry  -> Reproducible compatibility evidence for MCP & agent skills
    ├── acer-appsec     -> FastAPI + Ollama + ChromaDB defensive security agent
    └── zack-edge-ai    -> OpenCV + YOLOv8 + LangGraph + ESP32/FreeRTOS tracking
```

---

### `02 // QUICK RUN`

```bash
npx @mohmad-dev/shipproof check .   # audit git, docs, secrets, CI & emit SHA-256 receipt
npx @mohmad-dev/rtlguard            # catch ml-/pl-/left- & broken Arabic bidi in CI
npx @mohmad-dev/envpilot            # detect .env drift & NEXT_PUBLIC_ secret leaks
npx @mohmad-dev/bug2fix             # offline stack-trace parser & fix-plan generator
```

---

### `03 // FLAGSHIP REPOSITORIES`

- **`[OSS·20 CONTRIBUTORS]`** [**`egypt-id-js`**](https://github.com/mohmad-dev/egypt-id-js) `v1.28.0` — Zero-dependency 14-digit Egyptian National ID parser, validator & safe redaction · [`npm`](https://www.npmjs.com/package/@mohmad-dev/egypt-id-js)
- **`[CI·RELEASE GATE]`** [**`shipproof`**](https://github.com/mohmad-dev/shipproof) `v1.5.1` — Pre-ship release gate & deterministic SHA-256 proof receipts · [`npm`](https://www.npmjs.com/package/@mohmad-dev/shipproof)
- **`[CI·RTL LINTER]`** [**`rtlguard`**](https://github.com/mohmad-dev/rtlguard) `v1.14.0` — Catch physical CSS classes & broken Arabic/bidi in Next.js, Tailwind & Laravel · [`npm`](https://www.npmjs.com/package/@mohmad-dev/rtlguard)
- **`[PROD·REAL ESTATE]`** [**`dara-real-estate`**](https://github.com/mohmad-dev/dara-real-estate) — Matrahi 9-domain Laravel 13 modular monolith, 3D MapLibre & Flutter · [`live`](https://matrahi.co190.com)
- **`[PROD·CRM/ERP]`** [**`excellence-crm-erp-showcase`**](https://github.com/mohmad-dev/excellence-crm-erp-showcase) — Laravel 13 + Filament 5.7 operations ERP verified by 79 PHPUnit tests · [`demo`](https://excellence-crm-system.vercel.app/admin)
- **`[PROD·HEALTHCARE]`** [**`vita-clinic-saas`**](https://github.com/mohmad-dev/aafi-clinic-saas-showcase) *(formerly AAFI)* — Multi-tenant Next.js 15 + Drizzle ORM + AES-256 clinic SaaS
- **`[PROD·COMMERCE]`** [**`magicofit`**](https://github.com/mohmad-dev/magicofit) — Bilingual RTL/LTR Next.js 16 + Medusa v2 headless store · [`live`](https://www.magicofit.shop)
- **`[AI·REGISTRY]`** [**`agent-compatibility-registry`**](https://github.com/mohmad-dev/agent-compatibility-registry) — Evidence-backed compatibility registry for MCP servers & agent skills
- **`[SEC·AGENT]`** [**`acer-security-agent-showcase`**](https://github.com/mohmad-dev/acer-security-agent-showcase) — Local autonomous defensive AppSec agent (FastAPI · Ollama · ChromaDB · OWASP)
- **`[EDGE·ROBOTICS]`** [**`zack-edge-ai-showcase`**](https://github.com/mohmad-dev/zack-edge-ai-showcase) — YOLOv8 + Kalman + PID tracking & ESP32/FreeRTOS firmware

---

### `04 // OPEN-SOURCE INDEX`

<details>
<summary><code>$ ls ~/ci-safety-clis</code> — 11 zero-dependency TypeScript / CI tools</summary>

- [**`shipproof`**](https://github.com/mohmad-dev/shipproof) (`npm`) — Pre-ship release readiness gate & SHA-256 receipts
- [**`rtlguard`**](https://github.com/mohmad-dev/rtlguard) (`npm`) — RTL, CSS logical properties & bidi static linter
- [**`bidi-guard`**](https://github.com/mohmad-dev/bidi-guard) (`npm`) — Arabic i18n QA (`ar/en` drift, 6-form CLDR plurals, isolates)
- [**`envpilot`**](https://github.com/mohmad-dev/envpilot) (`npm`) — `.env` secret-leak scanner & Laravel/Next.js config validator
- [**`webhook-verify`**](https://github.com/mohmad-dev/webhook-verify) (`npm`) — Web Crypto webhook HMAC verification (Stripe, GitHub, Shopify, Slack)
- [**`bug2fix`**](https://github.com/mohmad-dev/bug2fix) (`npm`) — Offline stack-trace parser & fix-plan generator
- [**`schemapilot`**](https://github.com/mohmad-dev/schemapilot) — Migration lock/downtime linter & drift detector (SQL, Prisma, Drizzle, Laravel)
- [**`changeradar`**](https://github.com/mohmad-dev/changeradar) — Breaking-change & release impact analyzer for Git diffs
- [**`codepassport`**](https://github.com/mohmad-dev/codepassport) — Repository health, architecture & trust passport generator
- [**`apptruth`**](https://github.com/mohmad-dev/apptruth) — Live production HTTP contracts, security headers & TLS verifier
- [**`dataforge`**](https://github.com/mohmad-dev/dataforge) — Deterministic relational test-data & seed generator (PII masking, EN/AR)

</details>

<details>
<summary><code>$ ls ~/mena-oss/laravel</code> — 11 Laravel / PHP packages on Packagist & GitHub</summary>

- [**`arabify`**](https://github.com/mohmad-dev/arabify) · [**`arabic-helpers`**](https://github.com/mohmad-dev/arabic-helpers) · [**`laravel-safemigrate`**](https://github.com/mohmad-dev/laravel-safemigrate) · [**`laravel-idempotency`**](https://github.com/mohmad-dev/laravel-idempotency) · [**`laravel-stateflow`**](https://github.com/mohmad-dev/laravel-stateflow)
- [**`laravel-egypt-pay`**](https://github.com/mohmad-dev/laravel-egypt-pay) · [**`laravel-whatsapp-otp`**](https://github.com/mohmad-dev/laravel-whatsapp-otp) · [**`laravel-arabic-invoices`**](https://github.com/mohmad-dev/laravel-arabic-invoices) · [**`laravel-arabic-numbers`**](https://github.com/mohmad-dev/laravel-arabic-numbers) · [**`laravel-egypt-id`**](https://github.com/mohmad-dev/laravel-egypt-id) · [**`laravel-sanctum-next-starter`**](https://github.com/mohmad-dev/laravel-sanctum-next-starter)

</details>

<details>
<summary><code>$ ls ~/mena-oss/typescript</code> — Arabic TypeScript toolkits & community hubs</summary>

- [**`egypt-id-js`**](https://github.com/mohmad-dev/egypt-id-js) (`npm`) · [**`arabic-helpers-js`**](https://github.com/mohmad-dev/arabic-helpers-js) (`npm`) · [**`arabify-js`**](https://github.com/mohmad-dev/arabify-js) (`npm`) · [**`arabic-kit`**](https://github.com/mohmad-dev/arabic-kit) · [**`next-rtl-kit`**](https://github.com/mohmad-dev/next-rtl-kit)
- [**`eg-phone-js`**](https://github.com/mohmad-dev/eg-phone-js) · [**`arabic-money-js`**](https://github.com/mohmad-dev/arabic-money-js) · [**`arabic-amount-words-js`**](https://github.com/mohmad-dev/arabic-amount-words-js) · [**`arabic-slug-js`**](https://github.com/mohmad-dev/arabic-slug-js) · [**`arabic-slugify-cli`**](https://github.com/mohmad-dev/arabic-slugify-cli) · [**`ar-faker`**](https://github.com/mohmad-dev/ar-faker)
- **Community:** [**`awesome-arabic-dev`**](https://github.com/mohmad-dev/awesome-arabic-dev) · [**`arabic-dev-wall`**](https://mohmad-dev.github.io/arabic-dev-wall/) · [**`ai-evolution-3d-presentation`**](https://github.com/mohmad-dev/ai-evolution-3d-presentation)

</details>

---

```bash
# upstream contributions: Arabic (ar_EG) localization, RTL/bidi & code quality (Ant Design, Adobe React Spectrum, etc.)
# open to collaboration -> https://github.com/search?q=user%3Amohmad-dev+label%3A%22good+first+issue%22+is%3Aopen&type=issues
```

<div align="center">

# Mohamed Ahmed Marei

**Systems-Minded Full-Stack Engineer · Open-Source Toolmaker · CS Sophomore at Nahda University, Egypt**

Building **production Arabic/RTL SaaS & ERP systems**, **zero-dependency CI & release-safety CLIs**, and **open-source MENA developer infrastructure** — with upstream RTL/bidi/i18n contributions and side explorations in **Edge AI, Agent Tooling & Defensive AppSec**.

[Portfolio](https://portfolio-mohamed-marei-d284.vercel.app/) · [Matrahi Live](https://matrahi.co190.com) · [Arabic Dev Wall](https://mohmad-dev.github.io/arabic-dev-wall/) · [Packagist](https://packagist.org/packages/mohmad-dev/) · [npm (`@mohmad-dev`)](https://www.npmjs.com/~mohmad-dev)

</div>

---

## Engineering Architecture at a Glance

My repositories aren't isolated experiments — they form a connected engineering ecosystem where **production pain points become reusable, zero-dependency open-source tools**:

```mermaid
flowchart LR
    subgraph PROD["1. Production Systems"]
        P1["Matrahi Real Estate<br/>Laravel 13 · MapLibre · Flutter"]
        P2["Excellence CRM/ERP<br/>Laravel 13 · Filament · 79 Tests"]
        P3["Vita Clinic SaaS<br/>Next.js 15 · Drizzle · Multi-Tenant"]
        P4["MagicOFit<br/>Next.js 16 · Medusa v2 · RTL/LTR"]
    end

    subgraph CI["2. Zero-Dependency CI & Release Safety"]
        C1["shipproof & apptruth<br/>SHA-256 Gate & Live Health"]
        C2["schemapilot, changeradar & safemigrate<br/>Migration & Diff Risk"]
        C3["envpilot, codepassport & bug2fix<br/>Secrets, Trust & Triage"]
        C4["rtlguard & bidi-guard<br/>RTL / i18n CI Linting"]
    end

    subgraph MENA["3. Arabic & MENA Infrastructure"]
        M1["Laravel Packagist Suite<br/>Paymob/Fawry · ZATCA · OTP · Arabify"]
        M2["TypeScript & Edge Suite<br/>egypt-id-js (20 contributors) · arabic-kit · webhook-verify"]
    end

    subgraph LAB["4. Edge AI, Agents & AppSec R&D"]
        L1["Agent Compatibility Registry<br/>MCP & Skills Evidence Registry"]
        L2["ACER Security Agent<br/>FastAPI · Ollama · ChromaDB"]
        L3["Z.A.C.K. Edge AI<br/>YOLOv8 · LangGraph · ESP32"]
    end

    PROD -->|"extracts real-world guards"| CI
    PROD -->|"extracts regional primitives"| MENA
    CI -->|"protects releases of"| PROD
    MENA -->|"powers"| PROD
    LAB -.->|"research & autonomous workflows"| CI
```

---

## Engineering Principles

- **Zero-Dependency Tooling Where Reliability Matters:** CLI guards and CI linters shouldn't pull 400 transitive packages to audit a `.env` file, verify a webhook HMAC, or lint CSS logical properties.
- **Arabic & RTL as First-Class Architecture:** Bidi isolation, 6-form CLDR Arabic pluralization, ZATCA QR encoding, safe National ID redaction, and Egyptian payment workflows belong in typed, tested packages — not brittle ad-hoc regexes.
- **Evidence Over Assertions:** Prefer verifiable release receipts (`shipproof`), SARIF CI outputs, migration lock analysis (`schemapilot` / `laravel-safemigrate`), and reproducible compatibility checks (`agent-compatibility-registry`) over manual checklists.

---

## Try My Zero-Dependency CLI Tools in 10 Seconds

```bash
# Audit repo readiness, secrets, manifests & generate a SHA-256 release receipt
npx @mohmad-dev/shipproof check .

# Catch physical CSS classes (ml-/pl-/left-) & broken Arabic/bidi in Next.js or Laravel
npx @mohmad-dev/rtlguard

# Detect .env drift, NEXT_PUBLIC_ secret leaks & Laravel config-cache traps
npx @mohmad-dev/envpilot

# Parse stack traces offline & generate structured fix hints (Node, Laravel, Python)
npx @mohmad-dev/bug2fix
```

---

## Live Engineering Passport

Automatically refreshed weekly via [GitHub Actions](.github/workflows/live-passport.yml) running my own `@mohmad-dev/shipproof` release gate against this repository and probing live deployed surfaces:

<!-- LIVE_PASSPORT:START -->
> **Dogfooded with [`@mohmad-dev/shipproof`](https://github.com/mohmad-dev/shipproof) v1.5.1** · Gate: **PASS** (6 warnings) · Commit: `0d944e6` · SHA-256 Receipt: `1356a7fade846c78` · Audited: `2026-12-29 UTC`

| Live Surface | Probe Status | Response |
| :--- | :--- | :--- |
| [Portfolio](https://portfolio-mohamed-marei-d284.vercel.app/) | Live (HTTP 200) | 145 ms |
| [Matrahi Real Estate](https://matrahi.co190.com) | Live (HTTP 200) | 1451 ms |
| [MagicOFit Store](https://www.magicofit.shop) | Live (HTTP 200) | 1137 ms |
| [Arabic Dev Wall](https://mohmad-dev.github.io/arabic-dev-wall/) | Live (HTTP 200) | 171 ms |
<!-- LIVE_PASSPORT:END -->

---

## Flagship Systems & Open-Source Highlights

| Project | Stack | Focus & Verification | Link |
| :--- | :--- | :--- | :--- |
| **[egypt-id-js](https://github.com/mohmad-dev/egypt-id-js)** `v1.28.0` | TypeScript · Zero-Deps | 14-digit Egyptian National ID parser, validator & safe redaction — built in the open with **20 external contributors** merged | [npm](https://www.npmjs.com/package/@mohmad-dev/egypt-id-js) |
| **[rtlguard](https://github.com/mohmad-dev/rtlguard)** `v1.14.0` | TypeScript · CI · SARIF | Automated RTL, CSS logical properties & Arabic/bidi linter for Tailwind CSS, Next.js/React & Laravel Blade | [npm](https://www.npmjs.com/package/@mohmad-dev/rtlguard) |
| **[Matrahi Real Estate](https://github.com/mohmad-dev/dara-real-estate)** | Laravel 13 · PostgreSQL · 3D MapLibre · Flutter | 9-domain Modular Monolith web platform & bilingual mobile brokerage app | [Live App](https://matrahi.co190.com) |
| **[Excellence CRM & ERP](https://github.com/mohmad-dev/excellence-crm-erp-showcase)** | Laravel 13 · Filament 5.7 · PostgreSQL | Business operations CRM/ERP showcase verified by 79 PHPUnit tests (323 assertions) | [Live Demo](https://excellence-crm-system.vercel.app/admin) |
| **[Vita Clinic SaaS](https://github.com/mohmad-dev/aafi-clinic-saas-showcase)** *(formerly AAFI)* | Next.js 15 · TypeScript · Drizzle ORM · PostgreSQL | Multi-tenant clinic management SaaS architecture with AES-256 encryption | [Showcase](https://github.com/mohmad-dev/aafi-clinic-saas-showcase) |
| **[MagicOFit](https://github.com/mohmad-dev/magicofit)** | Next.js 16 · Medusa v2 · PostgreSQL · Redis | Headless bilingual RTL/LTR sports e-commerce storefront & WhatsApp integration | [Live Store](https://www.magicofit.shop) |

### Edge AI, Agent Tooling, AppSec & Interactive 3D R&D

| Project | Stack | Description |
| :--- | :--- | :--- |
| **[Agent Compatibility Registry](https://github.com/mohmad-dev/agent-compatibility-registry)** | JavaScript · MCP · Agent Skills | Community registry of AI-agent extensions backed by reproducible compatibility evidence |
| **[ACER Security Agent](https://github.com/mohmad-dev/acer-security-agent-showcase)** | Python · FastAPI · Ollama · ChromaDB · OWASP | Local autonomous defensive application-security testing agent showcase |
| **[Z.A.C.K. Edge AI](https://github.com/mohmad-dev/zack-edge-ai-showcase)** | Python · OpenCV · YOLOv8 · LangGraph · ESP32/FreeRTOS | Hybrid visual tracking, Kalman prediction, PID servo control & embedded firmware |
| **[AI Evolution 3D](https://github.com/mohmad-dev/ai-evolution-3d-presentation)** | Three.js · HTML/JS | Interactive 3D scroll exhibition tracing the evolution of AI (1950–2026) |

---

## Open-Source Ecosystem

### 1. Zero-Dependency CI, Release Safety & DevEx Suite (TypeScript / CLI / SARIF)

| Tool | Purpose | Registry |
| :--- | :--- | :--- |
| **[shipproof](https://github.com/mohmad-dev/shipproof)** `v1.5.1` | Pre-ship release readiness gate with verifiable SHA-256 receipts & GitHub Action | [npm](https://www.npmjs.com/package/@mohmad-dev/shipproof) |
| **[rtlguard](https://github.com/mohmad-dev/rtlguard)** `v1.14.0` | RTL, CSS logical properties, bidi & i18n static linter for Next.js/Tailwind/Laravel | [npm](https://www.npmjs.com/package/@mohmad-dev/rtlguard) |
| **[bidi-guard](https://github.com/mohmad-dev/bidi-guard)** `v0.6.0` | Arabic i18n & bidi QA CLI: `ar/en` locale drift, 6-form CLDR plurals & isolate bugs | [npm](https://www.npmjs.com/package/@mohmad-dev/bidi-guard) |
| **[envpilot](https://github.com/mohmad-dev/envpilot)** | `.env` auditor, secret-leak scanner, drift comparator & Laravel/Next.js validator | [npm](https://www.npmjs.com/package/@mohmad-dev/envpilot) |
| **[webhook-verify](https://github.com/mohmad-dev/webhook-verify)** `v1.1.0` | Web Crypto webhook HMAC verification for Stripe, GitHub, Shopify, Slack & generic HMAC | [npm](https://www.npmjs.com/package/@mohmad-dev/webhook-verify) |
| **[bug2fix](https://github.com/mohmad-dev/bug2fix)** | Offline stack-trace parser, bug classifier & fix-plan generator (Node, Laravel, Python) | [npm](https://www.npmjs.com/package/@mohmad-dev/bug2fix) |
| **[schemapilot](https://github.com/mohmad-dev/schemapilot)** | Migration safety linter, lock/downtime analyzer & drift detector (SQL, Prisma, Drizzle, Laravel) | GitHub |
| **[changeradar](https://github.com/mohmad-dev/changeradar)** | Breaking-change, migration risk & env-contract impact analyzer for Git diffs | GitHub |
| **[codepassport](https://github.com/mohmad-dev/codepassport)** | Repository health, architecture & trust passport generator (CLI, API & SVG badge) | GitHub |
| **[apptruth](https://github.com/mohmad-dev/apptruth)** | Live production verifier for HTTP contracts, security headers, TLS & exposure probes | GitHub |
| **[dataforge](https://github.com/mohmad-dev/dataforge)** | Deterministic test-data & relational seed generator with PII masking & EN/AR locales | GitHub |

<details>
<summary><b>2. Arabic & MENA Laravel / PHP Production Packages (11 packages)</b></summary>

| Package | Purpose | Registry |
| :--- | :--- | :--- |
| **[arabify](https://github.com/mohmad-dev/arabify)** | Arabic text normalization, digits, slugs, Egyptian phone & Eloquent `searchArabic` scopes | [Packagist](https://packagist.org/packages/mohmad-dev/arabify) |
| **[arabic-helpers](https://github.com/mohmad-dev/arabic-helpers)** `v0.3.0` | Arabic text, Egyptian/Saudi/UAE phone & National ID helpers with safe redaction | [Packagist](https://packagist.org/packages/mohmad-dev/arabic-helpers) |
| **[laravel-safemigrate](https://github.com/mohmad-dev/laravel-safemigrate)** | CI linter for dangerous Laravel migrations and unsafe schema changes | [Packagist](https://packagist.org/packages/mohmad-dev/laravel-safemigrate) |
| **[laravel-idempotency](https://github.com/mohmad-dev/laravel-idempotency)** | IETF `Idempotency-Key` middleware with payload fingerprinting & concurrent locks | [Packagist](https://packagist.org/packages/mohmad-dev/laravel-idempotency) |
| **[laravel-stateflow](https://github.com/mohmad-dev/laravel-stateflow)** | PHP 8.1+ enum-driven Eloquent state machine with guards, history & audit trails | [Packagist](https://packagist.org/packages/mohmad-dev/laravel-stateflow) |
| **[laravel-egypt-pay](https://github.com/mohmad-dev/laravel-egypt-pay)** | Unified Paymob, Fawry & Kashier adapter with webhook verification & `FakeDriver` | [Packagist](https://packagist.org/packages/mohmad-dev/laravel-egypt-pay) |
| **[laravel-whatsapp-otp](https://github.com/mohmad-dev/laravel-whatsapp-otp)** | Hashed, expiring WhatsApp Cloud API OTPs with rate limiting & anti-brute-force protection | [Packagist](https://packagist.org/packages/mohmad-dev/laravel-whatsapp-otp) |
| **[laravel-arabic-invoices](https://github.com/mohmad-dev/laravel-arabic-invoices)** | RTL Arabic HTML invoices & ZATCA Phase 1 TLV QR encoder/decoder | [Packagist](https://packagist.org/packages/mohmad-dev/laravel-arabic-invoices) |
| **[laravel-arabic-numbers](https://github.com/mohmad-dev/laravel-arabic-numbers)** | Arabic number & currency spelling (Tafqeet: EGP, SAR, AED, KWD, QAR, USD) | [Packagist](https://packagist.org/packages/mohmad-dev/laravel-arabic-numbers) |
| **[laravel-egypt-id](https://github.com/mohmad-dev/laravel-egypt-id)** | 14-digit Egyptian National ID parser & Laravel validation rule | [Packagist](https://packagist.org/packages/mohmad-dev/laravel-egypt-id) |
| **[laravel-sanctum-next-starter](https://github.com/mohmad-dev/laravel-sanctum-next-starter)** | Full-stack Laravel Sanctum SPA auth + Next.js App Router RTL/LTR starter | GitHub |

</details>

<details>
<summary><b>3. Arabic & MENA TypeScript Toolkits, Micro-Packages & Community Hubs</b></summary>

| Package / Hub | Purpose | Registry / Live |
| :--- | :--- | :--- |
| **[egypt-id-js](https://github.com/mohmad-dev/egypt-id-js)** `v1.28.0` | Zero-dependency 14-digit Egyptian National ID parser, validator & safe redaction | [npm](https://www.npmjs.com/package/@mohmad-dev/egypt-id-js) |
| **[arabic-helpers-js](https://github.com/mohmad-dev/arabic-helpers-js)** `v0.4.0` | Arabic text, Egyptian/Saudi phone & National ID helpers with safe redaction | [npm](https://www.npmjs.com/package/@mohmad-dev/arabic-helpers-js) |
| **[arabify-js](https://github.com/mohmad-dev/arabify-js)** | Arabic normalization, Eastern digit conversion, phone validation & URL slugs | [npm](https://www.npmjs.com/package/@mohmad-dev/arabify-js) |
| **[arabic-kit](https://github.com/mohmad-dev/arabic-kit)** | Umbrella one-install toolkit combining Egyptian ID, mobile, money, tafqeet & slugs | GitHub |
| **[eg-phone-js](https://github.com/mohmad-dev/eg-phone-js)** | Zero-dependency Egyptian mobile validator, normalizer, carrier detector & masker | GitHub |
| **[arabic-money-js](https://github.com/mohmad-dev/arabic-money-js)** | Zero-dependency Arabic currency formatting & parsing (EGP, SAR, AED) | GitHub |
| **[arabic-amount-words-js](https://github.com/mohmad-dev/arabic-amount-words-js)** | Zero-dependency Arabic number words & tafqeet (تفقيط) for invoices & cheques | GitHub |
| **[arabic-slug-js](https://github.com/mohmad-dev/arabic-slug-js)** / **[arabic-slugify-cli](https://github.com/mohmad-dev/arabic-slugify-cli)** | Zero-dependency Arabic SEO URL slug libraries & CLI | GitHub |
| **[next-rtl-kit](https://github.com/mohmad-dev/next-rtl-kit)** | RTL/LTR `DirectionProvider`, Arabic currency, Hijri dates & logical helpers for Next.js | GitHub |
| **[ar-faker](https://github.com/mohmad-dev/ar-faker)** | Deterministic Arabic fake data generator across 8 Arab markets | GitHub |
| **[awesome-arabic-dev](https://github.com/mohmad-dev/awesome-arabic-dev)** | Curated open-source directory for Arabic/RTL & MENA web developers | GitHub |
| **[arabic-dev-wall](https://github.com/mohmad-dev/arabic-dev-wall)** | Open community wall — add your Arab developer card in 3 minutes with one JSON PR | [Live Wall](https://mohmad-dev.github.io/arabic-dev-wall/) |

</details>

---

## Upstream Open-Source Contributions & Core Stack

- **Upstream Contributions:** Actively contributing Arabic (`ar_EG`) localization audits, RTL/bidi/i18n fixes, and code-quality improvements across major open-source ecosystems (including Ant Design, Adobe React Spectrum, and more).
- **Backend & Data:** Laravel 11–13 · PHP 8.2+ · NestJS · Node.js · FastAPI · PostgreSQL · Redis · Drizzle ORM
- **Frontend & Mobile:** Next.js (App Router) · TypeScript · React · Tailwind CSS · Flutter · Three.js / MapLibre
- **Quality, CI & AI:** GitHub Actions · SARIF Static Analysis · PHPUnit / Pest · Vitest · Playwright · Docker · LangGraph / MCP

---

## Contributing

Contributions are very welcome — whether it's a bug report, a docs fix, or a new feature! If you're looking for a friendly place to start, browse the open [good first issues](https://github.com/search?q=user%3Amohmad-dev+label%3A%22good+first+issue%22+is%3Aopen&type=issues) across my repositories, comment on one to claim it, or add your developer card to **[Arabic Dev Wall](https://mohmad-dev.github.io/arabic-dev-wall/)**.

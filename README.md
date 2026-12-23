# DentalFlow: AI-Powered Business Operations Automation

[![Live Demo](https://img.shields.io/badge/demo-dentalflow.umangraval.me-00e599?style=flat-square&logoColor=000)](https://dentalflow.umangraval.me)
[![n8n](https://img.shields.io/badge/n8n-self--hosted%20Docker-ea4b71?style=flat-square)](https://n8n.io)
[![Next.js 15](https://img.shields.io/badge/Next.js-15%20App%20Router-000000?style=flat-square)](https://nextjs.org)
[![Gemini](https://img.shields.io/badge/Gemini-3.6%20Flash-4285F4?style=flat-square)](https://ai.google.dev)
[![Data](https://img.shields.io/badge/data-100%25%20synthetic-34d59a?style=flat-square)](#security--data-policy)

DentalFlow is an end-to-end automation and operations console built for a fictional German dental practice using **100% synthetic data** (portfolio project for **GOESMANN DIGITAL CONSULTING GmbH (GDC)**, Paderborn). It combines self-hosted **n8n**, **Gemini 3.6 Flash**, a **4-database Notion workspace**, and a **Next.js 15 operations console** to handle:

1. **Customer enquiries:** structured JSON classification, urgency triage, duplicate blocking, safe German reply drafting, and human review (replies are never sent automatically).
2. **Recruitment enquiries:** structured intake routed for review without automated ranking or rejection.
3. **Reporting and research:** scheduled Monday metrics calculated in JavaScript (never LLM math) and SSRF-safe public website research backed by verbatim quotes.

Live web app: **[https://dentalflow.umangraval.me](https://dentalflow.umangraval.me)** *(runs on explicitly labelled Demo Fixtures without server Notion credentials).*

---

## Demo Video (45s)

[![Watch the DentalFlow 45s demo video](docs/media/dentalflow-demo-poster.jpg)](docs/media/DentalFlow_Demo.mp4)

**[Watch / Download `DentalFlow_Demo.mp4`](docs/media/DentalFlow_Demo.mp4)** (`1080p`, `45s`, `100% synthetic demo data`).

---
## Product Preview

![DentalFlow landing page with n8n workflow guardrails](docs/screenshots/landing-hero.png)

![DentalFlow operations console overview dashboard](docs/screenshots/dashboard-overview.png)

---

## Status

| Level | Workflow / Component | Status |
| :--- | :--- | :--- |
| **1** | **Router** (`Form -> Validate -> Is Valid? -> Gemini JSON -> Notion`) | Complete |
| **2** | **Trust & Error Log** (`FNV-1a dedupe, QC check, German draft safety, Error Handler`) | Complete |
| **3** | **Action & Reports** (`Monday 08:00 weekly Notion report, ClickUp template, 20-case eval`) | Complete *(ClickUp template ready)* |
| **4** | **SSRF Research** (`Pure-JS URL/IP guard, HTML strip cap, quote-backed Gemini findings`) | Complete |
| **5** | **Ops Console** (`Next.js 15 dashboard, landing page, /setup, /api/intake`) | Complete |

---

## Architecture Overview

```mermaid
flowchart LR
  Form["Web Form / n8n Form Trigger"] --> L1["L1 Router & L2 Trust (n8n)"]
  Form --> Intake["POST /api/intake (Next.js 15)"]
  L1 -->|"Valid + Unique"| Gemini["Gemini 3.6 Flash (Classify, QC, Draft Safety)"]
  Gemini --> Notion[("Notion 4-DB Workspace")]
  Intake -->|"Rate-limited + Sanitized"| Notion
  L1 -.->|"Runtime Error"| Err["Error Handler (n8n)"]
  Err --> Notion
  L4["L4 Research (SSRF Gate -> Public HTML)"] --> Notion
  Notion --> L3["L3 Weekly Report (Monday 08:00)"]
  L3 --> Notion
  L3 -.->|"Customer + High Urgency"| ClickUp["ClickUp Escalation Template"]
  Notion -->|"Server-only API + 15s Cache"| Console["Ops Console (Overview, Inbox, Review, Reports)"]
```

All Notion tokens, Gemini keys, and optional webhook secrets stay strictly server-side or inside local n8n credentials. None are ever bundled into browser JavaScript or committed to Git.

---

## Real n8n Workflow Diagrams

Each screenshot below was captured directly from the local self-hosted n8n canvas (cropped to remove sidebar chrome and promo banners; zero credentials, IDs, or personal details are exposed).

### Level 1: `DentalFlow - L1 Router`
Validates incoming submissions in JavaScript before calling Gemini 3.6 Flash. The `Is Valid?` node routes valid payloads up to classification, schema validation, and Notion storage; invalid inputs stop on the `false` branch with zero LLM spend.

![DentalFlow L1 Router n8n workflow](docs/screenshots/n8n-l1-router.png)

### Level 2: `DentalFlow - L2 Trust`
Adds pure-JS dual 32-bit FNV-1a deduplication (`Check Duplicate in Notion` -> `Not a Duplicate?`), a second independent Gemini QC audit (`QC Check`), polite German reply drafting, and a dedicated `Reply Safety Check` before writing to Notion (`auto_sent: false`).

![DentalFlow L2 Trust n8n workflow](docs/screenshots/n8n-l2-trust.png)

### Centralized Error Handler: `DentalFlow - Error Handler`
Published as a standalone error workflow and attached under Workflow Settings for Levels 2, 3, and 4. Captures the failing workflow name, node name, error message, and execution ID into the Notion `Error Log` database without leaking credentials.

![DentalFlow Error Handler n8n workflow](docs/screenshots/n8n-error-handler.png)

### Level 3: `DentalFlow - L3 Weekly Report`
Runs every Monday at 08:00 (`Europe/Berlin`). Chains `Get All Inquiries` sequentially into `Get All Errors` before computing exact ISO week totals in JavaScript (`Compute Real Metrics`). Gemini writes short factual EN/DE commentary strictly from those numbers, never inventing trends. An optional `ClickUp Escalation` template (`workflows/level-3/dentalflow-l3-clickup-escalation.json`) escalates only `type = customer` and `urgency = high`, excluding job applicants.

![DentalFlow L3 Weekly Report n8n workflow](docs/screenshots/n8n-l3-weekly-report.png)

### Level 4: `DentalFlow - L4 Research`
Parses URLs via pure-JS regex rules inside `Validate URL (SSRF Gate)` to block `localhost`, `.local`/`.internal`, private IPv4/IPv6 ranges, embedded credentials, and non-HTTP schemes. Only safe public URLs follow the `URL Safe?` `true` branch to plain-text HTML fetch (10s timeout, max 3 redirects), script stripping capped at 12,000 characters, and quote-backed Gemini extraction.

![DentalFlow L4 Research n8n workflow](docs/screenshots/n8n-l4-research.png)

---

## Engineering Architecture

### Performance
- **No N+1 queries:** parallel Notion database fetches consolidated server-side inside `dashboard/lib/notion.ts`.
- **O(1) lookups:** single-pass `Map` and `Set` indexes (`byId`, `byDedupeKey`, status/category counters) in `dashboard/lib/cache.ts`.
- **Server caching & ISR:** 15-second TTL server cache invalidated on every write (`POST /api/intake`, `PATCH /api/inquiries/[id]/status`) paired with `revalidate = 15` routes.
- **Lazy loading:** heavy Recharts visualizations load dynamically via `next/dynamic` (`dashboard/components/LazyCharts.tsx`).
- **Optimistic UI:** reviewer approvals update immediately in `/review` and roll back automatically if the server `PATCH` fails.

### Security
- **SSRF protection:** blocks loopback, RFC1918/link-local/IPv6 private ranges, credentials in URLs, and non-HTTP schemes before any outbound request.
- **API hardening:** per-IP sliding-window rate limits (`429`), strict `application/json` checks (`415`), 32 KB payload caps (`413`), optional `INTAKE_WEBHOOK_SECRET` Bearer auth (`401`), and security headers (CSP, `X-Frame-Options: DENY`, `nosniff`).
- **Prompt-injection resilience:** user messages and fetched HTML are treated strictly as untrusted data, HTML-escaped, and flagged for `Needs review` when injection phrases are detected.
- **Human-in-the-loop guarantees:** replies are stored as drafts only (`auto_sent: false`), and applicants are never scored, ranked, or auto-rejected.
- **Zero exposed keys:** `NOTION_API_KEY` and all DB IDs stay server-side only.

---

## Quick Start (5 Minutes)

```powershell
# 1. Clone the repository
git clone https://github.com/DepresseDeeZ/dentalflow.git
cd dentalflow

# 2. Start self-hosted n8n on http://localhost:5678 (use docker.exe on Windows if shadowed)
docker compose up -d

# 3. Bootstrap all 4 Notion databases (requires a parent Notion page shared with your integration)
python scripts/setup_notion.py

# 4. Build and run the Next.js 15 landing page and operations console on http://localhost:3000
cd dashboard
Copy-Item .env.local.example .env.local   # populate Notion secret + 4 DB IDs for live mode
npm install
npm run build
npm run start
```

> Without `dashboard/.env.local`, the web app still runs cleanly using explicitly labelled **Demo Fixtures**.

After starting n8n, import the sanitized JSON files from `workflows/level-1` through `workflows/level-4` (`... -> Import JSON`), attach your local `DentalFlow Notion` and `DentalFlow Gemini` credentials, **select your Gemini model on each Gemini node** (sanitized exports clear `modelId.value` to `""`), publish `DentalFlow - Error Handler`, and link it under Workflow Settings. Full walkthroughs live in [docs/setup.md](docs/setup.md) and inside the app at **`/setup`**.

---

## Connect Any External Form (`POST /api/intake`)

```bash
curl -X POST http://localhost:3000/api/intake \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Anna Becker",
    "email": "anna.becker@example.com",
    "source": "webflow_contact_form",
    "message": "Ich habe starke Zahnschmerzen und brauche dringend einen Termin."
  }'
```

Works with OnePage, Webflow, Tally, WordPress, static HTML, and React forms. Set `INTAKE_WEBHOOK_SECRET` in `dashboard/.env.local` (and send `Authorization: Bearer <secret>`) in production.

---

## How to Update & Maintain Safely

1. **Modify an n8n workflow:** edit and test inside `http://localhost:5678`. Never paste API keys into Code or HTTP Request nodes; keep them inside n8n Credentials.
2. **Export sanitized JSON:** download the updated workflow JSON from n8n, verify it contains no tokens, Notion DB IDs, or personal emails, and replace the matching file in `workflows/level-*/`.
3. **Run evaluation checks:** verify classification, idempotency, and SSRF regression behavior against the 20 synthetic German cases in `test-data/` with `python scripts/evaluate-results.py` (see [docs/testing.md](docs/testing.md)).
4. **Update the dashboard:** edit `dashboard/`, run `npm run build` inside `dashboard/` to confirm clean TypeScript compilation and static/dynamic routes, and verify changes locally at `http://localhost:3000`.
5. **Deploy:** double-check `git status -s` shows zero `.env` or secret files, commit on `main`, and run `git push origin main`. Netlify automatically builds and deploys the updated web app (`netlify.toml`).

---

## Documentation

- [Setup & Connect Guide (EN)](docs/setup.md): Docker, Notion, Gemini, n8n workflows, `.env.local`, external forms, troubleshooting (also at `/setup`)
- [German Overview (DE)](README.de.md): Deutsche Projektbeschreibung und Uebersicht
- [Architecture](docs/architecture.md): system design, 5-level flow, Notion schemas, performance and security model
- [Testing & Verification](docs/testing.md): 20-message German eval suite, idempotency, SSRF negative test, API checks
- [Security Review](docs/security-review.md): OWASP API/LLM01/Secrets review and production hardening items

---

## Repository Layout

```text
dentalflow/
â”œâ”€â”€ docker-compose.yml       # Local n8n bound to 127.0.0.1:5678
â”œâ”€â”€ netlify.toml             # Netlify monorepo build configuration
â”œâ”€â”€ .env.example             # Root environment variable template
â”œâ”€â”€ workflows/level-1..4/    # Sanitized n8n workflow JSONs (zero secrets)
â”œâ”€â”€ test-data/               # 20 synthetic German inquiries + expected labels
â”œâ”€â”€ scripts/                 # setup_notion.py & evaluate-results.py (stdlib only)
â”œâ”€â”€ docs/                    # Guides and docs/screenshots/ (sanitized PNGs)
â””â”€â”€ dashboard/               # Next.js 15 landing page, /setup guide, ops console, /api/intake
```

---

## Security & Data Policy

- All data and screenshots use **100% synthetic data** with no personal information.
- No secrets, API tokens, Notion database IDs, or `.env` files are committed to Git.
- AI reply drafts are **never sent automatically**.
- Recruitment inquiries are **never ranked, scored, or rejected automatically**.

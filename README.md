# DentalFlow — AI-Powered Business Automation System

Portfolio project built for **GOESMANN DIGITAL CONSULTING GmbH (GDC)**, Paderborn.  
DentalFlow automates core operations for a fictional German dental practice using **100% synthetic data**:

1. **Customer enquiries** — intake, structured classification, urgency triage, safe German reply drafting, and human review
2. **Recruitment enquiries** — structured intake without automated ranking or rejection
3. **Business research & reporting** — weekly Notion metrics and quote-backed, SSRF-safe company research

## Status

| Level | Name | Status |
| :--- | :--- | :--- |
| **1** | **Router** (Form → Validation → Gemini `3.6 Flash` JSON → Notion) | ✅ Complete |
| **2** | **Trust** (Idempotency, QC check, German draft reply, safety check, Error Log) | ✅ Complete |
| **3** | **Action** (ClickUp template, weekly report live, 20-message eval suite) | ✅ Complete *(ClickUp template ready)* |
| **4** | **Research** (SSRF-safe website research, quote-backed findings) | ✅ Complete |
| **5** | **Dashboard** (Next.js 15 + TypeScript console, landing page, `/setup`, `/api/intake`) | ✅ Complete |

## Quick Start (5 Minutes)

```powershell
# 1. Clone
git clone https://github.com/DepresseDeeZ/dentalflow.git
cd dentalflow

# 2. Start self-hosted n8n on http://localhost:5678 (use docker.exe on Windows if shadowed)
docker compose up -d

# 3. Create all 4 Notion databases (requires Notion page connected to your integration)
python scripts/setup_notion.py

# 4. Run the landing page & operations dashboard on http://localhost:3000
cd dashboard
Copy-Item .env.local.example .env.local   # fill in Notion secret + 4 DB IDs for live data
npm install
npm run build
npm run start
```

> Without `dashboard/.env.local`, the dashboard still works immediately using explicitly labelled **Demo Fixtures**.

Then import the sanitized workflow JSONs from `workflows/` into n8n (`••• → Import JSON`), bind `DentalFlow Notion` + `DentalFlow Gemini` (`Gemini 3.6 Flash`), publish `DentalFlow - Error Handler`, and link it under Workflow Settings. Full step-by-step instructions live in [docs/setup.md](docs/setup.md) and inside the app at **`http://localhost:3000/setup`**.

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

Supports OnePage, Webflow, Tally, WordPress, React, and static HTML forms with per-IP rate limiting (`429`), 32 KB body caps (`413`), optional `INTAKE_WEBHOOK_SECRET` Bearer auth (`401`), HTML neutralization, prompt-injection flagging, SSRF validation, and idempotent `dedupeKey`.

## Documentation

- [Setup & Connect Guide (EN)](docs/setup.md) — Docker, Notion, Gemini, n8n workflows, `.env.local`, external forms, troubleshooting (also at `/setup` in the running web app)
- [Architecture](docs/architecture.md) — system diagram, 5-level design, Notion schemas, security & performance model
- [Testing & Verification](docs/testing.md) — 20-message German eval suite, idempotency, SSRF negative test, API checks
- [Security Review](docs/security-review.md) — OWASP API/LLM01/Secrets review and open production hardening items
- [Interview Guide](docs/interview-guide.md) — design trade-offs, debugging notes, and 2-minute demo script

## Repository Layout

```text
dentalflow/
├── docker-compose.yml       # Local n8n bound to 127.0.0.1:5678
├── .env.example             # Root environment variable template
├── workflows/level-1..4/    # Sanitized n8n workflow JSONs (zero secrets)
├── test-data/               # 20 synthetic German inquiries + expected labels
├── scripts/                 # setup_notion.py & evaluate-results.py (stdlib only)
├── docs/                    # Setup, architecture, testing, security, interview guides
└── dashboard/               # Next.js 15 landing page, /setup guide, ops console, /api/intake
```

## Security & Data Policy

- All data is **100% synthetic**.
- No secrets, API tokens, or credentials are committed to Git.
- AI replies are **never sent automatically**.
- Recruitment inquiries are **never ranked or rejected automatically**.

# DentalFlow — AI-Powered Business Automation System

Portfolio project built for **GOESMANN DIGITAL CONSULTING GmbH (GDC)**, Paderborn.  
DentalFlow automates core operations for a fictional German dental practice using **100% synthetic data**:

1. **Customer enquiries** — intake, structured classification, urgency triage, safe German reply drafting, escalation
2. **Recruitment enquiries** — structured intake without automated ranking or rejection
3. **Business research & reporting** — weekly metrics and source-backed company research

## Status

| Level | Name | Status |
| :--- | :--- | :--- |
| **1** | **Router** (Form → Validation → Gemini `3.6 Flash` JSON → Notion) | ✅ Complete |
| **2** | **Trust** (Idempotency, QC check, German draft reply, safety check, Error Log) | ✅ Complete |
| **3** | **Action** (ClickUp template, weekly report live, 20-message eval suite) | ✅ Complete *(ClickUp template ready)* |
| **4** | **Research** (SSRF-safe website research, quote-backed findings) | ✅ Complete |
| **5** | **Dashboard** (Next.js + TypeScript operations dashboard) | ✅ Complete |

## Local Setup

1. Start n8n:
   ```powershell
   docker.exe compose up -d
   ```
2. Open n8n at `http://localhost:5678`.
3. Run the Level 5 Operations Dashboard:
   ```powershell
   cd dashboard
   npm install
   npm run dev
   ```
   Open `http://localhost:3000` *(copy `dashboard/.env.local.example` to `dashboard/.env.local` to connect live Notion data server-side; otherwise clearly labelled demo fixtures are shown).*
4. Copy `.env.example` to `.env` if storing local script variables (never commit `.env`).
5. Configure API credentials directly inside **n8n Credentials** (never inside exported workflow JSON).

## Security & Data Policy

- All data is **100% synthetic**.
- No secrets, API tokens, or credentials are committed to Git.
- AI replies are **never sent automatically**.
- Recruitment inquiries are **never ranked or rejected automatically**.

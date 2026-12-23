# DentalFlow Setup Guide

Complete setup guide for running DentalFlow locally from a fresh clone and connecting Docker, n8n, Notion, Gemini, optional ClickUp, and external web forms.

## Prerequisites

- **Docker Desktop** (running)
- **Node.js 20–24** and **npm**
- **Python 3.10+** (standard library only — no `pip install` needed)
- **Notion account** (free plan works)
- **Google AI Studio account** with a free-tier **Gemini API key**
- *(Optional)* **ClickUp account** (free plan) for Level 3 high-urgency escalation

## 1. Clone the Repository

```bash
git clone https://github.com/DepresseDeeZ/dentalflow.git
cd dentalflow
```

## 2. Start n8n with Docker

```bash
docker compose up -d
```

> **Windows PowerShell note:** If `C:\Windows\system32\docker` shadows `docker.exe` and `docker compose` prints nothing, run `docker.exe compose up -d`.

`docker-compose.yml` starts `docker.n8n.io/n8nio/n8n:latest`:
- Bound to `127.0.0.1:5678` (local only, not exposed on LAN)
- Timezone set to `Europe/Berlin`
- Persistent volume `n8n_data` for workflows and encrypted credentials

Verify health:

```bash
curl http://localhost:5678/healthz
# {"status":"ok"}
```

Open `http://localhost:5678`, create your local owner account, and skip the optional AI Assistant popup.

## 3. Add Credentials in n8n

Go to **Overview → Credentials → Create Credential** and add:

1. **Notion API** — name it `DentalFlow Notion`, paste your Notion Internal Integration Secret (see Step 4).
2. **Google Gemini(PaLM) Api** — name it `DentalFlow Gemini`, paste your Gemini API key from Google AI Studio.

Never paste API keys into exported workflow JSON files or Git commits.

## 4. Connect Notion & Create the 4 Databases

1. Open <https://www.notion.so/profile/integrations> and click **New integration**.
2. Name it `DentalFlow`, select your target workspace, keep Read / Update / Insert content enabled, and copy the **Internal Integration Secret**.
3. In Notion, create a parent page named **`DentalFlow Operations`**.
4. Click **`•••` (top right) → Connections → Connect to → `DentalFlow`**.
   - Without this step, Notion returns no databases to n8n or the API.
5. Run the bootstrap script to create all four databases with exact schemas and Select options:

```bash
python scripts/setup_notion.py
```

The script prompts for your Notion secret (hidden input, never echoed or saved) and the URL or ID of your **`DentalFlow Operations`** page, then prints the four generated database IDs (`NOTION_INQUIRIES_DB_ID`, `NOTION_ERROR_LOG_DB_ID`, `NOTION_WEEKLY_REPORTS_DB_ID`, `NOTION_RESEARCH_DB_ID`).

### Manual Schema Fallback

If you prefer creating the tables in Notion's UI:

| Database | Properties |
| :--- | :--- |
| **Inquiries** | `Name` (Title), `Email` (Email), `Message` (Text), `Type` (Select: `customer`, `applicant`, `spam`, `other`), `Urgency` (Select: `low`, `medium`, `high`), `Confidence` (Number), `Summary` (Text), `Missing info` (Text), `Draft reply` (Text), `Research` (Text), `Status` (Select: `New`, `Needs review`, `Approved`, `Error`), `Dedupe key` (Text), `Created` (Created time) |
| **Error Log** | `Error` (Title), `Workflow` (Text), `Step` (Text), `Inquiry` (Text), `Execution ID` (Text), `Created` (Created time) |
| **Weekly Reports** | `Week` (Title), `Total` (Number), `Customers` (Number), `Applicants` (Number), `Spam` (Number), `Needs review` (Number), `Approved` (Number), `Errors` (Number), `Commentary` (Text) |
| **Research Records** | `Company` (Title), `Website` (URL), `Findings` (Text), `Sources` (Text), `Research date` (Date), `Status` (Select: `Pending`, `Completed`, `Needs review`, `Error`) |

## 5. Import & Wire the n8n Workflows

Every JSON file in `workflows/` is sanitized of credentials. For each workflow, go to **Workflows → Create workflow → `•••` → Import JSON**, dismiss any AI import prompt, wire your credentials, and save (`Ctrl+S`).

> **Important (Gemini model selector):** Because account-bound model list selections are cleared in sanitized exports, every Gemini node ships with `"modelId": { "mode": "list", "value": "" }`. After attaching your `DentalFlow Gemini` credential, open each Gemini node and pick your available model (for example `Gemini 3.6 Flash`) before running.

| File | Workflow Name | Wiring Required |
| :--- | :--- | :--- |
| `workflows/level-2/dentalflow-error-handler.json` | `DentalFlow - Error Handler` | Notion: `Error Log` (`Workflow`, `Step`, `Inquiry`, `Execution ID`, Title `Error`). **Publish** this workflow so other workflows can select it. |
| `workflows/level-1/dentalflow-l1-router.json` | `DentalFlow - L1 Router` | Gemini: `Gemini 3.6 Flash`. Notion: `Inquiries` (`Email`, `Message`, `Type`, `Urgency`, `Confidence`, `Summary`, `Missing info`, `Status`, Title `Name`). |
| `workflows/level-2/dentalflow-l2-trust.json` | `DentalFlow - L2 Trust` | All 4 Gemini nodes: `Gemini 3.6 Flash`. Both Notion nodes: `Inquiries` (verify `Check Duplicate in Notion` filters `Dedupe key Equals {{ $json.dedupe_key }}`; map all 10 properties on `Save to Notion`). Set Error Workflow to `DentalFlow - Error Handler`. |
| `workflows/level-3/dentalflow-l3-weekly-report.json` | `DentalFlow - L3 Weekly Report` | `Get All Inquiries` → `Inquiries`, `Get All Errors` → `Error Log`, Gemini → `Gemini 3.6 Flash`, `Save to Weekly Reports` → `Weekly Reports` (`Total`, `Customers`, `Applicants`, `Spam`, `Needs review`, `Approved`, `Errors`, `Commentary`, Title `Week`). Set Error Workflow to `DentalFlow - Error Handler`. |
| `workflows/level-3/dentalflow-l3-clickup-escalation.json` | `DentalFlow - L3 ClickUp Escalation (Template)` | *(Optional)* Add ClickUp credential + select target List ID. Triggers only when `type = customer` and `urgency = high`. |
| `workflows/level-4/dentalflow-l4-research.json` | `DentalFlow - L4 Research` | Gemini: `Gemini 3.6 Flash`. Notion: `Research Records` (`Website`, `Findings`, `Sources`, `Research date`, `Status`, Title `Company`). Set Error Workflow to `DentalFlow - Error Handler`. |

## 6. Connect & Run the Next.js Dashboard

1. Copy the dashboard environment template:

```powershell
cd dashboard
Copy-Item .env.local.example .env.local
```

*(macOS/Linux: `cp .env.local.example .env.local`)*

2. Fill in `dashboard/.env.local`:

```env
NOTION_API_KEY=your_notion_internal_integration_secret
NOTION_INQUIRIES_DB_ID=...
NOTION_ERROR_LOG_DB_ID=...
NOTION_WEEKLY_REPORTS_DB_ID=...
NOTION_RESEARCH_DB_ID=...

# Optional: require Authorization: Bearer <secret> on POST /api/intake
INTAKE_WEBHOOK_SECRET=
```

Without `dashboard/.env.local`, the dashboard still runs using explicitly labelled **Demo Fixtures**.

3. Build and start the production server (faster than `npm run dev`):

```bash
npm install
npm run build
npm run start
```

Open `http://localhost:3000` (landing page), `http://localhost:3000/dashboard` (operations console), or `http://localhost:3000/setup` (in-app setup guide with copy buttons).

## 7. Connect Any External Web Form (`POST /api/intake`)

Any site (OnePage, Webflow, Tally, WordPress, React, or static HTML) can submit JSON to `POST /api/intake`.

### Payload Schema

| Field | Required | Constraints |
| :--- | :--- | :--- |
| `name` | Yes | 2–120 characters |
| `email` | Yes | Valid email format (max 254 chars) |
| `message` | Yes | 5–3000 characters |
| `website` / `company` | No | Max 500 chars; HTTP(S) URLs are checked by the SSRF validator |
| `source` | No | Label identifying the form (max 60 chars, defaults to `external_form`) |

### cURL Example

```bash
curl -X POST http://localhost:3000/api/intake \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Anna Becker",
    "email": "anna.becker@example.com",
    "source": "webflow_contact_form",
    "website": "https://example.com",
    "message": "Ich habe starke Zahnschmerzen und brauche dringend einen Termin."
  }'
```

If `INTAKE_WEBHOOK_SECRET` is set in `dashboard/.env.local`, add `-H "Authorization: Bearer <secret>"` from your server/proxy or form webhook provider. Do not put secret tokens in client-side browser code.

### Responses

- `201 Created` — stored in Notion (or simulated in demo mode) with `dedupeKey` and `flaggedInjection`
- `200 OK` — duplicate `dedupeKey` ignored idempotently (`duplicate: true`)
- `400 Bad Request` — invalid fields or blocked SSRF URL
- `401 Unauthorized` — missing/wrong Bearer token when `INTAKE_WEBHOOK_SECRET` is enabled
- `413 Payload Too Large` — body over 32 KB
- `415 Unsupported Media Type` — `Content-Type` is not `application/json`
- `429 Too Many Requests` — rate limit hit (20 req/min per IP) with `Retry-After`

### Connecting No-Code Form Builders

- **OnePage / Webflow / Tally:** Configure a webhook action pointing to `https://<your-domain>/api/intake` with `Content-Type: application/json`, map `name`, `email`, and `message`, and optionally set `Authorization: Bearer <secret>` in the webhook headers.

## 8. Troubleshooting

| Symptom | Fix |
| :--- | :--- |
| `docker compose` prints nothing on Windows | Use `docker.exe compose up -d` (avoids `C:\Windows\system32\docker` shadowing). |
| Notion DB dropdown is empty in n8n | Verify the `DentalFlow` integration is connected to the `DentalFlow Operations` page (`••• → Connections`) in the same Notion workspace. |
| Gemini returns `404` or times out | Switch to **`Gemini 3.6 Flash`** (`gemini-2.5-flash` may return `404`; `3.8 Flash` can stall on long calls). |
| `Compute Real Metrics` says `Get All Errors` hasn't executed | Keep the L3 Weekly Report chained sequentially: `Schedule → Get All Inquiries → Get All Errors → Compute Real Metrics`. |
| L4 SSRF node rejects valid `https://` URLs | Ensure the node uses the pure-JS regex validator from `workflows/level-4/dentalflow-l4-research.json` (not `new URL()`, which can throw in sandboxed Code runners). |
| `TypeError: __webpack_modules__[moduleId] is not a function` | Stop `next start`, delete `dashboard/.next`, run `npm run build`, and restart `npm run start`. |

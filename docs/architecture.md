# DentalFlow Architecture

DentalFlow is a five-level business operations automation platform for a fictional German dental practice, built on **100% synthetic data**.

## High-Level Flow

```mermaid
flowchart LR
    EXT["External Forms<br/>(OnePage / Webflow / Tally)"] -->|POST /api/intake| API["Next.js API Layer<br/>(Rate Limit + Sanitize + SSRF)"]
    FORM["n8n Form Trigger"] --> L1["L1/L2 Workflow<br/>(Validate + FNV-1a Dedupe)"]
    L1 --> AI["Gemini 3.6 Flash<br/>(Classify → QC → Draft → Safety)"]
    AI --> NOTION[("Notion Workspace<br/>Inquiries · Error Log<br/>Weekly Reports · Research")]
    API --> NOTION
    ERR["Error Trigger<br/>(Error Handler)"] --> NOTION
    SCHED["Monday 08:00<br/>Weekly Report"] --> NOTION
    L4["L4 Research<br/>(SSRF Gate + HTML Strip)"] --> NOTION
    L2HI["High-Urgency Customer"] --> CU["L3 ClickUp Template"]
    NOTION --> UI["Next.js 15 Dashboard<br/>(ISR 15s + TTL Cache + Indexes)"]
```

## Five-Level Breakdown

| Level | Component | Responsibility |
| :--- | :--- | :--- |
| **1 — Router** | `workflows/level-1/dentalflow-l1-router.json` | Validates form fields, calls Gemini 3.6 Flash for strict JSON classification (`customer`, `applicant`, `spam`, `other`), enforces schema + `confidence >= 0.70` gate (`Needs review` fallback), saves to Notion `Inquiries`. |
| **2 — Trust & QC** | `workflows/level-2/dentalflow-l2-trust.json`, `dentalflow-error-handler.json` | Pure-JS dual FNV-1a deduplication key before calling Gemini, second AI QC pass, German reply drafting (never auto-sent, skipped for spam), reply safety checker (blocks invented prices, dates, medical advice, or applicant ranking), bounded retries (`3×`, 2s wait), and centralized Notion `Error Log`. |
| **3 — Action** | `workflows/level-3/dentalflow-l3-weekly-report.json`, `dentalflow-l3-clickup-escalation.json`, `test-data/` | Scheduled Monday 08:00 (`Europe/Berlin`) report aggregating real counts with EN/DE commentary, ClickUp task template restricted to `customer` + `high` urgency, and 20-message synthetic German evaluation suite with Python evaluator. |
| **4 — Research** | `workflows/level-4/dentalflow-l4-research.json` | Pure-JS SSRF filter, 10s fetch timeout, max 3 redirects, HTML/script stripping capped at 12,000 chars, quote-backed findings stored in Notion `Research Records`, and swappable `provider` field (`public_html` now, Perplexity-ready later). |
| **5 — Dashboard** | `dashboard/` | Neon-inspired Next.js 15 + TypeScript + Tailwind + Recharts app with landing page (`/`), console (`/dashboard`, `/inbox`, `/review`, `/automations`, `/research`, `/reports`), in-app `/setup` guide, and server-only Notion integration. |

## Notion Database Schema

Parent page: **`DentalFlow Operations`** (shared with internal integration `DentalFlow`).

- **`Inquiries`**: `Name` (Title), `Email`, `Message`, `Type`, `Urgency`, `Confidence`, `Summary`, `Missing info`, `Draft reply`, `Research`, `Status`, `Dedupe key`, `Created`
- **`Error Log`**: `Error` (Title), `Workflow`, `Step`, `Inquiry`, `Execution ID`, `Created`
- **`Weekly Reports`**: `Week` (Title), `Total`, `Customers`, `Applicants`, `Spam`, `Needs review`, `Approved`, `Errors`, `Commentary`
- **`Research Records`**: `Company` (Title), `Website`, `Findings`, `Sources`, `Research date`, `Status`

## Security Model

See [security-review.md](security-review.md) for the full OWASP-mapped review.

- **Server-only secrets:** `NOTION_API_KEY` and `INTAKE_WEBHOOK_SECRET` are never sent to browser bundles; n8n credentials are encrypted inside Docker volume `n8n_data` and excluded from exported JSONs.
- **SSRF protection:** Both `dashboard/lib/security.ts` and `L4 Research` use a pure-JS regex URL filter blocking non-HTTP schemes, embedded credentials, `localhost`, `.local`, `.internal`, private/loopback/link-local IPv4 (`0.x`, `10.x`, `127.x`, `169.254.x`, `172.16–31.x`, `192.168.x`), and private IPv6 (`fc`, `fd`, `fe80`).
- **Prompt-injection & XSS defenses:** Control-char stripping, HTML escaping, prompt-injection pattern flagging (`Needs review`), strict enum/schema validation, separate QC and safety LLM passes, and zero auto-send.
- **API abuse controls:** Sliding-window per-IP rate limiting (`20/min` intake, `40/min` status PATCH), `32 KB` body cap (`413`), `application/json` check (`415`), optional Bearer token (`INTAKE_WEBHOOK_SECRET`), and security headers (`CSP`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`).

## Performance Design

- **No N+1 queries:** Parallel `Promise.all` fetches in `/dashboard` and single-pass aggregation.
- **O(1) indexes:** `buildInquiryIndexes()` builds `byId` (`Map`), `byDedupeKey` (`Set`), and category/urgency/status count maps in `dashboard/lib/cache.ts`.
- **Caching + ISR:** 15-second server-side TTL cache invalidated immediately on `POST /api/intake` and `PATCH /api/inquiries/[id]/status`, paired with Next.js `revalidate = 15` on all dashboard routes.
- **Lazy loading:** `next/dynamic` splits Recharts into client-only chunks (`LazyCharts.tsx`), keeping initial JS at ~106–110 kB across routes.
- **Optimistic UI:** `ReviewClient.tsx` updates approval status immediately and rolls back automatically if the server rejects the request.

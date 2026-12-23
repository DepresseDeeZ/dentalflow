# DentalFlow Technical Interview Guide

Prepared for the **Working Student — AI & Automation** role at **GOESMANN DIGITAL CONSULTING GmbH (GDC)**, Paderborn.

## Core Design Decisions & Talking Points

### 1. Why n8n + deterministic Code gates instead of a chatbot?
- **Problem:** Business processes fail silently when you pass raw form input straight to an LLM and trust the output.
- **Approach:** Deterministic validation runs *before* the LLM (saves tokens, blocks bad emails/oversized inputs), and strict JSON/enum/confidence validation runs *after* the LLM (`confidence < 0.70` → `Needs review`).
- **Limitation:** Deterministic regexes catch format errors, not nuanced semantic errors — which is why Level 2 adds a second AI QC pass and human approval.

### 2. How does idempotency work in Level 2 and `/api/intake`?
- **Problem:** Double-clicks, browser refreshes, and webhook retries create duplicate Notion records and duplicate ClickUp tasks.
- **Approach:** Compute a deterministic pure-JS dual 32-bit FNV-1a key (`df_...`) from normalized `email | message`. Query Notion (or check the O(1) `byDedupeKey` `Set`) *before* calling Gemini or creating rows.
- **Why pure JS?** n8n's isolated Code runner may restrict `require('crypto')`, so a pure-JS hash stays portable across self-hosted n8n setups.

### 3. Why separate Classify → QC → Draft → Safety?
- Asking one prompt to both generate and audit its own answer hides mistakes. Splitting into focused calls lets each gate fail independently into **`Needs review`**.
- **Guardrails:** AI replies are **never sent automatically**; job applicants are **never ranked or rejected automatically**; drafts inventing prices, appointment slots, or medical advice are blocked.

### 4. Real debugging stories from building DentalFlow
- **Container vs. endpoint debugging:** When `Classify with Gemini` timed out (`300000ms`), we first ran `fetch()` inside `dentalflow-n8n` to prove DNS/HTTPS worked (`404`), isolating the issue to model latency on `Gemini 3.8 Flash` (`2.5 Flash` returned `404`), and moved to **`Gemini 3.6 Flash`**.
- **n8n parallel fan-in:** In the Weekly Report workflow, parallel branches fired `Compute Real Metrics` before `Get All Errors` ran. Rewiring sequentially fixed the race condition deterministically.
- **Sandboxed `new URL()` failure:** Inside L4's Code node, `new URL("https://n8n.io")` threw in the isolated runner and falsely marked valid sites unsafe. Inspecting the execution output revealed the exact error, and replacing it with a strict pure-JS URL regex fixed both happy-path and SSRF blocks.

### 5. Security & Performance Trade-offs
- **SSRF defense:** Blocks `localhost`, `.local`, `.internal`, private IPv4/IPv6 ranges, embedded URL credentials, and non-HTTP schemes. **Known limitation:** DNS rebinding requires checking the resolved IP right before connecting in a custom backend proxy.
- **Rate limiting:** In-memory sliding-window limiter (`20/min` intake, `40/min` status) protects a single instance; multi-instance hosting should swap in Redis/Upstash.
- **Performance:** Parallel `Promise.all` fetches, O(1) `Map`/`Set` indexes, 15s TTL cache with invalidation on write, `revalidate = 15` ISR pages, `next/dynamic` lazy-loaded Recharts (`217 kB → 110 kB` initial JS on `/dashboard`), and optimistic approvals with rollback.

## 2-Minute Live Demo Script

1. **0:00–0:25 — Problem & Landing Page (`/`):** Explain DentalFlow isn't a generic chatbot — it automates triage, recruitment intake, reporting, and research for a fictional dental practice using 100% synthetic data.
2. **0:25–0:55 — Level 2 Trust Workflow (n8n):** Show the duplicate test stopping at `Not a Duplicate?`, then show a German inquiry with `Draft reply`, safety check, and `Error Handler` wired to Notion `Error Log`.
3. **0:55–1:25 — Level 3 Reporting & Level 4 SSRF Safety:** Show `Weekly Reports` (`2026-W52` EN/DE commentary) and `L4 Research` blocking `http://127.0.0.1:5678` while quoting `https://n8n.io`.
4. **1:25–2:00 — Level 5 Dashboard & `/setup`:** Walk through `/dashboard` KPIs, `/review` optimistic Approve button, `/setup` plug-and-play guide, and note honest limits (auth on `/review`, Redis rate limit, DNS-rebinding check for production).

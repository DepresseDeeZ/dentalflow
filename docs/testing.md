# DentalFlow Testing & Verification Guide

All test data is **100% synthetic**. Never submit real patient or applicant personal data.

## 1. Validate the 20-Message German Dataset

```bash
python scripts/evaluate-results.py --check-dataset
```

```text
Dataset Integrity: OK
  Total messages:        20
  Invalid (pre-LLM):     2   (DF-17 bad email, DF-18 too short)
  Duplicates (dedupe):   1   (DF-20 duplicate of DF-03)
  Classifiable:          17  {'customer': 7, 'applicant': 3, 'spam': 5, 'other': 2}
  Expected manual rev.:  3   (DF-12 vague, DF-13 mixed intent, DF-16 prompt injection)
```

> **Note on live LLM metrics:** Dataset integrity above was verified via `scripts/evaluate-results.py --check-dataset`. Live Gemini classification accuracy is intentionally **not** hardcoded or fabricated in this repo; run the 20 synthetic messages through your own connected n8n instance and save the outputs to `test-data/actual-results.json` to generate real accuracy and confusion-matrix numbers:

```bash
python scripts/evaluate-results.py --actual test-data/actual-results.json
```

## 2. Verify Level 2 Idempotency & Safety Gates

1. Open `DentalFlow - L2 Trust` in n8n and execute with:
   - Name: `Lukas Meyer (Test)`
   - Email: `lukas.meyer@example.com`
   - Message: `Hallo, ich habe beim Essen ein Stück von meinem Backenzahn abgebrochen. Können Sie mich bitte bald zurückrufen?`
2. Confirm a row lands in Notion `Inquiries` with a `df_...` `Dedupe key` and a polite German `Draft reply` (no invented prices, appointment dates, or medical advice).
3. Run again with the **exact same email and message**.
4. Confirm execution stops at **`Not a Duplicate?` (false)** without calling Gemini or creating a duplicate Notion row.

## 3. Verify Level 4 SSRF Protection

1. **Positive test:** Run `DentalFlow - L4 Research` with `https://n8n.io`. Confirm it follows the `true` branch and stores quote-backed findings in Notion `Research Records` with `Status = Completed`.
2. **Negative test (SSRF block):** Run with `http://127.0.0.1:5678` (or `http://localhost:5678` / `http://169.254.169.254/latest/meta-data`). Confirm it stops at **`URL Safe?` (false)** with `Blocked unsafe/private URL target (SSRF protection).` and never performs an HTTP fetch.

## 4. Verify `POST /api/intake` Controls

With `npm run start` running on `http://localhost:3000`:

```bash
# Valid submission (expect 201, or 200 if already submitted)
curl -i -X POST http://localhost:3000/api/intake \
  -H "Content-Type: application/json" \
  -d '{"name":"Anna Becker","email":"anna.becker@example.com","message":"Starke Zahnschmerzen seit gestern."}'

# Repeat same payload (expect 200 {"duplicate": true})
curl -i -X POST http://localhost:3000/api/intake \
  -H "Content-Type: application/json" \
  -d '{"name":"Anna Becker","email":"anna.becker@example.com","message":"Starke Zahnschmerzen seit gestern."}'

# SSRF URL rejected (expect 400)
curl -i -X POST http://localhost:3000/api/intake \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"t@example.com","website":"http://127.0.0.1:5678","message":"Testing SSRF check."}'

# Wrong Content-Type rejected (expect 415)
curl -i -X POST http://localhost:3000/api/intake \
  -H "Content-Type: text/plain" \
  -d 'hello'
```

## 5. Production Build & Secret Scan

```powershell
cd dashboard
npm run build
```

Verify zero TypeScript/lint errors and confirm `/setup`, `/dashboard`, `/inbox`, `/review`, `/automations`, `/research`, and `/reports` all compile cleanly.

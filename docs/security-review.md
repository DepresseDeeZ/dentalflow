# DentalFlow Security Review

Reviewed with `UnitOneAI/SecuritySkills` (`prompt-injection`, `api-security`, `secrets-management`).
Scope: `dashboard/` Next.js app, `workflows/` n8n JSONs, `scripts/`.

## Summary

- **Hardcoded secret scan:** `NO_HARDCODED_SECRETS_FOUND` (checked `ntn_`, `secret_`, `AIza`, `sk-`, `pk_` patterns across repo, excluding `node_modules`, `.next`, `.git`).
- **Docker exposure:** `dentalflow-n8n` binds to `127.0.0.1:5678` only.
- **Data rule:** 100% synthetic test data; no real patient or applicant PII.

## Findings & Status

| ID | Category | Severity | Status | Evidence / Action |
| :--- | :--- | :--- | :--- | :--- |
| SEC-001 | OWASP API2:2023 (Auth) | Medium | Mitigated (optional env) | `POST /api/intake` now enforces `Authorization: Bearer <INTAKE_WEBHOOK_SECRET>` whenever `INTAKE_WEBHOOK_SECRET` is configured. Add session auth before deploying `/review` publicly. |
| SEC-002 | OWASP API4:2023 (Resource Consumption) | Low | Mitigated (single-instance) | Sliding-window rate limiter (`20/min` intake, `40/min` status), `32 KB` body limit (`413`), `Content-Type` check (`415`). Replace in-memory `Map` with Redis/Upstash for multi-instance production. |
| SEC-003 | OWASP API7:2023 (SSRF) | Medium | Mitigated (app layer) | Pure-JS validator blocks `localhost`, `.local`, `.internal`, private IPv4/IPv6, embedded URL credentials, and non-HTTP schemes in both `lib/security.ts` and `L4 Research`. **Open for prod:** add DNS-resolution IP check to prevent DNS rebinding. |
| SEC-004 | OWASP LLM01:2025 (Prompt Injection) | Medium | Mitigated (defense in depth) | Control-char stripping, HTML escaping, regex flagging (`Needs review`), strict JSON schema validation, confidence gate (`< 0.70`), separate QC & safety checker LLM passes, and no auto-send. |
| SEC-005 | OWASP API8:2023 (Misconfiguration) | Low | Open (hardening) | Security headers enabled (`nosniff`, `DENY`, `Referrer-Policy`, `Permissions-Policy`, `poweredByHeader: false`). Tighten CSP `'unsafe-inline' 'unsafe-eval'` to nonces before public production rollout. |
| SEC-006 | Secrets Management | Info | Mitigated | Zero secrets in Git or exported n8n JSONs; `.env` and `.env.local` are gitignored; `NOTION_API_KEY` is server-only. Rotate keys periodically per NIST SP 800-57. |

import { NextRequest, NextResponse } from "next/server";
import { createIntakeRecord, getInquiriesWithIndexes } from "@/lib/notion";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import {
  computeDedupeKey,
  detectPromptInjection,
  isValidEmail,
  neutralizeHtml,
  stripUnsafeText,
  validateSafePublicUrl,
} from "@/lib/security";

const MAX_BODY_BYTES = 32 * 1024;

/**
 * Universal inbound form connector: accepts JSON submissions from ANY company form
 * (OnePage, Webflow, Tally, custom HTML/React forms) with rate limiting, strict validation,
 * HTML neutralization, SSRF checks on optional website URLs, prompt-injection detection,
 * and idempotent deduplication.
 */
export async function POST(req: NextRequest) {
  const ip = getClientIp(req.headers);
  const rl = checkRateLimit(`intake:${ip}`, 20, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
    );
  }

  // Optional shared-secret authentication for production deployments (OWASP API2:2023)
  const expectedToken = process.env.INTAKE_WEBHOOK_SECRET?.trim();
  if (expectedToken) {
    const authHeader = req.headers.get("authorization") ?? "";
    const provided = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
    if (provided !== expectedToken) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }

  const contentType = req.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return NextResponse.json(
      { error: "Unsupported Content-Type. Expected application/json." },
      { status: 415 }
    );
  }

  const contentLength = Number(req.headers.get("content-length") ?? "0");
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Payload too large (max 32 KB)." }, { status: 413 });
  }

  let rawText = "";
  try {
    rawText = await req.text();
  } catch {
    return NextResponse.json({ error: "Could not read request body." }, { status: 400 });
  }
  if (rawText.length > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Payload too large (max 32 KB)." }, { status: 413 });
  }

  let body: Record<string, unknown>;
  try {
    const parsed = JSON.parse(rawText);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json({ error: "JSON body must be an object." }, { status: 400 });
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const name = neutralizeHtml(stripUnsafeText(body.name, 120));
  const email = stripUnsafeText(body.email, 254).toLowerCase();
  const message = neutralizeHtml(stripUnsafeText(body.message, 3000));
  const website = stripUnsafeText(body.website ?? body.company ?? "", 500);
  const source = neutralizeHtml(stripUnsafeText(body.source ?? "external_form", 60));

  const errors: string[] = [];
  if (!name || name.length < 2) errors.push("name is required (2–120 chars)");
  if (!isValidEmail(email)) errors.push("valid email is required");
  if (!message || message.length < 5) errors.push("message is required (5–3000 chars)");

  if (website && /^https?:\/\//i.test(website)) {
    const check = validateSafePublicUrl(website);
    if (!check.safe) errors.push(`website rejected: ${check.reason}`);
  }

  if (errors.length > 0) {
    return NextResponse.json({ error: "Validation failed", details: errors }, { status: 400 });
  }

  const dedupeKey = computeDedupeKey(email, message);
  const { indexes } = await getInquiriesWithIndexes();
  if (indexes.byDedupeKey.has(dedupeKey)) {
    return NextResponse.json(
      { ok: true, duplicate: true, dedupeKey, message: "Duplicate inquiry ignored (idempotent)." },
      { status: 200 }
    );
  }

  const flaggedInjection = detectPromptInjection(message);
  const saved = await createIntakeRecord({
    name,
    email,
    message,
    dedupeKey,
    flaggedInjection,
    source,
  });

  if (!saved.ok) {
    return NextResponse.json({ error: saved.error ?? "Failed to persist inquiry" }, { status: 502 });
  }

  return NextResponse.json(
    {
      ok: true,
      duplicate: false,
      dedupeKey,
      flaggedInjection,
      mode: saved.mode,
    },
    { status: 201 }
  );
}

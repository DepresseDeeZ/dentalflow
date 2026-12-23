import { NextRequest, NextResponse } from "next/server";
import { updateInquiryStatus } from "@/lib/notion";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import type { InquiryStatus } from "@/lib/types";

const ALLOWED: InquiryStatus[] = ["New", "Needs review", "Approved", "Error"];

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const ip = getClientIp(req.headers);
  const rl = checkRateLimit(`status:${ip}`, 40, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Too many requests" },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
    );
  }

  const { id } = await context.params;
  if (!id || id.length > 120 || !/^[a-zA-Z0-9-]+$/.test(id)) {
    return NextResponse.json({ error: "Invalid inquiry ID" }, { status: 400 });
  }

  let body: { status?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const status = String(body.status ?? "") as InquiryStatus;
  if (!ALLOWED.includes(status)) {
    return NextResponse.json({ error: "Invalid status value" }, { status: 400 });
  }

  const result = await updateInquiryStatus(id, status);
  if (!result.ok) {
    return NextResponse.json({ error: result.error ?? "Update failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true, id, status, mode: result.mode });
}

import { buildInquiryIndexes, getCached, invalidateCache, setCached } from "./cache";
import {
  DEMO_ERRORS,
  DEMO_INQUIRIES,
  DEMO_REPORTS,
  DEMO_RESEARCH,
} from "./demo-data";
import type {
  DataResult,
  ErrorLogRecord,
  InquiryRecord,
  InquiryStatus,
  InquiryType,
  ResearchRecord,
  UrgencyLevel,
  WeeklyReportRecord,
} from "./types";

const NOTION_VERSION = "2022-06-28";
const API_BASE = "https://api.notion.com/v1";

type NotionProp = Record<string, unknown>;
type NotionPage = {
  id: string;
  created_time: string;
  properties: Record<string, NotionProp>;
};

function readTitle(prop?: NotionProp): string {
  const arr = (prop?.title as Array<{ plain_text?: string }>) ?? [];
  return arr.map((t) => t.plain_text ?? "").join("").trim();
}

function readText(prop?: NotionProp): string {
  const arr = (prop?.rich_text as Array<{ plain_text?: string }>) ?? [];
  return arr.map((t) => t.plain_text ?? "").join("").trim();
}

function readSelect(prop?: NotionProp): string {
  const sel = prop?.select as { name?: string } | null | undefined;
  return sel?.name ?? "";
}

function readNumber(prop?: NotionProp): number {
  const n = prop?.number;
  return typeof n === "number" ? n : 0;
}

function readEmail(prop?: NotionProp): string {
  return typeof prop?.email === "string" ? prop.email : "";
}

function readUrl(prop?: NotionProp): string {
  return typeof prop?.url === "string" ? prop.url : "";
}

function readDate(prop?: NotionProp): string {
  const d = prop?.date as { start?: string } | null | undefined;
  return d?.start ?? "";
}

function getNotionToken(): string | undefined {
  const token = process.env.NOTION_API_KEY?.trim();
  if (!token || token.includes("your_notion")) return undefined;
  return token;
}

async function queryDatabase(dbId: string, token: string): Promise<NotionPage[]> {
  const res = await fetch(`${API_BASE}/databases/${dbId}/query`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Notion-Version": NOTION_VERSION,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ page_size: 100 }),
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`Notion query failed (${res.status})`);
  }
  const data = (await res.json()) as { results?: NotionPage[] };
  return data.results ?? [];
}

export async function getInquiries(): Promise<DataResult<InquiryRecord>> {
  const cached = getCached<DataResult<InquiryRecord>>("inquiries");
  if (cached) return cached;

  const token = getNotionToken();
  const dbId = process.env.NOTION_INQUIRIES_DB_ID?.trim();
  if (!token || !dbId || dbId.includes("your_")) {
    const demo: DataResult<InquiryRecord> = {
      items: DEMO_INQUIRIES,
      source: "demo",
      note: "Showing explicitly labelled demo fixtures until dashboard/.env.local is configured.",
    };
    setCached("inquiries", demo);
    return demo;
  }
  try {
    const pages = await queryDatabase(dbId, token);
    const items: InquiryRecord[] = pages.map((p) => ({
      id: p.id,
      name: readTitle(p.properties.Name) || "Unnamed",
      email: readEmail(p.properties.Email),
      message: readText(p.properties.Message),
      type: (readSelect(p.properties.Type).toLowerCase() || "other") as InquiryType,
      urgency: (readSelect(p.properties.Urgency).toLowerCase() || "medium") as UrgencyLevel,
      confidence: readNumber(p.properties.Confidence),
      summary: readText(p.properties.Summary),
      missingInfo: readText(p.properties["Missing info"]),
      draftReply: readText(p.properties["Draft reply"]),
      research: readText(p.properties.Research),
      status: (readSelect(p.properties.Status) || "New") as InquiryStatus,
      dedupeKey: readText(p.properties["Dedupe key"]),
      createdAt: p.created_time,
    }));
    items.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    const result: DataResult<InquiryRecord> = { items, source: "notion" };
    setCached("inquiries", result);
    return result;
  } catch (err) {
    return {
      items: DEMO_INQUIRIES,
      source: "demo",
      note: `Notion error (${err instanceof Error ? err.message : "unknown"}). Falling back to demo fixtures.`,
    };
  }
}

export async function getInquiriesWithIndexes() {
  const res = await getInquiries();
  const indexes = buildInquiryIndexes(res.items);
  return { ...res, indexes };
}

export async function getErrorLogs(): Promise<DataResult<ErrorLogRecord>> {
  const cached = getCached<DataResult<ErrorLogRecord>>("errors");
  if (cached) return cached;

  const token = getNotionToken();
  const dbId = process.env.NOTION_ERROR_LOG_DB_ID?.trim();
  if (!token || !dbId || dbId.includes("your_")) {
    const demo: DataResult<ErrorLogRecord> = { items: DEMO_ERRORS, source: "demo" };
    setCached("errors", demo);
    return demo;
  }
  try {
    const pages = await queryDatabase(dbId, token);
    const items: ErrorLogRecord[] = pages.map((p) => ({
      id: p.id,
      error: readTitle(p.properties.Error) || "Unknown error",
      workflow: readText(p.properties.Workflow),
      step: readText(p.properties.Step),
      inquiry: readText(p.properties.Inquiry),
      executionId: readText(p.properties["Execution ID"]),
      createdAt: p.created_time,
    }));
    items.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    const result: DataResult<ErrorLogRecord> = { items, source: "notion" };
    setCached("errors", result);
    return result;
  } catch {
    return { items: DEMO_ERRORS, source: "demo" };
  }
}

export async function getWeeklyReports(): Promise<DataResult<WeeklyReportRecord>> {
  const cached = getCached<DataResult<WeeklyReportRecord>>("reports");
  if (cached) return cached;

  const token = getNotionToken();
  const dbId = process.env.NOTION_WEEKLY_REPORTS_DB_ID?.trim();
  if (!token || !dbId || dbId.includes("your_")) {
    const demo: DataResult<WeeklyReportRecord> = { items: DEMO_REPORTS, source: "demo" };
    setCached("reports", demo);
    return demo;
  }
  try {
    const pages = await queryDatabase(dbId, token);
    const items: WeeklyReportRecord[] = pages.map((p) => ({
      id: p.id,
      week: readTitle(p.properties.Week) || "Unknown week",
      total: readNumber(p.properties.Total),
      customers: readNumber(p.properties.Customers),
      applicants: readNumber(p.properties.Applicants),
      spam: readNumber(p.properties.Spam),
      needsReview: readNumber(p.properties["Needs review"]),
      approved: readNumber(p.properties.Approved),
      errors: readNumber(p.properties.Errors),
      commentary: readText(p.properties.Commentary),
    }));
    items.sort((a, b) => a.week.localeCompare(b.week));
    const result: DataResult<WeeklyReportRecord> = { items, source: "notion" };
    setCached("reports", result);
    return result;
  } catch {
    return { items: DEMO_REPORTS, source: "demo" };
  }
}

export async function getResearchRecords(): Promise<DataResult<ResearchRecord>> {
  const cached = getCached<DataResult<ResearchRecord>>("research");
  if (cached) return cached;

  const token = getNotionToken();
  const dbId = process.env.NOTION_RESEARCH_DB_ID?.trim();
  if (!token || !dbId || dbId.includes("your_")) {
    const demo: DataResult<ResearchRecord> = { items: DEMO_RESEARCH, source: "demo" };
    setCached("research", demo);
    return demo;
  }
  try {
    const pages = await queryDatabase(dbId, token);
    const items: ResearchRecord[] = pages.map((p) => ({
      id: p.id,
      company: readTitle(p.properties.Company) || "Unnamed",
      website: readUrl(p.properties.Website),
      findings: readText(p.properties.Findings),
      sources: readText(p.properties.Sources),
      researchDate: readDate(p.properties["Research date"]) || p.created_time.slice(0, 10),
      status: readSelect(p.properties.Status) || "Pending",
    }));
    items.sort((a, b) => b.researchDate.localeCompare(a.researchDate));
    const result: DataResult<ResearchRecord> = { items, source: "notion" };
    setCached("research", result);
    return result;
  } catch {
    return { items: DEMO_RESEARCH, source: "demo" };
  }
}

export async function updateInquiryStatus(
  pageId: string,
  status: InquiryStatus
): Promise<{ ok: boolean; mode: "notion" | "demo"; error?: string }> {
  const token = getNotionToken();
  invalidateCache("inquiries");
  if (!token || pageId.startsWith("demo-")) {
    return { ok: true, mode: "demo" };
  }
  const res = await fetch(`${API_BASE}/pages/${pageId}`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${token}`,
      "Notion-Version": NOTION_VERSION,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      properties: {
        Status: { select: { name: status } },
      },
    }),
  });
  if (!res.ok) {
    return { ok: false, mode: "notion", error: `Notion PATCH failed (${res.status})` };
  }
  invalidateCache("inquiries");
  return { ok: true, mode: "notion" };
}

export async function createIntakeRecord(input: {
  name: string;
  email: string;
  message: string;
  dedupeKey: string;
  flaggedInjection: boolean;
  source: string;
}): Promise<{ ok: boolean; mode: "notion" | "demo"; error?: string }> {
  const token = getNotionToken();
  const dbId = process.env.NOTION_INQUIRIES_DB_ID?.trim();
  if (!token || !dbId || dbId.includes("your_")) {
    return { ok: true, mode: "demo" };
  }
  const status: InquiryStatus = input.flaggedInjection ? "Needs review" : "New";
  const res = await fetch(`${API_BASE}/pages`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Notion-Version": NOTION_VERSION,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      parent: { database_id: dbId },
      properties: {
        Name: { title: [{ text: { content: input.name } }] },
        Email: { email: input.email },
        Message: { rich_text: [{ text: { content: input.message.slice(0, 1900) } }] },
        Type: { select: { name: "other" } },
        Urgency: { select: { name: "medium" } },
        Confidence: { number: input.flaggedInjection ? 0.2 : 0.0 },
        Summary: {
          rich_text: [
            {
              text: {
                content: input.flaggedInjection
                  ? `[SECURITY FLAG: possible prompt injection via ${input.source}]`
                  : `Received via universal intake API (${input.source}) — pending n8n triage.`,
              },
            },
          ],
        },
        Status: { select: { name: status } },
        "Dedupe key": { rich_text: [{ text: { content: input.dedupeKey } }] },
      },
    }),
  });
  if (!res.ok) {
    return { ok: false, mode: "notion", error: `Notion POST failed (${res.status})` };
  }
  invalidateCache("inquiries");
  return { ok: true, mode: "notion" };
}

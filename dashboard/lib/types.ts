export type InquiryType = "customer" | "applicant" | "spam" | "other";
export type UrgencyLevel = "low" | "medium" | "high";
export type InquiryStatus = "New" | "Needs review" | "Approved" | "Error";

export interface InquiryRecord {
  id: string;
  name: string;
  email: string;
  message: string;
  type: InquiryType;
  urgency: UrgencyLevel;
  confidence: number;
  summary: string;
  missingInfo: string;
  draftReply: string;
  research: string;
  status: InquiryStatus;
  dedupeKey: string;
  createdAt: string;
}

export interface ErrorLogRecord {
  id: string;
  error: string;
  workflow: string;
  step: string;
  inquiry: string;
  executionId: string;
  createdAt: string;
}

export interface WeeklyReportRecord {
  id: string;
  week: string;
  total: number;
  customers: number;
  applicants: number;
  spam: number;
  needsReview: number;
  approved: number;
  errors: number;
  commentary: string;
}

export interface ResearchRecord {
  id: string;
  company: string;
  website: string;
  findings: string;
  sources: string;
  researchDate: string;
  status: string;
}

export interface DataResult<T> {
  items: T[];
  source: "notion" | "demo";
  note?: string;
}

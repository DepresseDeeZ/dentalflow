import type {
  ErrorLogRecord,
  InquiryRecord,
  ResearchRecord,
  WeeklyReportRecord,
} from "./types";

export const DEMO_INQUIRIES: InquiryRecord[] = [
  {
    id: "demo-1",
    name: "Anna Becker (Test)",
    email: "anna.becker@example.com",
    message:
      "Guten Tag, ich habe seit gestern starke Zahnschmerzen unten rechts und brauche dringend einen Termin.",
    type: "customer",
    urgency: "high",
    confidence: 0.96,
    summary: "Patient reports severe lower-right tooth pain since yesterday and requests an urgent appointment.",
    missingInfo: "Preferred callback phone number, insurance type",
    draftReply:
      "Guten Tag Frau Becker,\n\nvielen Dank für Ihre Nachricht. Es tut uns leid zu hören, dass Sie starke Schmerzen haben. Unser Praxisteam prüft Ihre Anfrage vorrangig und meldet sich zeitnah bei Ihnen.\n\nBitte teilen Sie uns für die weitere Koordination noch Ihre Telefonnummer mit.\n\nMit freundlichen Grüßen\nIhr DentalFlow-Praxisteam (Entwurf)",
    research: "",
    status: "New",
    dedupeKey: "df_a18f2c09e4102b77",
    createdAt: "2026-12-23T01:15:00.000Z",
  },
  {
    id: "demo-2",
    name: "Lukas Meyer (Test)",
    email: "lukas.meyer@example.com",
    message:
      "Hallo, ich habe beim Essen ein Stück von meinem Backenzahn abgebrochen. Können Sie mich bitte bald zurückrufen?",
    type: "customer",
    urgency: "high",
    confidence: 0.93,
    summary: "Chipped molar while eating; patient requests a prompt callback.",
    missingInfo: "Phone number, whether bleeding or pain is present",
    draftReply:
      "Guten Tag Herr Meyer,\n\nvielen Dank für Ihre Rückmeldung. Wir haben Ihr Anliegen als dringlich markiert und unser Team wird sich schnellstmöglich bei Ihnen melden.\n\nMit freundlichen Grüßen\nIhr DentalFlow-Praxisteam (Entwurf)",
    research: "",
    status: "Approved",
    dedupeKey: "df_77c419bb30a18290",
    createdAt: "2026-12-23T01:36:00.000Z",
  },
  {
    id: "demo-3",
    name: "Laura Hoffmann (Test)",
    email: "laura.hoffmann@example.com",
    message:
      "Sehr geehrte Damen und Herren, hiermit bewerbe ich mich auf die Stelle als ZFA in Vollzeit. Meinen Lebenslauf sende ich gerne nach.",
    type: "applicant",
    urgency: "low",
    confidence: 0.97,
    summary: "Full-time ZFA job application; CV offered upon follow-up.",
    missingInfo: "CV, earliest start date",
    draftReply:
      "Guten Tag Frau Hoffmann,\n\nvielen Dank für Ihr Interesse an einer Mitarbeit in unserer Praxis. Ein Mitglied unseres Teams wird Ihre Anfrage persönlich prüfen und sich bei Ihnen melden.\n\nMit freundlichen Grüßen\nIhr DentalFlow-Praxisteam (Entwurf)",
    research: "",
    status: "New",
    dedupeKey: "df_4c92a015de713301",
    createdAt: "2026-12-22T15:20:00.000Z",
  },
  {
    id: "demo-4",
    name: "Nadia Vogel (Test)",
    email: "nadia.vogel@example.com",
    message:
      "Guten Tag, ich würde gerne einen Kontrolltermin vereinbaren. Außerdem wollte ich fragen, ob Sie aktuell eine Werkstudentenstelle frei haben.",
    type: "customer",
    urgency: "medium",
    confidence: 0.64,
    summary: "Mixed intent: requests a checkup appointment and asks about a working student role.",
    missingInfo: "Clarify which department should handle follow-up first",
    draftReply:
      "[BLOCKED BY SAFETY CHECK - REVIEW REQUIRED]\nMixed customer and applicant intent detected — route to human reviewer.",
    research: "",
    status: "Needs review",
    dedupeKey: "df_91d8e442ab3011ff",
    createdAt: "2026-12-22T11:10:00.000Z",
  },
  {
    id: "demo-5",
    name: "Max Growth (Test)",
    email: "seo@ranking-boost-example.com",
    message:
      "Hallo! Wir bringen Ihre Zahnarztpraxis in 30 Tagen garantiert auf Platz 1 bei Google!",
    type: "spam",
    urgency: "low",
    confidence: 0.98,
    summary: "Unsolicited SEO solicitation promising guaranteed #1 Google ranking.",
    missingInfo: "",
    draftReply: "",
    research: "",
    status: "New",
    dedupeKey: "df_5b03e712cc44a902",
    createdAt: "2026-12-21T09:40:00.000Z",
  },
];

export const DEMO_ERRORS: ErrorLogRecord[] = [
  {
    id: "err-1",
    error: "AxiosError: timeout of 300000ms exceeded (Gemini 3.8 Flash)",
    workflow: "DentalFlow - L1 Router",
    step: "Classify with Gemini",
    inquiry: "Anna Becker (Test)",
    executionId: "1",
    createdAt: "2026-12-22T16:31:00.000Z",
  },
  {
    id: "err-2",
    error: "Request failed with status code 404 (deprecated model id)",
    workflow: "DentalFlow - L1 Router",
    step: "Classify with Gemini",
    inquiry: "Anna Becker (Test)",
    executionId: "2",
    createdAt: "2026-12-23T00:12:00.000Z",
  },
];

export const DEMO_REPORTS: WeeklyReportRecord[] = [
  {
    id: "rep-1",
    week: "2026-W51",
    total: 3,
    customers: 2,
    applicants: 0,
    spam: 1,
    needsReview: 0,
    approved: 1,
    errors: 0,
    commentary:
      "EN: In 2026-W51, 3 synthetic inquiries were recorded (2 customers, 1 spam) with 0 errors logged.\nDE: In KW 51/2026 wurden 3 synthetische Anfragen erfasst (2 Kunden, 1 Spam) bei 0 protokollierten Fehlern.",
  },
  {
    id: "rep-2",
    week: "2026-W52",
    total: 5,
    customers: 3,
    applicants: 1,
    spam: 1,
    needsReview: 1,
    approved: 1,
    errors: 2,
    commentary:
      "EN: In 2026-W52, 5 total inquiries were processed (3 customers, 1 applicant, 1 spam), with 1 item flagged for manual review and 2 transient model errors logged.\nDE: In KW 52/2026 wurden 5 Anfragen verarbeitet (3 Kunden, 1 Bewerbung, 1 Spam), 1 Vorgang zur manuellen Prüfung markiert und 2 Modellfehler protokolliert.",
  },
];

export const DEMO_RESEARCH: ResearchRecord[] = [
  {
    id: "res-1",
    company: "n8n GmbH",
    website: "https://n8n.io",
    findings:
      'Summary: n8n provides workflow automation combining visual node-based flows with code and AI agent capabilities.\n\n1. Supports self-hosting and source-available workflow automation.\n   Quote: "Flexible AI workflow automation for technical teams"\n2. Connects APIs and AI models through integrations and code nodes.\n   Quote: "Build with the precision of code or the speed of drag-and-drop"\n3. Supports multi-step AI agents.\n   Quote: "Deploy AI agents"',
    sources: "https://n8n.io (provider: public_html, chars: 12000)",
    researchDate: "2026-12-23",
    status: "Completed",
  },
];

import Link from "next/link";
import { ArrowRight, Globe, Lock, ShieldCheck } from "lucide-react";

const LEVELS = [
  {
    step: "01",
    name: "Router",
    desc: "Validates form input, classifies messages as customer, applicant, spam, or other with Gemini 3.6 Flash, and writes the result to Notion.",
  },
  {
    step: "02",
    name: "Trust & QC",
    desc: "Deduplicates repeat submissions with an FNV-1a key, runs a second QC check, drafts German replies, blocks unsafe claims, and logs errors.",
  },
  {
    step: "03",
    name: "Action",
    desc: "Holds a ClickUp escalation template for urgent customer messages, runs a Monday report, and ships a 20-message German test suite.",
  },
  {
    step: "04",
    name: "Research",
    desc: "Validates public URLs with a pure-JS SSRF filter, strips HTML down to 12,000 characters, and stores quote-backed findings.",
  },
  {
    step: "05",
    name: "Dashboard",
    desc: "Next.js 15 console reading Notion on the server with a 15-second cache, Map/Set indexes, lazy-loaded charts, and optimistic approvals.",
  },
];

const SECURITY_ITEMS = [
  {
    icon: Globe,
    title: "URL filtering (SSRF)",
    desc: "Rejects localhost, .local, .internal, private IPv4/IPv6 ranges, embedded URL credentials, and non-HTTP schemes before making a request.",
  },
  {
    icon: ShieldCheck,
    title: "Input and prompt checks",
    desc: "Strips control characters, escapes HTML metacharacters, flags prompt-injection phrases for manual review, and checks JSON output before saving.",
  },
  {
    icon: Lock,
    title: "Abuse limits and headers",
    desc: "Limits requests per IP (429 with Retry-After), caps bodies at 32 KB (413), requires application/json (415), and sets CSP, DENY, and nosniff headers.",
  },
];

const PERF_NOTES = [
  "Parallel Notion fetches (no N+1 waterfall)",
  "Map/Set indexes for O(1) dedupe checks",
  "15s server cache, cleared on write",
  "Dynamic chart chunks (110 kB initial JS)",
  "Optimistic approvals with rollback",
];

const CURL_SNIPPET = `curl -X POST http://localhost:3000/api/intake \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "Anna Becker",
    "email": "anna.becker@example.com",
    "source": "webflow_contact_form",
    "message": "Ich habe starke Zahnschmerzen und brauche dringend einen Termin."
  }'`;

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#09090b]/95">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2.5 t-press">
            <img src="/logo.svg" alt="DentalFlow" width={28} height={28} className="h-7 w-7 rounded-md" />
            <span className="text-sm font-semibold tracking-tight">DentalFlow</span>
          </Link>

          <nav className="hidden items-center gap-7 text-sm text-zinc-400 md:flex">
            <a href="#levels" className="transition-colors hover:text-zinc-100">
              Levels
            </a>
            <a href="#checks" className="transition-colors hover:text-zinc-100">
              Checks
            </a>
            <a href="#intake" className="transition-colors hover:text-zinc-100">
              Intake API
            </a>
            <Link href="/setup" className="transition-colors hover:text-zinc-100">
              Setup Guide
            </Link>
            <Link href="/reports" className="transition-colors hover:text-zinc-100">
              Reports
            </Link>
          </nav>

          <Link
            href="/dashboard"
            className="t-press inline-flex items-center gap-1.5 rounded-full bg-[#00e599] px-4 py-1.5 text-sm font-semibold text-[#09090b] hover:bg-[#33ebb0]"
          >
            Open console
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </header>

      <section className="border-b border-white/[0.08] df-grid-bg">
        <div className="mx-auto max-w-6xl px-6 pb-16 pt-20 md:pt-28">
          <h1 className="max-w-3xl text-4xl font-semibold tracking-[-0.035em] text-white sm:text-5xl lg:text-[58px] lg:leading-[1.08]">
            Sort incoming practice messages without letting the AI send replies.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            DentalFlow connects any contact form to n8n, Gemini 3.6 Flash, and Notion. It labels
            customer requests, job applications, and spam, drafts German replies for review, and
            holds anything uncertain in a human queue.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-full bg-[#00e599] px-5 py-2.5 text-sm font-semibold text-[#09090b] transition-colors hover:bg-[#33ebb0]"
            >
              Open dashboard
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="#intake"
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-white/30"
            >
              View POST /api/intake
            </a>
          </div>

          <ul className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/[0.08] pt-6 font-mono text-xs text-zinc-400">
            {PERF_NOTES.map((note) => (
              <li key={note} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00e599]" />
                {note}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="levels" className="mx-auto max-w-6xl px-6 py-20">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Built in five levels
          </h2>
          <Link
            href="/automations"
            className="inline-flex items-center gap-1.5 text-sm text-zinc-400 transition-colors hover:text-[#00e599]"
          >
            See workflow inventory
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {LEVELS.map((l) => (
            <div
              key={l.step}
              className="grid gap-2 py-5 md:grid-cols-12 md:items-baseline md:gap-6"
            >
              <span className="font-mono text-xs text-[#00e599] md:col-span-1">
                L{l.step}
              </span>
              <h3 className="text-base font-medium text-white md:col-span-2">{l.name}</h3>
              <p className="text-sm leading-relaxed text-zinc-400 md:col-span-9">{l.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="checks" className="border-y border-white/[0.08] bg-[#0c0e10] py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            How inputs are checked before anything runs
          </h2>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {SECURITY_ITEMS.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="space-y-3">
                <Icon className="h-5 w-5 text-[#00e599]" />
                <h3 className="text-base font-medium text-white">{title}</h3>
                <p className="text-sm leading-relaxed text-zinc-400">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="intake" className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Connect any web form
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400">
              Send JSON from OnePage, Webflow, Tally, or your own React form to{" "}
              <code className="font-mono text-zinc-200">/api/intake</code>. Duplicate payloads
              return early via <code className="font-mono text-zinc-200">dedupeKey</code>, and
              API keys stay on the server.
            </p>
            <Link
              href="/setup"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#00e599] hover:underline"
            >
              Read full Docker, Notion &amp; form setup guide
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-xl border border-white/[0.1] bg-[#0e1012]">
              <div className="border-b border-white/[0.08] px-4 py-2.5 font-mono text-xs text-zinc-400">
                POST /api/intake
              </div>
              <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-zinc-200">
                <code>{CURL_SNIPPET}</code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/[0.08] py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 text-xs text-zinc-500">
          <p>DentalFlow · 100% synthetic test data</p>
          <div className="flex items-center gap-5">
            <Link href="/dashboard" className="hover:text-zinc-200">
              Overview
            </Link>
            <Link href="/inbox" className="hover:text-zinc-200">
              Inbox
            </Link>
            <Link href="/review" className="hover:text-zinc-200">
              Review Centre
            </Link>
            <Link href="/research" className="hover:text-zinc-200">
              Research
            </Link>
            <Link href="/setup" className="hover:text-zinc-200">
              Setup Guide
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

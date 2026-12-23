import Link from "next/link";
import { ArrowRight, ChevronRight, Github } from "lucide-react";
import { CopyCodeBlock } from "@/components/CopyCodeBlock";
import { CtaCopyPill } from "@/components/landing/CtaCopyPill";
import { GuardrailsCompare } from "@/components/landing/GuardrailsCompare";
import { HeroPillars } from "@/components/landing/HeroPillars";
import { InteractiveTriageFlow } from "@/components/landing/InteractiveTriageFlow";

const STACK_LOGOS = [
  "n8n Community",
  "Gemini 3.6 Flash",
  "Notion API",
  "Next.js 15",
  "TypeScript",
  "Docker",
  "ClickUp Template",
  "OWASP Guardrails",
];

const CURL_SNIPPET = `curl -X POST http://localhost:3000/api/intake \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "Anna Becker",
    "email": "anna.becker@example.com",
    "source": "webflow_contact_form",
    "message": "Ich habe starke Zahnschmerzen und brauche dringend einen Termin."
  }'`;

const BENTO_FEATURES = [
  {
    title: "SSRF-Safe Fetching",
    desc: "Blocks localhost, private IPv4/IPv6 ranges, embedded URL credentials, and non-HTTP schemes before any request.",
    icon: (
      <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true">
        {[10, 20, 30, 38].flatMap((y) =>
          [10, 20, 30, 38].map((x) => {
            const on =
              (x === 20 || x === 30) && (y === 10 || y === 38)
                ? true
                : x === 10 || x === 38
                ? y === 20 || y === 30
                : true;
            return (
              <circle
                key={`${x}-${y}`}
                cx={x}
                cy={y}
                r={on ? 2.6 : 1.4}
                fill={on ? "#0d221a" : "rgba(13,34,26,0.22)"}
              />
            );
          })
        )}
      </svg>
    ),
  },
  {
    title: "Idempotent Dedupe",
    desc: "Pure-JS dual 32-bit FNV-1a hash stops repeat submissions before Gemini runs or duplicate Notion rows appear.",
    icon: (
      <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true">
        {[8, 18, 28, 38].flatMap((y) =>
          [8, 18, 28, 38].map((x) => {
            const on = x === y || x + y === 46;
            return (
              <rect
                key={`${x}-${y}`}
                x={x - 2}
                y={y - 2}
                width="4.5"
                height="4.5"
                fill={on ? "#0d221a" : "rgba(13,34,26,0.2)"}
              />
            );
          })
        )}
      </svg>
    ),
  },
  {
    title: "Cached & Indexed",
    desc: "Parallel Notion fetches, O(1) Map/Set indexes, 15s TTL server cache, ISR pages, and lazy-loaded chart chunks.",
    icon: (
      <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true">
        {[10, 20, 30, 38].flatMap((x, ci) =>
          [10, 20, 30, 38].map((y, ri) => {
            const on = ri >= 3 - ci;
            return (
              <circle
                key={`${x}-${y}`}
                cx={x}
                cy={y}
                r={on ? 2.6 : 1.3}
                fill={on ? "#0d221a" : "rgba(13,34,26,0.2)"}
              />
            );
          })
        )}
      </svg>
    ),
  },
  {
    title: "Universal POST API",
    desc: "Connect OnePage, Webflow, Tally, or React forms to /api/intake with rate limiting (429) and optional Bearer auth.",
    icon: (
      <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true">
        {[10, 19, 28, 37].flatMap((y) =>
          [10, 19, 28, 37].map((x) => {
            const on = y === 19 || y === 28 || x === 37 || (x === 10 && y === 10);
            return (
              <circle
                key={`${x}-${y}`}
                cx={x}
                cy={y}
                r={on ? 2.4 : 1.3}
                fill={on ? "#0d221a" : "rgba(13,34,26,0.2)"}
              />
            );
          })
        )}
      </svg>
    ),
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#000000] text-white">
      {/* A. Announcement Bar */}
      <div className="relative flex h-9 items-center justify-center overflow-hidden border-b border-[#303236] bg-[#18191b] px-4">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 hidden w-44 opacity-50 df-dot-edge md:block"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-44 opacity-50 df-dot-edge md:block"
          aria-hidden="true"
        />
        <Link
          href="/setup"
          className="relative inline-flex items-center gap-1.5 truncate text-xs font-medium text-white transition-colors hover:text-[#00e599] sm:text-[13px]"
        >
          <span>Self-hosted n8n + Gemini 3.6 Flash + Notion</span>
          <span className="hidden text-[#797d86] sm:inline">·</span>
          <span className="hidden text-[#afb1b6] sm:inline">Read the 5-minute setup guide</span>
          <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#00e599]" />
        </Link>
      </div>

      {/* B. Sticky Pure-Black Header (zero backdrop-blur for smooth scrolling) */}
      <header className="sticky top-0 z-50 h-16 border-b border-[#303236] bg-[#000000]">
        <div className="mx-auto flex h-full max-w-[1600px] items-center justify-between px-5 md:px-8">
          <div className="flex items-center gap-10 lg:gap-16">
            <Link href="/" className="t-press flex items-center gap-2.5">
              <img
                src="/logo.svg"
                alt="DentalFlow"
                width={28}
                height={28}
                className="h-7 w-7 rounded-md"
              />
              <span className="text-[15px] font-semibold tracking-tight text-white">
                DentalFlow
              </span>
            </Link>

            <nav className="hidden items-center gap-7 text-[15px] tracking-[-0.01em] text-[#afb1b6] md:flex">
              <a href="#triage" className="transition-colors hover:text-white">
                Triage
              </a>
              <a href="#architecture" className="transition-colors hover:text-white">
                Architecture
              </a>
              <a href="#guardrails" className="transition-colors hover:text-white">
                Guardrails
              </a>
              <a href="#connect" className="transition-colors hover:text-white">
                Connect API
              </a>
              <Link href="/reports" className="transition-colors hover:text-white">
                Reports
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href="https://github.com/DepresseDeeZ/dentalflow"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-9 items-center gap-1.5 rounded-full px-3 text-sm text-[#afb1b6] transition-colors hover:text-white sm:inline-flex"
            >
              <Github className="h-4 w-4" />
              <span className="hidden lg:inline">GitHub</span>
            </a>
            <Link
              href="/setup"
              className="t-press hidden h-9 items-center rounded-full border border-[#494b50] bg-white/[0.02] px-[18px] text-sm font-medium text-white hover:border-white/50 sm:inline-flex"
            >
              Setup guide
            </Link>
            <Link
              href="/dashboard"
              className="t-press inline-flex h-9 items-center gap-1.5 rounded-full bg-white px-[18px] text-sm font-medium text-black hover:bg-[#c9cbcf]"
            >
              Open console
            </Link>
          </div>
        </div>
      </header>

      {/* C. Hero & 5-Column Staggered Pillars */}
      <section className="border-b border-[#242628] bg-[#000000]">
        <div className="mx-auto max-w-[1600px] px-5 pb-14 pt-16 md:px-8 md:pt-24">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#94979e]">
            Business automation system · 100% synthetic data
          </p>

          <h1 className="mt-5 max-w-4xl text-balance text-[40px] font-medium leading-[1.1] tracking-[-0.04em] text-white sm:text-[52px] lg:text-[64px]">
            Automate practice intake with{" "}
            <a
              href="#architecture"
              className="underline decoration-[#39a57d] decoration-dashed decoration-2 underline-offset-8 transition-colors hover:text-[#cae6dc]"
            >
              verified guardrails
            </a>
            .
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#94979e] sm:text-lg">
            Connect any contact form to self-hosted n8n, Gemini 3.6 Flash, and Notion. Classify
            customer requests, job applications, and spam, draft German replies, and hold every
            uncertain output for human approval.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/dashboard"
              className="t-press inline-flex h-11 items-center gap-2 rounded-full bg-white px-7 text-sm font-medium text-black hover:bg-[#c9cbcf]"
            >
              Open dashboard
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/setup"
              className="t-press inline-flex h-11 items-center rounded-full border border-[#494b50] bg-white/[0.02] px-7 text-sm font-medium text-white hover:border-white/60"
            >
              Setup &amp; connect guide
            </Link>
          </div>

          <HeroPillars />
        </div>

        {/* Monochrome Tech Stack Marquee */}
        <div className="df-marquee-wrap overflow-hidden border-t border-[#18191b] py-6">
          <div className="df-marquee-track items-center gap-14 whitespace-nowrap font-mono text-xs uppercase tracking-[0.14em] text-[#797d86]">
            {[...STACK_LOGOS, ...STACK_LOGOS].map((label, idx) => (
              <span key={`${label}-${idx}`} className="inline-flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-[#303236]" />
                {label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* D. Section 01 — Interactive Triage Flow */}
      <section id="triage" className="scroll-mt-16 bg-[#000000] py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8">
          <div className="flex items-center justify-between border-b border-[#242628] pb-4">
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-white">
              <span className="inline-block h-2 w-2 bg-[#00e599]" />
              Automate with guardrails
            </span>
            <span className="font-mono text-xs text-[#61646b]">01</span>
          </div>

          <h2 className="mt-8 max-w-5xl text-[32px] font-medium leading-[1.12] tracking-[-0.04em] sm:text-[44px] lg:text-[52px] md:indent-24">
            <span className="text-white">Built for real operations.</span>{" "}
            <span className="text-[#797d86]">
              Inspect how every incoming German message flows through validation, Gemini triage,
              QC checks, and human review.
            </span>
          </h2>

          <InteractiveTriageFlow />
        </div>
      </section>

      {/* E. Editorial Light-Mint Break 1 — Architecture Packet Diagram */}
      <section id="architecture" className="scroll-mt-16 bg-[#E4F1EB] py-20 text-black md:py-28">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#0d221a]">
            Architecture
          </p>

          <h2 className="mt-5 max-w-5xl text-[32px] font-medium leading-[1.12] tracking-[-0.04em] text-black sm:text-[44px] lg:text-[56px] md:indent-24">
            <mark className="bg-[#39a57d]/45 px-1.5 text-black">Decoupled intake</mark>,
            deterministic gates, and{" "}
            <mark className="bg-[#39a57d]/45 px-1.5 text-black">server-only Notion storage</mark>.
          </h2>

          <div className="my-10 h-px w-full bg-[#797d86]/45" />

          <div className="grid gap-6 md:grid-cols-12 md:items-end">
            <p className="text-base leading-relaxed text-[#18191b] md:col-span-5">
              Every secret stays inside encrypted n8n credentials or server environment variables.
              Public forms hit a validated API route, automated runs pass dual AI gates, and the
              dashboard serves cached snapshots in ~110 kB of initial JS.
            </p>
            <div className="flex md:col-span-7 md:justify-end">
              <Link
                href="/automations"
                className="t-press inline-flex h-11 items-center gap-2 rounded-full bg-black px-7 text-sm font-medium text-white hover:bg-[#1a1a1a]"
              >
                Inspect 6 workflows
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Sharp Architectural Flow Diagram */}
          <div className="mt-12 overflow-x-auto border border-[#797d86]/50 bg-[#0d221a] p-6">
            <svg
              viewBox="0 0 1120 220"
              className="min-w-[820px] w-full"
              role="img"
              aria-label="DentalFlow end-to-end architecture diagram"
            >
              {/* Connection rails */}
              <line x1="180" y1="110" x2="250" y2="110" stroke="#34d59a" strokeWidth="2" className="df-flow-line" />
              <line x1="430" y1="110" x2="500" y2="110" stroke="#34d59a" strokeWidth="2" className="df-flow-line" />
              <line x1="690" y1="110" x2="760" y2="110" stroke="#34d59a" strokeWidth="2" className="df-flow-line" />
              <line x1="920" y1="110" x2="965" y2="110" stroke="#00e599" strokeWidth="2" className="df-flow-line" />

              {/* Node 1: External Forms */}
              <rect x="20" y="64" width="160" height="92" fill="#000000" stroke="#39a57d" strokeWidth="1.25" />
              <text x="100" y="96" textAnchor="middle" fill="#00e599" fontSize="10" fontFamily="monospace">
                INPUT LAYER
              </text>
              <text x="100" y="118" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="600">
                Any Web Form
              </text>
              <text x="100" y="138" textAnchor="middle" fill="#94979e" fontSize="10" fontFamily="monospace">
                OnePage · Webflow · n8n
              </text>

              {/* Node 2: Security Gate */}
              <rect x="250" y="64" width="180" height="92" fill="#000000" stroke="#39a57d" strokeWidth="1.25" />
              <text x="340" y="96" textAnchor="middle" fill="#00e599" fontSize="10" fontFamily="monospace">
                SECURITY GATE
              </text>
              <text x="340" y="118" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="600">
                Validate &amp; SSRF
              </text>
              <text x="340" y="138" textAnchor="middle" fill="#94979e" fontSize="10" fontFamily="monospace">
                429 · 32 KB · FNV-1a
              </text>

              {/* Node 3: n8n + Gemini */}
              <rect x="500" y="54" width="190" height="112" fill="#000000" stroke="#00e599" strokeWidth="1.5" />
              <text x="595" y="88" textAnchor="middle" fill="#00e599" fontSize="10" fontFamily="monospace">
                AUTOMATION ENGINE
              </text>
              <text x="595" y="112" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="600">
                n8n + Gemini 3.6 Flash
              </text>
              <text x="595" y="134" textAnchor="middle" fill="#cae6dc" fontSize="10" fontFamily="monospace">
                Classify → QC → Draft → Safety
              </text>
              <text x="595" y="150" textAnchor="middle" fill="#797d86" fontSize="9" fontFamily="monospace">
                Retries 3× · Error Handler
              </text>

              {/* Node 4: Notion 4-DB Store */}
              <rect x="760" y="64" width="160" height="92" fill="#000000" stroke="#39a57d" strokeWidth="1.25" />
              <text x="840" y="96" textAnchor="middle" fill="#00e599" fontSize="10" fontFamily="monospace">
                DATA STORE
              </text>
              <text x="840" y="118" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="600">
                Notion (4 DBs)
              </text>
              <text x="840" y="138" textAnchor="middle" fill="#94979e" fontSize="10" fontFamily="monospace">
                Inq · Err · Rep · Res
              </text>

              {/* Node 5: Next.js Console */}
              <rect x="965" y="64" width="135" height="92" fill="#00e599" stroke="#00e599" strokeWidth="1.25" />
              <text x="1032" y="96" textAnchor="middle" fill="#0d221a" fontSize="10" fontFamily="monospace" fontWeight="700">
                OPS CONSOLE
              </text>
              <text x="1032" y="118" textAnchor="middle" fill="#000000" fontSize="13" fontWeight="700">
                Next.js 15
              </text>
              <text x="1032" y="138" textAnchor="middle" fill="#0d221a" fontSize="10" fontFamily="monospace">
                ISR 15s · Cache
              </text>
            </svg>
          </div>
        </div>
      </section>

      {/* F. Charcoal Technical Deep-Dive — Guardrails Compare + 3-Col Metrics */}
      <section id="guardrails" className="scroll-mt-16 bg-[#18191b] py-20 text-white md:py-28">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8">
          <div className="flex items-center justify-between border-b border-[#303236] pb-4">
            <span className="font-mono text-xs uppercase tracking-[0.12em] text-white">
              Reliability &amp; Evaluation
            </span>
            <span className="font-mono text-xs text-[#61646b]">02</span>
          </div>

          <h2 className="mt-8 mb-10 max-w-4xl text-[32px] font-medium leading-[1.12] tracking-[-0.04em] sm:text-[44px] lg:text-[52px]">
            <span className="text-white">Measured safety gates.</span>{" "}
            <span className="text-[#797d86]">
              Compare raw LLM behavior against DentalFlow&apos;s deterministic pipeline and 20-message evaluation suite.
            </span>
          </h2>

          <GuardrailsCompare />

          {/* 3-Column Full-Height Hairline Metrics Strip */}
          <div className="mt-16 grid border-y border-[#303236] md:grid-cols-3">
            {[
              {
                num: "5",
                label: "Tested Levels",
                desc: "Router, Trust & QC, Action & Reporting, SSRF Research, and Next.js 15 Ops Console.",
              },
              {
                num: "20",
                label: "Synthetic Cases",
                desc: "German evaluation dataset covering acute pain, applicants, spam, mixed intent, and prompt injection.",
              },
              {
                num: "0",
                label: "Auto-Sent Replies",
                desc: "Every German reply draft is checked for invented prices or medical advice and awaits human approval.",
              },
            ].map((stat, idx) => (
              <div
                key={stat.label}
                className={`flex flex-col justify-between py-10 md:px-8 ${
                  idx === 0 ? "md:pl-0" : "border-t border-[#303236] md:border-l md:border-t-0 md:border-[#494b50]"
                }`}
              >
                <p className="font-mono text-6xl font-medium tracking-[-0.04em] text-white tabular-nums lg:text-[80px]">
                  {stat.num}
                </p>
                <div className="mt-8 space-y-1.5">
                  <p className="text-base font-medium text-white">{stat.label}</p>
                  <p className="text-sm leading-relaxed text-[#94979e]">{stat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* G. Editorial Light-Mint Break 2 — 4-Column #CDDFD7 Bento Grid + API Snippet */}
      <section id="connect" className="scroll-mt-16 bg-[#E4F1EB] py-20 text-black md:py-28">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#0d221a]">
                Universal intake &amp; performance
              </p>
              <h2 className="mt-3 text-[34px] font-medium leading-[1.1] tracking-[-0.04em] text-black sm:text-[48px]">
                Connect any web form in one POST.
              </h2>
            </div>
            <Link
              href="/setup"
              className="t-press inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-black px-7 text-sm font-medium text-white hover:bg-[#1a1a1a]"
            >
              Read setup guide
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BENTO_FEATURES.map((f) => (
              <div
                key={f.title}
                className="flex min-h-[248px] flex-col justify-between bg-[#CDDFD7] p-6"
              >
                <div>{f.icon}</div>
                <div className="mt-10 space-y-2">
                  <h3 className="text-xl font-medium tracking-tight text-black">{f.title}</h3>
                  <p className="text-[14px] leading-relaxed text-[#2b3b34]">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <CopyCodeBlock title="POST /api/intake" code={CURL_SNIPPET} />
          </div>
        </div>
      </section>

      {/* H. Bottom Monolith CTA */}
      <section className="border-t border-[#303236] bg-[#151617] py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8">
          <h2 className="max-w-4xl text-[40px] font-medium leading-[1.02] tracking-[-0.04em] text-white sm:text-[56px] lg:text-[72px]">
            Inspect the live console or clone the full stack.
          </h2>

          <div className="mt-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <p className="max-w-xl text-xl leading-snug tracking-[-0.02em] text-[#94979e] sm:text-2xl">
              Self-host n8n in Docker, bootstrap all four Notion databases in one command, and
              launch on Netlify or locally.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/dashboard"
                className="t-press inline-flex h-11 items-center gap-2 rounded-full bg-white px-7 text-sm font-medium text-black hover:bg-[#c9cbcf]"
              >
                Open console
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/setup"
                className="t-press inline-flex h-11 items-center rounded-full border border-[#494b50] bg-white/[0.02] px-7 text-sm font-medium text-white hover:border-white/60"
              >
                Setup guide
              </Link>
              <CtaCopyPill />
            </div>
          </div>
        </div>
      </section>

      {/* I. Pure-Black Footer */}
      <footer className="border-t border-[#303236] bg-[#000000]">
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="space-y-3 md:col-span-5">
              <div className="flex items-center gap-2.5">
                <img
                  src="/logo.svg"
                  alt="DentalFlow"
                  width={28}
                  height={28}
                  className="h-7 w-7 rounded-md"
                />
                <span className="text-sm font-semibold tracking-tight text-white">DentalFlow</span>
              </div>
              <p className="max-w-sm text-[13px] leading-relaxed text-[#61646b]">
                AI-powered business operations automation built for portfolio demonstration. Uses
                100% synthetic data; replies are never auto-sent and applicants are never
                auto-ranked.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 text-[14px] md:col-span-7">
              <div className="space-y-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#797d86]">
                  Console
                </p>
                <ul className="space-y-2 text-[#afb1b6]">
                  <li><Link href="/dashboard" className="hover:text-white">Overview</Link></li>
                  <li><Link href="/inbox" className="hover:text-white">Inbox</Link></li>
                  <li><Link href="/review" className="hover:text-white">Review Centre</Link></li>
                  <li><Link href="/reports" className="hover:text-white">Reports</Link></li>
                </ul>
              </div>

              <div className="space-y-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#797d86]">
                  System
                </p>
                <ul className="space-y-2 text-[#afb1b6]">
                  <li><Link href="/automations" className="hover:text-white">Automations</Link></li>
                  <li><Link href="/research" className="hover:text-white">Research</Link></li>
                  <li><Link href="/setup" className="hover:text-white">Setup Guide</Link></li>
                </ul>
              </div>

              <div className="space-y-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#797d86]">
                  Repository
                </p>
                <ul className="space-y-2 text-[#afb1b6]">
                  <li>
                    <a
                      href="https://github.com/DepresseDeeZ/dentalflow"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white"
                    >
                      GitHub
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://github.com/DepresseDeeZ/dentalflow/blob/main/docs/setup.md"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white"
                    >
                      docs/setup.md
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://github.com/DepresseDeeZ/dentalflow/blob/main/docs/security-review.md"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white"
                    >
                      Security Review
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[#18191b] pt-8 text-xs text-[#61646b]">
            <div className="inline-flex items-center gap-2 text-[#afb1b6]">
              <span className="h-2 w-2 rounded-full bg-[#00e599] df-pulse-dot" />
              <span>All workflows documented · Demo fixtures active on public web</span>
            </div>
            <span>DentalFlow · Open portfolio project</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

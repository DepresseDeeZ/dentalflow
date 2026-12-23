import Link from "next/link";
import { ArrowRight, ChevronRight, Github } from "lucide-react";
import { CopyCodeBlock } from "@/components/CopyCodeBlock";
import { CtaCopyPill } from "@/components/landing/CtaCopyPill";
import { HeroPillars } from "@/components/landing/HeroPillars";
import { ScrollLightningShowcase } from "@/components/landing/ScrollLightningShowcase";
import { SmoothScrollChoreographer } from "@/components/landing/SmoothScrollChoreographer";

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
      <SmoothScrollChoreographer />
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

      {/* B. Sticky Pure-Black Header (no backdrop-blur for smooth scrolling) */}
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
              <a href="#level-01" className="transition-colors hover:text-white">
                Workflows
              </a>
              <a href="#level-02" className="transition-colors hover:text-white">
                Error Log
              </a>
              <a href="#level-04" className="transition-colors hover:text-white">
                SSRF Research
              </a>
              <a href="#connect" className="transition-colors hover:text-white">
                Intake API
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

      {/* C. Hero with Nano Banana Prism Backdrop & 5-Column Staggered Pillars */}
      <section className="relative overflow-hidden border-b border-[#242628] bg-[#000000]">
        <img
          src="/images/hero-backdrop.jpg"
          alt=""
          aria-hidden="true"
          data-gsap-parallax
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right-bottom opacity-85"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#000000] via-[#000000]/75 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#000000] to-transparent"
        />

        <div className="relative z-10 mx-auto max-w-[1600px] px-5 pb-14 pt-16 md:px-8 md:pt-24">
          <p className="gsap-hero font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#94979e]">
            Business automation system · 100% synthetic data
          </p>

          <h1 className="gsap-hero mt-5 max-w-4xl font-title text-balance text-[40px] font-medium leading-[1.1] tracking-[-0.04em] text-white sm:text-[52px] lg:text-[64px]">
            Automate practice intake with{" "}
            <a
              href="#level-01"
              className="underline decoration-[#39a57d] decoration-dashed decoration-2 underline-offset-8 transition-colors hover:text-[#cae6dc]"
            >
              live n8n guardrails
            </a>
            .
          </h1>

          <p className="gsap-hero mt-6 max-w-2xl text-base leading-relaxed text-[#94979e] sm:text-lg">
            Connect any contact form to self-hosted n8n, Gemini 3.6 Flash, and Notion. Inspect
            every real workflow graph below, from input validation and FNV-1a deduplication to
            centralized Error Log handling and SSRF-safe website research.
          </p>

          <div className="gsap-hero mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/dashboard"
              className="t-press inline-flex h-11 items-center gap-2 rounded-full bg-white px-7 text-sm font-medium text-black hover:bg-[#c9cbcf]"
            >
              Open dashboard
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="#level-01"
              className="t-press inline-flex h-11 items-center rounded-full border border-[#494b50] bg-black/50 px-7 text-sm font-medium text-white hover:border-white/60"
            >
              Explore 01–05 graphs
            </a>
          </div>

          <HeroPillars />
        </div>

        {/* Monochrome Tech Stack Marquee */}
        <div className="df-marquee-wrap relative z-10 overflow-hidden border-t border-[#18191b] bg-[#000000]/80 py-6">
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

      {/* D. Scroll-Linked Lightning Rail + Full Live Interactive 01–05 n8n Graphs */}
      <ScrollLightningShowcase />

      {/* E. Editorial Light-Mint Break: 4-Column #CDDFD7 Bento Grid + API Snippet */}
      <section id="connect" data-gsap-reveal className="scroll-mt-16 bg-[#E4F1EB] py-20 text-black md:py-28">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#0d221a]">
                Universal intake &amp; performance
              </p>
              <h2 className="mt-3 font-title text-[34px] font-medium leading-[1.1] tracking-[-0.04em] text-black sm:text-[48px]">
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

      {/* F. Bottom Monolith CTA with Nano Banana Isometric Backdrop */}
      <section data-gsap-reveal className="relative overflow-hidden border-t border-[#303236] bg-[#151617] py-24 md:py-32">
        <img
          src="/images/cta-backdrop.jpg"
          alt=""
          aria-hidden="true"
          data-gsap-parallax
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right-bottom opacity-85"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#151617] via-[#151617]/70 to-transparent"
        />

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 md:px-8">
          <h2 className="max-w-4xl font-title text-[40px] font-medium leading-[1.02] tracking-[-0.04em] text-white sm:text-[56px] lg:text-[72px]">
            Inspect the live console or clone the full stack.
          </h2>

          <div className="mt-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <p className="max-w-xl text-xl leading-snug tracking-[-0.02em] text-[#afb1b6] sm:text-2xl">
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
                className="t-press inline-flex h-11 items-center rounded-full border border-[#494b50] bg-black/40 px-7 text-sm font-medium text-white hover:border-white/60"
              >
                Setup guide
              </Link>
              <CtaCopyPill />
            </div>
          </div>
        </div>
      </section>

      {/* G. Pure-Black Footer */}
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

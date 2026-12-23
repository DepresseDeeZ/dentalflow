"use client";

import { useEffect, useRef, useState } from "react";
import { GuardrailsCompare } from "./GuardrailsCompare";
import { N8nInteractiveCanvas } from "./N8nInteractiveCanvas";
import {
  LEVEL_1_SPEC,
  LEVEL_2_SPEC,
  LEVEL_3_SPEC,
  LEVEL_4_SPEC,
  LEVEL_5_SPEC,
} from "./workflow-graphs";

const RAIL_ITEMS = [
  { id: "level-01", num: "01", label: "Router" },
  { id: "level-02", num: "02", label: "Trust & Error Log" },
  { id: "level-03", num: "03", label: "Action & Reports" },
  { id: "level-04", num: "04", label: "SSRF Research" },
  { id: "level-05", num: "05", label: "Ops Console" },
];

export function ScrollLightningShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("level-01");

  useEffect(() => {
    let raf = 0;

    const update = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, el.offsetHeight - window.innerHeight * 0.5);
      const passed = window.innerHeight * 0.35 - rect.top;
      const pct = Math.max(0, Math.min(100, (passed / total) * 100));
      setProgress(pct);

      let current = RAIL_ITEMS[0].id;
      for (const item of RAIL_ITEMS) {
        const node = document.getElementById(item.id);
        if (node && node.getBoundingClientRect().top <= window.innerHeight * 0.45) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative bg-[#000000]">
      <div className="mx-auto grid max-w-[1440px] xl:grid-cols-[220px_minmax(0,1fr)]">
        {/* Sticky Left Scroll-Linked Lightning Rail (desktop) */}
        <aside className="hidden xl:block">
          <div className="sticky top-24 px-8 py-12">
            <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.14em] text-[#61646b]">
              Workflow Pipeline
            </p>
            <div className="relative pl-6">
              {/* Base track */}
              <div className="absolute bottom-0 left-[5px] top-0 w-[2px] bg-[#242628]" />
              {/* Scroll-linked glowing electric lightning beam */}
              <div
                aria-hidden="true"
                className="absolute left-[5px] top-0 w-[2px] bg-[#00e599]"
                style={{
                  height: `${progress}%`,
                  boxShadow: "0 0 12px rgba(0, 229, 153, 0.85)",
                }}
              >
                <span className="absolute -bottom-1 -left-[3px] h-2 w-2 rounded-full bg-[#cae6dc] shadow-[0_0_14px_#00e599]" />
              </div>

              <nav className="space-y-6">
                {RAIL_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className="group flex items-center gap-3 text-xs transition-colors"
                    >
                      <span
                        className={`font-mono ${
                          isActive ? "text-[#00e599]" : "text-[#61646b] group-hover:text-white"
                        }`}
                      >
                        {item.num}
                      </span>
                      <span
                        className={
                          isActive ? "font-medium text-white" : "text-[#797d86] group-hover:text-white"
                        }
                      >
                        {item.label}
                      </span>
                    </a>
                  );
                })}
              </nav>
            </div>
          </div>
        </aside>

        {/* Right Full 01–05 Interactive Sections */}
        <div className="min-w-0">
          {/* LEVEL 01 — Router (#000000) */}
          <section
            id="level-01"
            className="scroll-mt-16 border-b border-[#242628] bg-[#000000] px-5 py-20 md:px-10"
          >
            <div className="flex items-center justify-between border-b border-[#242628] pb-4">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-white">
                <span className="inline-block h-2 w-2 bg-[#00e599]" />
                Input Validation &amp; Routing
              </span>
              <span className="font-mono text-xs text-[#61646b]">01</span>
            </div>
            <h2 className="mt-8 font-title text-[30px] font-medium leading-[1.12] tracking-[-0.04em] sm:text-[42px] lg:text-[48px] md:indent-20">
              <span className="text-white">Start with strict JSON triage.</span>{" "}
              <span className="text-[#797d86]">
                Every form submission is validated before Gemini 3.6 Flash classifies it and gated
                at confidence ≥ 0.70 before touching Notion.
              </span>
            </h2>
            <N8nInteractiveCanvas spec={LEVEL_1_SPEC} theme="dark" />
          </section>

          {/* LEVEL 02 — Trust, QC & Error Log (#000000) */}
          <section
            id="level-02"
            className="scroll-mt-16 border-b border-[#242628] bg-[#000000] px-5 py-20 md:px-10"
          >
            <div className="flex items-center justify-between border-b border-[#242628] pb-4">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-white">
                <span className="inline-block h-2 w-2 bg-[#f59e0b]" />
                Idempotency, Safety &amp; Error Log
              </span>
              <span className="font-mono text-xs text-[#61646b]">02</span>
            </div>
            <h2 className="mt-8 font-title text-[30px] font-medium leading-[1.12] tracking-[-0.04em] sm:text-[42px] lg:text-[48px] md:indent-20">
              <span className="text-white">Dual-gate AI with centralized errors.</span>{" "}
              <span className="text-[#797d86]">
                Duplicates stop via FNV-1a before Gemini runs, German drafts pass a second safety
                check, and runtime failures land in Notion Error Log.
              </span>
            </h2>
            <N8nInteractiveCanvas spec={LEVEL_2_SPEC} theme="dark" />
          </section>

          {/* LEVEL 03 — Action, Weekly Report & Eval (#18191b) */}
          <section
            id="level-03"
            className="scroll-mt-16 border-b border-[#303236] bg-[#18191b] px-5 py-20 md:px-10"
          >
            <div className="flex items-center justify-between border-b border-[#303236] pb-4">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-white">
                <span className="inline-block h-2 w-2 bg-[#648dff]" />
                Action, Reporting &amp; 20-Case Eval
              </span>
              <span className="font-mono text-xs text-[#61646b]">03</span>
            </div>
            <h2 className="mt-8 font-title text-[30px] font-medium leading-[1.12] tracking-[-0.04em] sm:text-[42px] lg:text-[48px] md:indent-20">
              <span className="text-white">Real counts every Monday at 08:00.</span>{" "}
              <span className="text-[#797d86]">
                Sequential Notion reads compute exact totals and EN/DE commentary, while ClickUp
                escalations ignore job applicants.
              </span>
            </h2>
            <N8nInteractiveCanvas spec={LEVEL_3_SPEC} theme="dark" />
            <div className="mt-10">
              <GuardrailsCompare />
            </div>
          </section>

          {/* LEVEL 04 — SSRF Research (#E4F1EB Mint Editorial Break) */}
          <section
            id="level-04"
            className="scroll-mt-16 bg-[#E4F1EB] px-5 py-20 text-black md:px-10"
          >
            <div className="flex items-center justify-between border-b border-[#797d86]/50 pb-4">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#0d221a]">
                <span className="inline-block h-2 w-2 bg-[#0d221a]" />
                SSRF-Safe Website Research
              </span>
              <span className="font-mono text-xs text-[#61646b]">04</span>
            </div>
            <h2 className="mt-8 font-title text-[30px] font-medium leading-[1.12] tracking-[-0.04em] text-black sm:text-[42px] lg:text-[48px] md:indent-20">
              <mark className="bg-[#39a57d]/45 px-1.5 text-black">Block private IPs</mark> before
              any fetch, then store{" "}
              <mark className="bg-[#39a57d]/45 px-1.5 text-black">quote-backed findings</mark>.
            </h2>
            <N8nInteractiveCanvas spec={LEVEL_4_SPEC} theme="mint" />
          </section>

          {/* LEVEL 05 — Ops Console & Universal /api/intake (#18191b) */}
          <section
            id="level-05"
            className="scroll-mt-16 bg-[#18191b] px-5 py-20 md:px-10"
          >
            <div className="flex items-center justify-between border-b border-[#303236] pb-4">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-white">
                <span className="inline-block h-2 w-2 bg-[#ade0eb]" />
                Next.js 15 Console &amp; /api/intake
              </span>
              <span className="font-mono text-xs text-[#61646b]">05</span>
            </div>
            <h2 className="mt-8 font-title text-[30px] font-medium leading-[1.12] tracking-[-0.04em] sm:text-[42px] lg:text-[48px] md:indent-20">
              <span className="text-white">Fast, cached, and server-only.</span>{" "}
              <span className="text-[#797d86]">
                Rate-limited intake feeds Notion while O(1) indexes, 15s TTL caching, ISR routes,
                and optimistic approvals keep the UI snappy.
              </span>
            </h2>
            <N8nInteractiveCanvas spec={LEVEL_5_SPEC} theme="dark" />

            {/* 3-Column Full-Height Hairline Metrics Strip */}
            <div className="mt-14 grid border-y border-[#303236] md:grid-cols-3">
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
                    idx === 0
                      ? "md:pl-0"
                      : "border-t border-[#303236] md:border-l md:border-t-0 md:border-[#494b50]"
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
          </section>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";

export function GuardrailsCompare() {
  const [tab, setTab] = useState<"safety" | "filters">("safety");

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex border border-[#494b50]">
          <button
            type="button"
            onClick={() => setTab("safety")}
            aria-pressed={tab === "safety"}
            className={`h-11 px-5 font-mono text-xs transition-colors ${
              tab === "safety"
                ? "bg-[#303236] text-white"
                : "bg-transparent text-[#94979e] hover:text-white"
            }`}
          >
            Stop unsafe replies
          </button>
          <button
            type="button"
            onClick={() => setTab("filters")}
            aria-pressed={tab === "filters"}
            className={`h-11 border-l border-[#494b50] px-5 font-mono text-xs transition-colors ${
              tab === "filters"
                ? "bg-[#303236] text-white"
                : "bg-transparent text-[#94979e] hover:text-white"
            }`}
          >
            Block duplicates &amp; SSRF
          </button>
        </div>

        <span className="font-mono text-xs uppercase tracking-wider text-[#00e599]">
          {tab === "safety"
            ? "0 auto-sent replies · dual AI check"
            : "20-message synthetic German eval suite"}
        </span>
      </div>

      {tab === "safety" ? (
        <div className="grid gap-4 md:grid-cols-2">
          {/* Unchecked LLM output */}
          <div className="border border-[#242628] bg-[#000000] p-5">
            <div className="flex items-center justify-between border-b border-[#18191b] pb-3">
              <span className="font-mono text-xs text-white">Without guardrails</span>
              <span className="font-mono text-[10px] text-rose-400">RISK: UNCHECKED OUTPUT</span>
            </div>
            <svg viewBox="0 0 360 160" className="mt-4 h-40 w-full" aria-hidden="true">
              <line x1="16" y1="138" x2="344" y2="138" stroke="#242628" strokeWidth="1" />
              <line x1="16" y1="48" x2="344" y2="48" stroke="#7f1d1d" strokeWidth="1" strokeDasharray="4 4" />
              <text x="20" y="42" fill="#f87171" fontSize="9" fontFamily="monospace">
                Risk threshold (prices / medical advice / auto-send)
              </text>
              <polyline
                points="16,120 68,108 118,96 154,24 192,110 232,18 274,102 318,30 344,72"
                fill="none"
                stroke="#f43f5e"
                strokeWidth="2"
              />
              <circle cx="154" cy="24" r="4" fill="#f43f5e" />
              <circle cx="232" cy="18" r="4" fill="#f43f5e" />
            </svg>
            <p className="mt-2 text-xs text-[#94979e]">
              Single-pass prompts can invent treatment prices, promise appointment slots, or follow prompt injections unchecked.
            </p>
          </div>

          {/* With DentalFlow */}
          <div className="border border-[#242628] bg-[#000000] p-5">
            <div className="flex items-center justify-between border-b border-[#18191b] pb-3">
              <span className="font-mono text-xs text-white">With DentalFlow</span>
              <span className="font-mono text-[10px] text-[#00e599]">CONTAINED &amp; REVIEWED</span>
            </div>
            <svg viewBox="0 0 360 160" className="mt-4 h-40 w-full" aria-hidden="true">
              <line x1="16" y1="138" x2="344" y2="138" stroke="#242628" strokeWidth="1" />
              <line x1="16" y1="48" x2="344" y2="48" stroke="#0d221a" strokeWidth="1" strokeDasharray="4 4" />
              <polyline
                points="16,126 84,126 84,106 152,106 152,86 220,86 220,66 288,66 288,66 344,66"
                fill="none"
                stroke="#00e599"
                strokeWidth="2"
              />
              <text x="50" y="120" textAnchor="middle" fill="#94979e" fontSize="8" fontFamily="monospace">Validate</text>
              <text x="118" y="100" textAnchor="middle" fill="#94979e" fontSize="8" fontFamily="monospace">Classify</text>
              <text x="186" y="80" textAnchor="middle" fill="#94979e" fontSize="8" fontFamily="monospace">QC Pass</text>
              <text x="254" y="60" textAnchor="middle" fill="#cae6dc" fontSize="8" fontFamily="monospace">Safety</text>
              <text x="316" y="56" textAnchor="middle" fill="#00e599" fontSize="8" fontFamily="monospace">Human OK</text>
            </svg>
            <p className="mt-2 text-xs text-[#94979e]">
              Every draft passes schema validation, a confidence gate (≥ 0.70), a 2nd AI QC check, and a safety checker before human approval.
            </p>
          </div>
        </div>
      ) : (
        <div className="border border-[#242628] bg-[#000000] p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#18191b] pb-3">
            <span className="font-mono text-xs text-white">
              test-data/inquiries.json | Pre-LLM &amp; Post-LLM Gate Breakdown
            </span>
            <span className="font-mono text-[10px] text-[#34d59a]">
              Verified with scripts/evaluate-results.py
            </span>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Total synthetic cases", val: "20", bar: "100%", color: "#ffffff" },
              { label: "Classifiable messages", val: "17", bar: "85%", color: "#00e599" },
              { label: "Flagged for manual review", val: "3", bar: "15%", color: "#f59e0b" },
              { label: "Pre-LLM invalid + duplicate", val: "3", bar: "15%", color: "#648dff" },
            ].map((item) => (
              <div key={item.label} className="space-y-2 border border-[#242628] bg-[#0c0d0d] p-4">
                <p className="font-mono text-3xl font-medium tabular-nums" style={{ color: item.color }}>
                  {item.val}
                </p>
                <div className="h-1.5 w-full bg-[#18191b]">
                  <div className="h-full" style={{ width: item.bar, backgroundColor: item.color }} />
                </div>
                <p className="text-xs text-[#94979e]">{item.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap gap-6 border-t border-[#18191b] pt-4 font-mono text-[11px] text-[#797d86]">
            <span><strong className="text-white">2</strong> invalid inputs blocked pre-LLM (DF-17, DF-18)</span>
            <span><strong className="text-white">1</strong> exact duplicate blocked via FNV-1a (DF-20)</span>
            <span><strong className="text-white">100%</strong> private IPv4/IPv6 SSRF targets blocked</span>
          </div>
        </div>
      )}
    </div>
  );
}

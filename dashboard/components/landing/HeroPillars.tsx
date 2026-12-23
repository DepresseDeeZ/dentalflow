import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ServiceIcon, type ServiceBrand } from "../BrandIcons";

const PILLARS: Array<{
  level: string;
  title: string;
  desc: string;
  href: string;
  brand: ServiceBrand;
  heightClass: string;
  defaultFull: boolean;
  visual: React.ReactNode;
}> = [
  {
    level: "L01",
    title: "Router",
    desc: "Validates form input and classifies inquiries into strict JSON with confidence gating.",
    href: "/dashboard",
    brand: "n8n",
    heightClass: "md:min-h-[340px]",
    defaultFull: false,
    visual: (
      <svg viewBox="0 0 180 110" className="h-28 w-full" aria-hidden="true">
        <line x1="16" y1="55" x2="72" y2="55" stroke="#303236" strokeWidth="1.5" />
        <line x1="72" y1="55" x2="128" y2="24" stroke="#00e599" strokeWidth="1.5" className="df-flow-line" />
        <line x1="72" y1="55" x2="128" y2="55" stroke="#494b50" strokeWidth="1.5" />
        <line x1="72" y1="55" x2="128" y2="86" stroke="#494b50" strokeWidth="1.5" />
        <rect x="8" y="45" width="22" height="20" fill="#0d221a" stroke="#00e599" strokeWidth="1" />
        <circle cx="72" cy="55" r="5" fill="#00e599" />
        <rect x="128" y="16" width="44" height="16" fill="#0d221a" stroke="#00e599" strokeWidth="1" />
        <rect x="128" y="47" width="44" height="16" fill="#131415" stroke="#303236" strokeWidth="1" />
        <rect x="128" y="78" width="44" height="16" fill="#131415" stroke="#303236" strokeWidth="1" />
      </svg>
    ),
  },
  {
    level: "L02",
    title: "Trust & QC",
    desc: "FNV-1a deduplication, 2nd AI QC check, German reply drafts, and safety filtering.",
    href: "/review",
    brand: "gemini",
    heightClass: "md:min-h-[290px]",
    defaultFull: false,
    visual: (
      <svg viewBox="0 0 180 96" className="h-24 w-full" aria-hidden="true">
        <rect x="20" y="18" width="54" height="60" fill="#0d221a" stroke="#39a57d" strokeWidth="1" />
        <rect x="106" y="18" width="54" height="60" fill="#131415" stroke="#303236" strokeWidth="1" />
        <path d="M74 48 H106" stroke="#00e599" strokeWidth="1.5" className="df-flow-line" />
        <path d="M36 48 L44 56 L58 38" fill="none" stroke="#00e599" strokeWidth="2" />
        <line x1="120" y1="38" x2="146" y2="38" stroke="#494b50" strokeWidth="2" />
        <line x1="120" y1="50" x2="140" y2="50" stroke="#494b50" strokeWidth="2" />
        <line x1="120" y1="62" x2="134" y2="62" stroke="#34d59a" strokeWidth="2" />
      </svg>
    ),
  },
  {
    level: "L03",
    title: "Reporting",
    desc: "Monday Notion rollups and a 20-message synthetic German evaluation suite.",
    href: "/reports",
    brand: "notion",
    heightClass: "md:min-h-[245px]",
    defaultFull: false,
    visual: (
      <svg viewBox="0 0 180 80" className="h-20 w-full" aria-hidden="true">
        <line x1="12" y1="68" x2="168" y2="68" stroke="#303236" strokeWidth="1" />
        <rect x="22" y="46" width="18" height="22" fill="#242628" />
        <rect x="52" y="34" width="18" height="34" fill="#303236" />
        <rect x="82" y="26" width="18" height="42" fill="#39a57d" />
        <rect x="112" y="40" width="18" height="28" fill="#242628" />
        <rect x="142" y="14" width="18" height="54" fill="#00e599" />
      </svg>
    ),
  },
  {
    level: "L04",
    title: "SSRF Research",
    desc: "Pure-JS private IP blocklist, HTML stripping, and quote-backed company findings.",
    href: "/research",
    brand: "globe",
    heightClass: "md:min-h-[375px]",
    defaultFull: false,
    visual: (
      <svg viewBox="0 0 180 124" className="h-32 w-full" aria-hidden="true">
        <circle cx="90" cy="62" r="42" fill="none" stroke="#242628" strokeWidth="1" />
        <ellipse cx="90" cy="62" rx="42" ry="18" fill="none" stroke="#303236" strokeWidth="1" />
        <ellipse cx="90" cy="62" rx="18" ry="42" fill="none" stroke="#303236" strokeWidth="1" />
        <path d="M50 48 Q90 22 130 62" fill="none" stroke="#00e599" strokeWidth="1.5" className="df-flow-line" />
        <circle cx="50" cy="48" r="3.5" fill="#00e599" />
        <circle cx="130" cy="62" r="3.5" fill="#34d59a" />
        <rect x="64" y="96" width="52" height="16" fill="#000000" stroke="#494b50" strokeWidth="1" />
        <text x="90" y="107" textAnchor="middle" fill="#cae6dc" fontSize="8" fontFamily="monospace">
          HTTPS ONLY
        </text>
      </svg>
    ),
  },
  {
    level: "L05",
    title: "Ops Console",
    desc: "Server-only Notion layer with 15s cache, O(1) indexes, and optimistic approvals.",
    href: "/dashboard",
    brand: "console",
    heightClass: "md:min-h-[225px]",
    defaultFull: true,
    visual: (
      <svg viewBox="0 0 180 76" className="h-20 w-full" aria-hidden="true">
        <polyline
          points="8,56 38,56 54,42 74,48 96,24 118,34 140,18 172,18"
          fill="none"
          stroke="#00e599"
          strokeWidth="2"
        />
        <polyline
          points="8,62 172,62"
          fill="none"
          stroke="#303236"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <circle cx="140" cy="18" r="4" fill="#00e599" className="df-pulse-dot" />
      </svg>
    ),
  },
];

export function HeroPillars() {
  return (
    <div className="mt-14 grid gap-4 md:grid-cols-5 md:items-end">
      {PILLARS.map((pillar) => (
        <Link
          key={pillar.level}
          href={pillar.href}
          className={`group flex flex-col justify-between border border-[#242628] bg-[#0a0b0c] p-5 transition-all hover:border-[#39a57d] hover:opacity-100 ${
            pillar.heightClass
          } ${pillar.defaultFull ? "opacity-100" : "opacity-80"}`}
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#00e599]">
                <ServiceIcon brand={pillar.brand} className="h-3.5 w-3.5" />
                {pillar.level}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#61646b] transition-colors group-hover:text-[#00e599]" />
            </div>
            <div className="flex items-center justify-center py-2">{pillar.visual}</div>
          </div>

          <div className="mt-4 space-y-1.5 border-t border-[#18191b] pt-4">
            <h3 className="text-base font-medium tracking-tight text-white">
              {pillar.title}
            </h3>
            <p className="text-xs leading-relaxed text-[#94979e]">{pillar.desc}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}

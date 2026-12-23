"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  BarChart3,
  BookOpen,
  CheckSquare,
  Globe,
  Home,
  Inbox,
  LayoutDashboard,
} from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/inbox", label: "Inbox", icon: Inbox },
  { href: "/review", label: "Review Centre", icon: CheckSquare },
  { href: "/automations", label: "Automation Centre", icon: Activity },
  { href: "/research", label: "Research Centre", icon: Globe },
  { href: "/reports", label: "Reports", icon: BarChart3 },
  { href: "/setup", label: "Setup Guide", icon: BookOpen },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-full flex-col border-b border-zinc-200 bg-white dark:border-white/[0.08] dark:bg-[#0b0d0e] md:sticky md:top-0 md:h-screen md:w-64 md:shrink-0 md:border-b-0 md:border-r">
      <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-4 dark:border-white/[0.08]">
        <Link href="/" className="flex items-center gap-2.5 t-press">
          <img src="/logo.svg" alt="DentalFlow" width={28} height={28} className="h-7 w-7 rounded-md" />
          <div>
            <p className="text-sm font-semibold tracking-tight leading-none">DentalFlow</p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              ops console
            </p>
          </div>
        </Link>
        <ThemeToggle />
      </div>

      <nav className="flex flex-1 flex-row gap-1 overflow-x-auto p-3 md:flex-col md:overflow-visible">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-2.5 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                active
                  ? "bg-[#00e599]/10 text-emerald-700 ring-1 ring-inset ring-[#00e599]/25 dark:text-[#00e599]"
                  : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/[0.04] dark:hover:text-zinc-100"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{label}</span>
            </Link>
          );
        })}

        <div className="hidden md:block my-2 border-t border-zinc-200 dark:border-white/[0.08]" />
        <Link
          href="/"
          className="hidden md:flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-white/[0.04] dark:hover:text-zinc-200"
        >
          <Home className="h-4 w-4 shrink-0" />
          <span>Landing Page</span>
        </Link>
      </nav>

      <div className="hidden border-t border-zinc-200 p-4 text-xs text-zinc-500 dark:border-white/[0.08] md:block">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#00e599]" />
          <span className="font-mono text-[11px] text-zinc-700 dark:text-zinc-300">
            synthetic_mode: true
          </span>
        </div>
        <p className="mt-2 leading-relaxed">
          Replies are drafted for human approval and never auto-sent.
        </p>
      </div>
    </aside>
  );
}

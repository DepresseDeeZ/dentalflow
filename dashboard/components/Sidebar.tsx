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
    <aside className="flex w-full flex-col border-b border-zinc-200 bg-white dark:border-[#303236] dark:bg-[#000000] md:sticky md:top-0 md:h-screen md:w-64 md:shrink-0 md:border-b-0 md:border-r">
      <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-4 dark:border-[#303236]">
        <Link href="/" className="t-press flex items-center gap-2.5">
          <img
            src="/logo.svg"
            alt="DentalFlow"
            width={28}
            height={28}
            className="h-7 w-7 rounded-md"
          />
          <div>
            <p className="font-title text-sm font-semibold tracking-tight leading-none">
              DentalFlow
            </p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-[#797d86]">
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
              className={`t-row flex items-center gap-2.5 whitespace-nowrap border-l-2 px-3 py-2 text-sm font-medium ${
                active
                  ? "border-[#00e599] bg-zinc-100 text-zinc-900 dark:bg-[#18191b] dark:text-white"
                  : "border-transparent text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-[#94979e] dark:hover:bg-[#0c0d0d] dark:hover:text-white"
              }`}
            >
              <Icon
                className={`h-4 w-4 shrink-0 ${active ? "text-[#00e599]" : ""}`}
              />
              <span>{label}</span>
            </Link>
          );
        })}

        <div className="my-2 hidden border-t border-zinc-200 dark:border-[#242628] md:block" />
        <Link
          href="/"
          className="t-row hidden items-center gap-2.5 border-l-2 border-transparent px-3 py-2 text-sm font-medium text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:text-[#797d86] dark:hover:bg-[#0c0d0d] dark:hover:text-white md:flex"
        >
          <Home className="h-4 w-4 shrink-0" />
          <span>Landing Page</span>
        </Link>
      </nav>

      <div className="hidden border-t border-zinc-200 p-4 text-xs text-zinc-500 dark:border-[#242628] dark:text-[#797d86] md:block">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#00e599] df-pulse-dot" />
          <span className="font-mono text-[11px] text-zinc-700 dark:text-[#afb1b6]">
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

"use client";

import dynamic from "next/dynamic";
import type { WeeklyReportRecord } from "@/lib/types";

function ChartSkeleton() {
  return (
    <div className="card h-72 animate-pulse p-5">
      <div className="h-4 w-40 rounded bg-zinc-200 dark:bg-white/[0.06]" />
      <div className="mt-2 h-3 w-64 rounded bg-zinc-100 dark:bg-white/[0.04]" />
      <div className="mt-6 h-48 rounded-lg bg-zinc-100 dark:bg-white/[0.03]" />
    </div>
  );
}

export const LazyOverviewCharts = dynamic(
  () => import("./OverviewCharts").then((m) => m.OverviewCharts),
  { ssr: false, loading: () => <div className="grid gap-6 lg:grid-cols-2"><ChartSkeleton /><ChartSkeleton /></div> }
);

export const LazyReportsCharts = dynamic<{ reports: WeeklyReportRecord[] }>(
  () => import("./ReportsCharts").then((m) => m.ReportsCharts),
  { ssr: false, loading: () => <ChartSkeleton /> }
);

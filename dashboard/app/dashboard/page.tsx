import { AlertTriangle, CheckCircle2, Clock, Inbox, Users, Wrench } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { DataSourceBanner } from "@/components/DataSourceBanner";
import { LazyOverviewCharts } from "@/components/LazyCharts";
import { StatusBadge } from "@/components/StatusBadge";
import { getErrorLogs, getInquiriesWithIndexes } from "@/lib/notion";

export const revalidate = 15;

export default async function DashboardOverviewPage() {
  // Parallel fetch avoids N+1 waterfall queries
  const [inquiriesRes, errorsRes] = await Promise.all([
    getInquiriesWithIndexes(),
    getErrorLogs(),
  ]);
  const { items, indexes } = inquiriesRes;
  const errors = errorsRes.items;

  const byType = ["customer", "applicant", "spam", "other"].map((name) => ({
    name,
    count: indexes.typeCounts[name] ?? 0,
  }));
  const byUrgency = ["high", "medium", "low"].map((name) => ({
    name,
    count: indexes.urgencyCounts[name] ?? 0,
  }));

  const kpis = [
    { label: "Total Inquiries", value: items.length, icon: Inbox },
    { label: "Customer Requests", value: indexes.typeCounts.customer ?? 0, icon: Users },
    { label: "Applicant Requests", value: indexes.typeCounts.applicant ?? 0, icon: CheckCircle2 },
    { label: "High Urgency", value: indexes.urgencyCounts.high ?? 0, icon: AlertTriangle },
    { label: "Pending Reviews", value: indexes.statusCounts["Needs review"] ?? 0, icon: Clock },
    { label: "Automation Errors", value: errors.length, icon: Wrench },
  ];

  return (
    <AppShell>
      <div className="space-y-6">
        <header className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="font-title text-2xl font-semibold tracking-tight">Overview</h1>
            <p className="mt-1 text-sm text-[#797d86]">
              Counts from Notion, cached for 15 seconds on the server.
            </p>
          </div>
          <DataSourceBanner source={inquiriesRes.source} note={inquiriesRes.note} />
        </header>

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {kpis.map(({ label, value, icon: Icon }) => (
            <div key={label} className="card flex items-center justify-between p-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#797d86]">
                  {label}
                </p>
                <p className="mt-1.5 font-mono text-3xl font-semibold tabular-nums">{value}</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center border border-zinc-200 bg-zinc-50 text-zinc-600 dark:border-[#242628] dark:bg-[#000000] dark:text-[#00e599]">
                <Icon className="h-5 w-5" />
              </div>
            </div>
          ))}
        </section>

        <LazyOverviewCharts byType={byType} byUrgency={byUrgency} />

        <section className="card overflow-hidden">
          <div className="border-b border-zinc-200 px-5 py-4 dark:border-[#242628]">
            <h2 className="font-title text-sm font-semibold">Recent Inquiries</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-zinc-200 bg-zinc-50 font-mono text-[11px] uppercase text-zinc-500 dark:border-[#242628] dark:bg-[#18191b] dark:text-[#797d86]">
                <tr>
                  <th className="px-5 py-3">Name</th>
                  <th className="px-5 py-3">Summary</th>
                  <th className="px-5 py-3">Type</th>
                  <th className="px-5 py-3">Urgency</th>
                  <th className="px-5 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-[#18191b]">
                {items.slice(0, 5).map((item) => (
                  <tr key={item.id} className="t-row hover:bg-zinc-50 dark:hover:bg-[#0c0d0d]">
                    <td className="px-5 py-3 font-medium whitespace-nowrap">{item.name}</td>
                    <td className="px-5 py-3 max-w-md truncate text-zinc-600 dark:text-zinc-300">
                      {item.summary}
                    </td>
                    <td className="px-5 py-3">
                      <StatusBadge value={item.type} />
                    </td>
                    <td className="px-5 py-3">
                      <StatusBadge value={item.urgency} />
                    </td>
                    <td className="px-5 py-3">
                      <StatusBadge value={item.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </AppShell>
  );
}

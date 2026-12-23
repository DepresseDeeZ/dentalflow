import { AppShell } from "@/components/AppShell";
import { DataSourceBanner } from "@/components/DataSourceBanner";
import { LazyReportsCharts } from "@/components/LazyCharts";
import { getWeeklyReports } from "@/lib/notion";

export const revalidate = 15;

export default async function ReportsPage() {
  const res = await getWeeklyReports();
  const reports = res.items;

  return (
    <AppShell>
      <div className="space-y-6">
        <header className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Reports</h1>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              Automated Monday weekly reports generated from real Notion database counts.
            </p>
          </div>
          <DataSourceBanner source={res.source} />
        </header>

        <LazyReportsCharts reports={reports} />

        <div className="space-y-4">
          {[...reports].reverse().map((r) => (
            <article key={r.id} className="card p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-semibold">{r.week}</h2>
                <span className="font-mono text-xs text-zinc-500">
                  total={r.total} · cust={r.customers} · app={r.applicants} · spam={r.spam} ·
                  rev={r.needsReview} · err={r.errors}
                </span>
              </div>
              <pre className="whitespace-pre-wrap rounded-lg bg-zinc-50 p-4 font-sans text-sm leading-relaxed dark:bg-white/[0.03]">
                {r.commentary || "No commentary recorded."}
              </pre>
            </article>
          ))}
        </div>
      </div>
    </AppShell>
  );
}

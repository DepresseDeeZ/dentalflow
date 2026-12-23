import { ExternalLink } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { DataSourceBanner } from "@/components/DataSourceBanner";
import { StatusBadge } from "@/components/StatusBadge";
import { getResearchRecords } from "@/lib/notion";

export const revalidate = 15;

export default async function ResearchPage() {
  const res = await getResearchRecords();
  return (
    <AppShell>
      <div className="space-y-6">
        <header className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Research Centre</h1>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              SSRF-safe public website research records backed by exact retrieved quotes.
            </p>
          </div>
          <DataSourceBanner source={res.source} />
        </header>

        <div className="space-y-4">
          {res.items.map((r) => (
            <article key={r.id} className="card p-5 space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-base font-semibold">{r.company}</h2>
                    <StatusBadge value={r.status} />
                  </div>
                  {r.website && (
                    <a
                      href={r.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-xs text-emerald-700 hover:underline dark:text-[#00e599]"
                    >
                      {r.website}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
                <span className="font-mono text-xs text-zinc-500">{r.researchDate}</span>
              </div>

              <pre className="whitespace-pre-wrap rounded-lg bg-zinc-50 p-4 font-sans text-sm leading-relaxed dark:bg-white/[0.03]">
                {r.findings}
              </pre>

              {r.sources && (
                <p className="text-xs text-zinc-500">
                  <span className="font-medium">Source:</span> {r.sources}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </AppShell>
  );
}

import { AppShell } from "@/components/AppShell";
import { DataSourceBanner } from "@/components/DataSourceBanner";
import { StatusBadge } from "@/components/StatusBadge";
import { getErrorLogs } from "@/lib/notion";

export const revalidate = 15;

const WORKFLOWS = [
  { name: "DentalFlow - L1 Router", level: "Level 1", model: "Gemini 3.6 Flash", status: "Active" },
  { name: "DentalFlow - L2 Trust", level: "Level 2", model: "Gemini 3.6 Flash (×4)", status: "Active" },
  { name: "DentalFlow - Error Handler", level: "Level 2", model: "Notion Error Log", status: "Active" },
  { name: "DentalFlow - L3 Weekly Report", level: "Level 3", model: "Gemini 3.6 Flash", status: "Active" },
  { name: "DentalFlow - L3 ClickUp Escalation", level: "Level 3", model: "ClickUp Template", status: "Template Ready" },
  { name: "DentalFlow - L4 Research", level: "Level 4", model: "Gemini 3.6 Flash", status: "Active" },
];

export default async function AutomationsPage() {
  const errorsRes = await getErrorLogs();
  return (
    <AppShell>
      <div className="space-y-6">
        <header className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Automation Centre</h1>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              n8n workflow inventory, integration health, and centralized Error Log history.
            </p>
          </div>
          <DataSourceBanner source={errorsRes.source} />
        </header>

        <section className="card overflow-hidden">
          <div className="border-b border-zinc-200 px-5 py-4 dark:border-white/[0.08]">
            <h2 className="text-sm font-semibold">Registered n8n Workflows</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-zinc-200 bg-zinc-50 font-mono text-[11px] uppercase text-zinc-500 dark:border-white/[0.08] dark:bg-white/[0.02]">
                <tr>
                  <th className="px-5 py-3">Workflow</th>
                  <th className="px-5 py-3">Level</th>
                  <th className="px-5 py-3">Engine / Provider</th>
                  <th className="px-5 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-white/[0.06]">
                {WORKFLOWS.map((w) => (
                  <tr key={w.name}>
                    <td className="px-5 py-3 font-medium">{w.name}</td>
                    <td className="px-5 py-3 text-zinc-500">{w.level}</td>
                    <td className="px-5 py-3 font-mono text-xs">{w.model}</td>
                    <td className="px-5 py-3">
                      <StatusBadge value={w.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="card overflow-hidden">
          <div className="border-b border-zinc-200 px-5 py-4 dark:border-white/[0.08]">
            <h2 className="text-sm font-semibold">Error Log History</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-zinc-200 bg-zinc-50 font-mono text-[11px] uppercase text-zinc-500 dark:border-white/[0.08] dark:bg-white/[0.02]">
                <tr>
                  <th className="px-5 py-3">Error</th>
                  <th className="px-5 py-3">Workflow</th>
                  <th className="px-5 py-3">Step</th>
                  <th className="px-5 py-3">Exec ID</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-white/[0.06]">
                {errorsRes.items.map((e) => (
                  <tr key={e.id}>
                    <td className="px-5 py-3 max-w-md truncate font-mono text-xs text-rose-700 dark:text-rose-300">
                      {e.error}
                    </td>
                    <td className="px-5 py-3 whitespace-nowrap">{e.workflow}</td>
                    <td className="px-5 py-3 whitespace-nowrap text-zinc-500">{e.step}</td>
                    <td className="px-5 py-3 font-mono text-xs">{e.executionId}</td>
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

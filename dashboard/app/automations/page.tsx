import { AppShell } from "@/components/AppShell";
import { ServiceIcon, type ServiceBrand } from "@/components/BrandIcons";
import { DataSourceBanner } from "@/components/DataSourceBanner";
import { StatusBadge } from "@/components/StatusBadge";
import { getErrorLogs } from "@/lib/notion";

export const revalidate = 15;

const WORKFLOWS: Array<{
  name: string;
  level: string;
  model: string;
  brand: ServiceBrand;
  status: string;
}> = [
  { name: "DentalFlow - L1 Router", level: "Level 1", model: "Gemini 3.6 Flash", brand: "n8n", status: "Active" },
  { name: "DentalFlow - L2 Trust", level: "Level 2", model: "Gemini 3.6 Flash (x4)", brand: "gemini", status: "Active" },
  { name: "DentalFlow - Error Handler", level: "Level 2", model: "Notion Error Log", brand: "notion", status: "Active" },
  { name: "DentalFlow - L3 Weekly Report", level: "Level 3", model: "Gemini 3.6 Flash", brand: "notion", status: "Active" },
  { name: "DentalFlow - L3 ClickUp Escalation", level: "Level 3", model: "ClickUp Template", brand: "clickup", status: "Template Ready" },
  { name: "DentalFlow - L4 Research", level: "Level 4", model: "Gemini 3.6 Flash", brand: "globe", status: "Active" },
];

export default async function AutomationsPage() {
  const errorsRes = await getErrorLogs();
  return (
    <AppShell>
      <div className="space-y-6">
        <header className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="font-title text-2xl font-semibold tracking-tight">Automation Centre</h1>
            <p className="mt-1 text-sm text-[#797d86]">
              n8n workflow inventory, service bindings, and centralized Error Log history.
            </p>
          </div>
          <DataSourceBanner source={errorsRes.source} />
        </header>

        <section className="card overflow-hidden">
          <div className="border-b border-zinc-200 px-5 py-4 dark:border-[#242628]">
            <h2 className="font-title text-sm font-semibold">Registered n8n Workflows</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-zinc-200 bg-zinc-50 font-mono text-[11px] uppercase text-zinc-500 dark:border-[#242628] dark:bg-[#18191b] dark:text-[#797d86]">
                <tr>
                  <th className="px-5 py-3">Workflow</th>
                  <th className="px-5 py-3">Level</th>
                  <th className="px-5 py-3">Engine / Provider</th>
                  <th className="px-5 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-[#18191b]">
                {WORKFLOWS.map((w) => (
                  <tr key={w.name} className="t-row hover:bg-zinc-50 dark:hover:bg-[#0c0d0d]">
                    <td className="px-5 py-3 font-medium">
                      <span className="inline-flex items-center gap-2.5">
                        <span className="flex h-7 w-7 items-center justify-center border border-zinc-200 bg-zinc-50 text-[#00e599] dark:border-[#242628] dark:bg-[#000000]">
                          <ServiceIcon brand={w.brand} className="h-3.5 w-3.5" />
                        </span>
                        {w.name}
                      </span>
                    </td>
                    <td className="px-5 py-3 font-mono text-xs text-[#797d86]">{w.level}</td>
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
          <div className="border-b border-zinc-200 px-5 py-4 dark:border-[#242628]">
            <h2 className="font-title text-sm font-semibold">Error Log History</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-zinc-200 bg-zinc-50 font-mono text-[11px] uppercase text-zinc-500 dark:border-[#242628] dark:bg-[#18191b] dark:text-[#797d86]">
                <tr>
                  <th className="px-5 py-3">Error</th>
                  <th className="px-5 py-3">Workflow</th>
                  <th className="px-5 py-3">Step</th>
                  <th className="px-5 py-3">Exec ID</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-[#18191b]">
                {errorsRes.items.map((e) => (
                  <tr key={e.id} className="t-row hover:bg-zinc-50 dark:hover:bg-[#0c0d0d]">
                    <td className="max-w-md truncate px-5 py-3 font-mono text-xs text-rose-700 dark:text-rose-300">
                      {e.error}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3">{e.workflow}</td>
                    <td className="whitespace-nowrap px-5 py-3 text-[#797d86]">{e.step}</td>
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

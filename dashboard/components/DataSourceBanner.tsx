import { Database, FlaskConical } from "lucide-react";

export function DataSourceBanner({
  source,
  note,
}: {
  source: "notion" | "demo";
  note?: string;
}) {
  if (source === "notion") {
    return (
      <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 font-mono text-[11px] font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20 dark:bg-[#0d221a] dark:text-[#00e599] dark:ring-[#39a57d]/40">
        <Database className="h-3.5 w-3.5" />
        Live Notion Data
      </div>
    );
  }
  return (
    <div
      title={note ?? "Configure dashboard/.env.local to connect live Notion data"}
      className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 font-mono text-[11px] font-medium text-amber-800 ring-1 ring-inset ring-amber-600/25 dark:bg-[#18191b] dark:text-[#cae6dc] dark:ring-[#494b50]"
    >
      <FlaskConical className="h-3.5 w-3.5 text-[#00e599]" />
      Demo Fixtures (.env.local unset)
    </div>
  );
}

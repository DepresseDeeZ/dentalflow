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
      <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20 dark:bg-emerald-950/60 dark:text-emerald-300">
        <Database className="h-3.5 w-3.5" />
        Live Notion Data
      </div>
    );
  }
  return (
    <div
      title={note ?? "Configure dashboard/.env.local to connect live Notion data"}
      className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-800 ring-1 ring-inset ring-amber-600/25 dark:bg-amber-950/60 dark:text-amber-300"
    >
      <FlaskConical className="h-3.5 w-3.5" />
      Demo Fixtures (connect Notion in .env.local for live data)
    </div>
  );
}

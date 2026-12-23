export function StatusBadge({ value }: { value: string }) {
  const v = value.toLowerCase();
  let cls =
    "bg-zinc-100 text-zinc-700 ring-zinc-600/20 dark:bg-[#18191b] dark:text-[#afb1b6] dark:ring-[#303236]";

  if (v === "high" || v === "error") {
    cls =
      "bg-rose-50 text-rose-700 ring-rose-600/20 dark:bg-rose-950/60 dark:text-rose-300 dark:ring-rose-500/30";
  } else if (v === "needs review" || v === "medium") {
    cls =
      "bg-amber-50 text-amber-800 ring-amber-600/20 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-500/30";
  } else if (v === "approved" || v === "completed" || v === "low" || v === "active") {
    cls =
      "bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-[#0d221a] dark:text-[#00e599] dark:ring-[#39a57d]/40";
  } else if (v === "new" || v === "customer") {
    cls =
      "bg-sky-50 text-sky-700 ring-sky-600/20 dark:bg-sky-950/50 dark:text-[#ade0eb] dark:ring-[#648dff]/30";
  } else if (v === "applicant") {
    cls =
      "bg-indigo-50 text-indigo-700 ring-indigo-600/20 dark:bg-indigo-950/60 dark:text-[#b8adeb] dark:ring-[#648dff]/30";
  }

  return <span className={`badge font-mono ${cls}`}>{value}</span>;
}

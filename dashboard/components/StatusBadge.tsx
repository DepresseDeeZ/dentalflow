export function StatusBadge({ value }: { value: string }) {
  const v = value.toLowerCase();
  let cls =
    "bg-slate-100 text-slate-700 ring-slate-600/20 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-500/30";

  if (v === "high" || v === "error") {
    cls =
      "bg-rose-50 text-rose-700 ring-rose-600/20 dark:bg-rose-950/60 dark:text-rose-300 dark:ring-rose-500/30";
  } else if (v === "needs review" || v === "medium") {
    cls =
      "bg-amber-50 text-amber-800 ring-amber-600/20 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-500/30";
  } else if (v === "approved" || v === "completed" || v === "low" || v === "active") {
    cls =
      "bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-500/30";
  } else if (v === "new" || v === "customer") {
    cls =
      "bg-sky-50 text-sky-700 ring-sky-600/20 dark:bg-sky-950/60 dark:text-sky-300 dark:ring-sky-500/30";
  } else if (v === "applicant") {
    cls =
      "bg-indigo-50 text-indigo-700 ring-indigo-600/20 dark:bg-indigo-950/60 dark:text-indigo-300 dark:ring-indigo-500/30";
  }

  return <span className={`badge ${cls}`}>{value}</span>;
}

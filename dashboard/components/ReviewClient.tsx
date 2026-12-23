"use client";

import { CheckCircle2, Flag } from "lucide-react";
import { useState } from "react";
import type { InquiryRecord, InquiryStatus } from "@/lib/types";
import { StatusBadge } from "./StatusBadge";

export function ReviewClient({ initialItems }: { initialItems: InquiryRecord[] }) {
  const [items, setItems] = useState(initialItems);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ text: string; isError?: boolean } | null>(null);

  const pending = items.filter((i) => i.status === "Needs review" || i.status === "New");

  async function setStatus(id: string, nextStatus: InquiryStatus) {
    const previous = items;
    // Optimistic UI: update immediately for zero perceived latency
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, status: nextStatus } : it)));
    setBusyId(id);
    setFeedback({ text: `Saving "${nextStatus}"...` });

    try {
      const res = await fetch(`/api/inquiries/${id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed to update");
      setFeedback({
        text: `Updated status to "${nextStatus}" (${data.mode === "notion" ? "saved in Notion" : "demo mode"}).`,
      });
    } catch (err) {
      // Automatic rollback if server rejects
      setItems(previous);
      setFeedback({
        text: `Reverted: ${err instanceof Error ? err.message : "Update failed"}`,
        isError: true,
      });
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-4">
      {feedback && (
        <div
          className={`rounded-lg border px-4 py-2.5 text-sm ${
            feedback.isError
              ? "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300"
              : "border-[#00e599]/30 bg-[#00e599]/10 text-emerald-800 dark:text-[#00e599]"
          }`}
        >
          {feedback.text}
        </div>
      )}

      {pending.length === 0 ? (
        <div className="card p-10 text-center text-sm text-zinc-500">
          All caught up — no inquiries waiting for human review.
        </div>
      ) : (
        <div className="space-y-4">
          {pending.map((item) => (
            <div key={item.id} className="card t-surface p-5 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-base font-semibold">{item.name}</h2>
                    <StatusBadge value={item.type} />
                    <StatusBadge value={item.urgency} />
                    <StatusBadge value={item.status} />
                  </div>
                  <p className="mt-1 font-mono text-xs text-zinc-500">
                    {item.email} · conf={item.confidence.toFixed(2)}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={busyId === item.id}
                    onClick={() => setStatus(item.id, "Approved")}
                    className="t-press inline-flex items-center gap-1.5 rounded-lg bg-[#00e599] px-3 py-1.5 text-xs font-semibold text-[#09090b] hover:bg-[#33ebb0] disabled:opacity-50"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Approve
                  </button>
                  <button
                    type="button"
                    disabled={busyId === item.id}
                    onClick={() => setStatus(item.id, "Needs review")}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-800 transition-colors hover:bg-amber-500/20 disabled:opacity-50 dark:text-amber-300"
                  >
                    <Flag className="h-3.5 w-3.5" />
                    Needs Review
                  </button>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    Original Message
                  </h3>
                  <p className="mt-1.5 rounded-lg bg-zinc-50 p-3 text-sm leading-relaxed dark:bg-white/[0.03]">
                    {item.message}
                  </p>
                </div>
                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    AI Output &amp; Draft Reply
                  </h3>
                  <p className="mt-1.5 text-sm font-medium">{item.summary}</p>
                  {item.draftReply && (
                    <pre className="mt-2 whitespace-pre-wrap rounded-lg border border-zinc-200 bg-white p-3 font-sans text-xs leading-relaxed dark:border-white/[0.08] dark:bg-[#09090b]">
                      {item.draftReply}
                    </pre>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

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
          className={`border px-4 py-2.5 text-sm ${
            feedback.isError
              ? "border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300"
              : "border-[#39a57d] bg-[#0d221a] text-[#cae6dc]"
          }`}
        >
          {feedback.text}
        </div>
      )}

      {pending.length === 0 ? (
        <div className="card p-10 text-center text-sm text-[#797d86]">
          All caught up. No inquiries waiting for human review.
        </div>
      ) : (
        <div className="space-y-4">
          {pending.map((item) => (
            <div key={item.id} className="card overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 bg-zinc-100 px-5 py-2.5 dark:border-[#242628] dark:bg-[#303236]">
                <span className="font-mono text-xs text-zinc-800 dark:text-white">
                  {item.dedupeKey || item.id}
                </span>
                <span className="font-mono text-xs text-[#00e599]">
                  conf={item.confidence.toFixed(2)}
                </span>
              </div>

              <div className="space-y-4 p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-title text-base font-semibold">{item.name}</h2>
                      <StatusBadge value={item.type} />
                      <StatusBadge value={item.urgency} />
                      <StatusBadge value={item.status} />
                    </div>
                    <p className="mt-1 font-mono text-xs text-[#797d86]">{item.email}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={busyId === item.id}
                      onClick={() => setStatus(item.id, "Approved")}
                      className="t-press inline-flex items-center gap-1.5 rounded-full bg-[#00e599] px-4 py-1.5 text-xs font-semibold text-black hover:bg-[#34d59a] disabled:opacity-50"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Approve
                    </button>
                    <button
                      type="button"
                      disabled={busyId === item.id}
                      onClick={() => setStatus(item.id, "Needs review")}
                      className="t-press inline-flex items-center gap-1.5 rounded-full border border-[#494b50] px-4 py-1.5 text-xs font-medium text-amber-700 hover:border-amber-400 disabled:opacity-50 dark:text-amber-300"
                    >
                      <Flag className="h-3.5 w-3.5" />
                      Needs Review
                    </button>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <h3 className="font-mono text-[11px] uppercase tracking-wider text-[#797d86]">
                      Original Message
                    </h3>
                    <p className="mt-1.5 border border-zinc-200 bg-zinc-50 p-3 text-sm leading-relaxed dark:border-[#242628] dark:bg-[#000000]">
                      {item.message}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-mono text-[11px] uppercase tracking-wider text-[#797d86]">
                      AI Output &amp; Draft Reply
                    </h3>
                    <p className="mt-1.5 text-sm font-medium">{item.summary}</p>
                    {item.draftReply && (
                      <pre className="mt-2 whitespace-pre-wrap border border-zinc-200 bg-white p-3 font-sans text-xs leading-relaxed dark:border-[#242628] dark:bg-[#000000]">
                        {item.draftReply}
                      </pre>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

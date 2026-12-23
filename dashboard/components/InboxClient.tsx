"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import type { InquiryRecord } from "@/lib/types";
import { StatusBadge } from "./StatusBadge";

export function InboxClient({ initialItems }: { initialItems: InquiryRecord[] }) {
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [urgencyFilter, setUrgencyFilter] = useState("all");
  const [selectedId, setSelectedId] = useState<string>(initialItems[0]?.id ?? "");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return initialItems.filter((item) => {
      if (typeFilter !== "all" && item.type !== typeFilter) return false;
      if (urgencyFilter !== "all" && item.urgency !== urgencyFilter) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.message.toLowerCase().includes(q)
      );
    });
  }, [initialItems, query, typeFilter, urgencyFilter]);

  const selected = filtered.find((i) => i.id === selectedId) ?? filtered[0] ?? null;

  return (
    <div className="space-y-4">
      <div className="card flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#797d86]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, email, summary, or message..."
            className="w-full border border-zinc-200 bg-zinc-50 py-2 pl-9 pr-3 text-sm outline-none focus:border-[#00e599] dark:border-[#303236] dark:bg-[#000000]"
          />
        </div>
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="border border-zinc-200 bg-zinc-50 px-3 py-2 font-mono text-xs dark:border-[#303236] dark:bg-[#000000]"
        >
          <option value="all">All types</option>
          <option value="customer">Customer</option>
          <option value="applicant">Applicant</option>
          <option value="spam">Spam</option>
          <option value="other">Other</option>
        </select>
        <select
          value={urgencyFilter}
          onChange={(e) => setUrgencyFilter(e.target.value)}
          className="border border-zinc-200 bg-zinc-50 px-3 py-2 font-mono text-xs dark:border-[#303236] dark:bg-[#000000]"
        >
          <option value="all">All urgencies</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        <div className="card overflow-hidden lg:col-span-7">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-zinc-200 bg-zinc-50 font-mono text-[11px] uppercase text-zinc-500 dark:border-[#242628] dark:bg-[#18191b] dark:text-[#797d86]">
                <tr>
                  <th className="px-4 py-3">Sender</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Urgency</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-[#18191b]">
                {filtered.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => setSelectedId(item.id)}
                    className={`t-row cursor-pointer ${
                      selected?.id === item.id
                        ? "bg-zinc-100 dark:bg-[#18191b]"
                        : "hover:bg-zinc-50 dark:hover:bg-[#0c0d0d]"
                    }`}
                  >
                    <td className="px-4 py-3">
                      <p className="font-medium">{item.name}</p>
                      <p className="font-mono text-xs text-[#797d86]">{item.email}</p>
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge value={item.type} />
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge value={item.urgency} />
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge value={item.status} />
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-4 py-8 text-center text-sm text-[#797d86]">
                      No inquiries match your filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card overflow-hidden lg:col-span-5">
          {selected ? (
            <div>
              <div className="flex items-center justify-between border-b border-zinc-200 bg-zinc-100 px-5 py-2.5 dark:border-[#242628] dark:bg-[#303236]">
                <span className="font-mono text-xs text-zinc-800 dark:text-white">
                  inquiry_detail.json
                </span>
                <span className="font-mono text-xs text-[#00e599]">
                  conf: {selected.confidence.toFixed(2)}
                </span>
              </div>

              <div className="space-y-4 p-5">
                <div>
                  <h2 className="font-title text-base font-semibold">{selected.name}</h2>
                  <p className="font-mono text-xs text-[#797d86]">{selected.email}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <StatusBadge value={selected.type} />
                  <StatusBadge value={selected.urgency} />
                  <StatusBadge value={selected.status} />
                </div>

                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-wider text-[#797d86]">
                    AI Summary
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed">
                    {selected.summary || "No summary recorded."}
                  </p>
                </div>

                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-wider text-[#797d86]">
                    Original Message
                  </h3>
                  <p className="mt-1 border border-zinc-200 bg-zinc-50 p-3 text-sm leading-relaxed dark:border-[#242628] dark:bg-[#000000]">
                    {selected.message}
                  </p>
                </div>

                {selected.missingInfo && (
                  <div>
                    <h3 className="font-mono text-[11px] uppercase tracking-wider text-[#797d86]">
                      Missing Info
                    </h3>
                    <p className="mt-1 text-sm text-amber-700 dark:text-amber-300">
                      {selected.missingInfo}
                    </p>
                  </div>
                )}

                {selected.draftReply && (
                  <div>
                    <h3 className="font-mono text-[11px] uppercase tracking-wider text-[#797d86]">
                      German Draft Reply (Never Auto-Sent)
                    </h3>
                    <pre className="mt-1 whitespace-pre-wrap border border-zinc-200 bg-white p-3 font-sans text-sm leading-relaxed dark:border-[#242628] dark:bg-[#000000]">
                      {selected.draftReply}
                    </pre>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <p className="p-5 text-sm text-[#797d86]">Select an inquiry to inspect details.</p>
          )}
        </div>
      </div>
    </div>
  );
}

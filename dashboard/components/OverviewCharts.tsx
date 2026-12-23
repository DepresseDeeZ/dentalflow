"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const TYPE_COLORS: Record<string, string> = {
  customer: "#0d9488",
  applicant: "#4f46e5",
  spam: "#94a3b8",
  other: "#d97706",
};

const URGENCY_COLORS: Record<string, string> = {
  high: "#e11d48",
  medium: "#d97706",
  low: "#059669",
};

export function OverviewCharts({
  byType,
  byUrgency,
}: {
  byType: Array<{ name: string; count: number }>;
  byUrgency: Array<{ name: string; count: number }>;
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="card p-5">
        <h2 className="text-sm font-semibold">Inquiries by Category</h2>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Distribution across customer, applicant, spam, and other requests
        </p>
        <div className="mt-4 h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={byType} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.4} />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                {byType.map((entry) => (
                  <Cell key={entry.name} fill={TYPE_COLORS[entry.name] ?? "#0d9488"} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card p-5">
        <h2 className="text-sm font-semibold">Urgency Breakdown</h2>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Triage priority assigned by Gemini classification &amp; QC check
        </p>
        <div className="mt-4 h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={byUrgency}
                dataKey="count"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={56}
                outerRadius={88}
                paddingAngle={3}
              >
                {byUrgency.map((entry) => (
                  <Cell key={entry.name} fill={URGENCY_COLORS[entry.name] ?? "#64748b"} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-2 flex flex-wrap justify-center gap-4 text-xs">
          {byUrgency.map((u) => (
            <span key={u.name} className="inline-flex items-center gap-1.5 capitalize">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: URGENCY_COLORS[u.name] ?? "#64748b" }}
              />
              {u.name}: <strong>{u.count}</strong>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

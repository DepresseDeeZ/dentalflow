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
  customer: "#00e599",
  applicant: "#648dff",
  spam: "#61646b",
  other: "#f59e0b",
};

const URGENCY_COLORS: Record<string, string> = {
  high: "#f43f5e",
  medium: "#f59e0b",
  low: "#00e599",
};

const TOOLTIP_STYLE = {
  backgroundColor: "#0c0d0d",
  border: "1px solid #303236",
  borderRadius: "0px",
  color: "#ffffff",
  fontSize: "12px",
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
        <h2 className="font-title text-sm font-semibold">Inquiries by Category</h2>
        <p className="mt-1 text-xs text-[#797d86]">
          Distribution across customer, applicant, spam, and other requests
        </p>
        <div className="mt-4 h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={byType} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#242628" />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#797d86" }} stroke="#303236" />
              <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: "#797d86" }} stroke="#303236" />
              <Tooltip contentStyle={TOOLTIP_STYLE} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
              <Bar dataKey="count" radius={[0, 0, 0, 0]}>
                {byType.map((entry) => (
                  <Cell key={entry.name} fill={TYPE_COLORS[entry.name] ?? "#00e599"} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card p-5">
        <h2 className="font-title text-sm font-semibold">Urgency Breakdown</h2>
        <p className="mt-1 text-xs text-[#797d86]">
          Triage priority assigned by Gemini classification and QC check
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
                  <Cell key={entry.name} fill={URGENCY_COLORS[entry.name] ?? "#61646b"} />
                ))}
              </Pie>
              <Tooltip contentStyle={TOOLTIP_STYLE} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-2 flex flex-wrap justify-center gap-4 font-mono text-xs">
          {byUrgency.map((u) => (
            <span key={u.name} className="inline-flex items-center gap-1.5 capitalize">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: URGENCY_COLORS[u.name] ?? "#61646b" }}
              />
              {u.name}: <strong>{u.count}</strong>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

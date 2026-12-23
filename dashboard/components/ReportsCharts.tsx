"use client";

import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { WeeklyReportRecord } from "@/lib/types";

export function ReportsCharts({ reports }: { reports: WeeklyReportRecord[] }) {
  return (
    <div className="card p-5">
      <h2 className="text-sm font-semibold">Weekly Volume Trend</h2>
      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
        Actual weekly database counts from Notion Weekly Reports
      </p>
      <div className="mt-4 h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={reports} margin={{ top: 8, right: 16, left: -12, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.4} />
            <XAxis dataKey="week" tick={{ fontSize: 12 }} />
            <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="total" stroke="#0f172a" strokeWidth={2} name="Total" />
            <Line type="monotone" dataKey="customers" stroke="#0d9488" strokeWidth={2} name="Customers" />
            <Line type="monotone" dataKey="applicants" stroke="#4f46e5" strokeWidth={2} name="Applicants" />
            <Line type="monotone" dataKey="errors" stroke="#e11d48" strokeWidth={2} name="Errors" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

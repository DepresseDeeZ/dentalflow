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
      <h2 className="font-title text-sm font-semibold">Weekly Volume Trend</h2>
      <p className="mt-1 text-xs text-[#797d86]">
        Actual weekly database counts from Notion Weekly Reports
      </p>
      <div className="mt-4 h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={reports} margin={{ top: 8, right: 16, left: -12, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#242628" />
            <XAxis dataKey="week" tick={{ fontSize: 12, fill: "#797d86" }} stroke="#303236" />
            <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: "#797d86" }} stroke="#303236" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#0c0d0d",
                border: "1px solid #303236",
                borderRadius: "0px",
                color: "#ffffff",
                fontSize: "12px",
              }}
            />
            <Legend />
            <Line type="monotone" dataKey="total" stroke="#ffffff" strokeWidth={2} name="Total" />
            <Line type="monotone" dataKey="customers" stroke="#00e599" strokeWidth={2} name="Customers" />
            <Line type="monotone" dataKey="applicants" stroke="#648dff" strokeWidth={2} name="Applicants" />
            <Line type="monotone" dataKey="errors" stroke="#f43f5e" strokeWidth={2} name="Errors" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

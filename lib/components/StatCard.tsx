"use client";

import { ReactNode } from "react";

interface StatCardProps {
  label: string;
  value: string;
  trend?: { direction: "up" | "down"; value: string };
  color?: "emerald" | "amber" | "rose" | "blue" | "slate";
  icon?: ReactNode;
  detail?: string;
}

const colorMap = {
  emerald: "border-l-emerald-500 bg-emerald-50 dark:bg-emerald-950/20",
  amber: "border-l-amber-500 bg-amber-50 dark:bg-amber-950/20",
  rose: "border-l-rose-500 bg-rose-50 dark:bg-rose-950/20",
  blue: "border-l-blue-500 bg-blue-50 dark:bg-blue-950/20",
  slate: "border-l-slate-500 bg-slate-50 dark:bg-slate-950/20",
};

export default function StatCard({ label, value, trend, color = "blue", icon, detail }: StatCardProps) {
  return (
    <div
      className={`relative group rounded-lg border border-slate-200 dark:border-slate-700 border-l-4 p-4 shadow-sm transition-all hover:shadow-md ${colorMap[color]}`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {label}
          </p>
          <p className="mt-1 text-3xl font-bold tabular-nums text-slate-900 dark:text-white">
            {value}
          </p>
        </div>
        {icon && <div className="text-slate-400 dark:text-slate-500">{icon}</div>}
      </div>
      {trend && (
        <div className="mt-2 flex items-center gap-1 text-xs font-medium">
          <span
            className={
              trend.direction === "up"
                ? "text-rose-500"
                : trend.direction === "down"
                ? "text-emerald-500"
                : "text-slate-500"
            }
          >
            {trend.direction === "up" ? "▲" : trend.direction === "down" ? "▼" : "◆"}
          </span>
          <span
            className={
              trend.direction === "up"
                ? "text-rose-600 dark:text-rose-400"
                : trend.direction === "down"
                ? "text-emerald-600 dark:text-emerald-400"
                : "text-slate-600 dark:text-slate-400"
            }
          >
            {trend.value}
          </span>
        </div>
      )}
      {detail && (
        <div className="mt-2 text-xs text-slate-500 dark:text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
          {detail}
        </div>
      )}
    </div>
  );
}

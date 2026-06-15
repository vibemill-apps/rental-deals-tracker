"use client";

import { useState, useMemo } from "react";
import { MarketData } from "../data";

type SortKey = "metro" | "medianRent" | "rentChangeYoY" | "vacancyRate" | "dealShare";

interface MarketTableProps {
  markets: MarketData[];
}

export default function MarketTable({ markets }: MarketTableProps) {
  const [sortKey, setSortKey] = useState<SortKey>("medianRent");
  const [sortAsc, setSortAsc] = useState(false);
  const [filter, setFilter] = useState<string>("all");

  const filteredMarkets = useMemo(() => {
    let list = [...markets];
    if (filter === "renter") list = list.filter((m) => m.isRenterMarket);
    if (filter === "landlord") list = list.filter((m) => !m.isRenterMarket);
    return list;
  }, [markets, filter]);

  const sortedMarkets = useMemo(() => {
    return [...filteredMarkets].sort((a, b) => {
      const aVal = a[sortKey];
      const bVal = b[sortKey];
      if (typeof aVal === "string" && typeof bVal === "string") {
        return sortAsc ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
      }
      return sortAsc ? (aVal as number) - (bVal as number) : (bVal as number) - (aVal as number);
    });
  }, [filteredMarkets, sortKey, sortAsc]);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc(!sortAsc);
    } else {
      setSortKey(key);
      setSortAsc(false);
    }
  };

  const sortIndicator = (key: SortKey) => {
    if (sortKey !== key) return null;
    return sortAsc ? " ▲" : " ▼";
  };

  return (
    <div className="mt-6">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Metro Breakdown
        </h3>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="text-xs border border-slate-300 dark:border-slate-600 rounded px-2 py-1 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200"
        >
          <option value="all">All markets</option>
          <option value="renter">Renter-friendly</option>
          <option value="landlord">Landlord-friendly</option>
        </select>
      </div>
      <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
            <tr>
              {[
                { key: "metro", label: "Metro" },
                { key: "medianRent", label: "Median Rent" },
                { key: "rentChangeYoY", label: "Rent Δ YoY" },
                { key: "vacancyRate", label: "Vacancy" },
                { key: "dealShare", label: "Deals" },
              ].map(({ key, label }) => (
                <th
                  key={key}
                  className="px-3 py-2 text-left font-medium cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700 whitespace-nowrap"
                  onClick={() => handleSort(key as SortKey)}
                >
                  {label}
                  <span className="text-xs ml-1">{sortIndicator(key as SortKey)}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
            {sortedMarkets.map((m) => (
              <tr
                key={m.metro}
                className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
              >
                <td className="px-3 py-2 font-medium text-slate-900 dark:text-white whitespace-nowrap">
                  {m.metro}
                  {m.isRenterMarket && (
                    <span className="ml-2 inline-block px-1.5 py-0.5 text-[10px] font-semibold rounded bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
                      Renter
                    </span>
                  )}
                </td>
                <td className="px-3 py-2 tabular-nums text-slate-800 dark:text-slate-200">
                  ${m.medianRent.toLocaleString()}
                </td>
                <td className="px-3 py-2 tabular-nums">
                  <span className={m.rentChangeYoY < 0 ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}>
                    {m.rentChangeYoY > 0 ? "+" : ""}
                    {m.rentChangeYoY}%
                  </span>
                </td>
                <td className="px-3 py-2 tabular-nums text-slate-800 dark:text-slate-200">
                  {m.vacancyRate}%
                </td>
                <td className="px-3 py-2 tabular-nums text-slate-800 dark:text-slate-200">
                  {m.dealShare}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {filteredMarkets.length === 0 && (
        <p className="text-center text-slate-500 mt-4 text-sm">No markets match the current filter.</p>
      )}
    </div>
  );
}

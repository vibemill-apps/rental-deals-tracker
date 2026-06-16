"use client";

import { useState } from "react";
import { nationalSummary, markets, recentArticles, timelineEvents } from "../lib/data";
import StatCard from "../lib/components/StatCard";
import MarketTable from "../lib/components/MarketTable";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"dashboard" | "timeline">("dashboard");

  const formatTime = (iso: string) => {
    const d = new Date(iso);
    return d.toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
  };

  return (
    <div className="min-h-screen bg-slate-49 dark:bg-slate-950">
      {/* Compact Header */}
      <header className="sticky top-0 z-10 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-sm">
              RM
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
                Renter Market Tracker
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Last updated {formatTime(nationalSummary.lastUpdated)}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
              Live
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* Tab navigation */}
        <div className="flex gap-4 mb-6 border-b border-slate-200 dark:border-slate-800 pb-2">
          <button
            onClick={() => setActiveTab("dashboard")}
            className={`text-sm font-medium pb-2 border-b-2 transition-colors ${
              activeTab === "dashboard"
                ? "border-blue-500 text-blue-600 dark:text-blue-400"
                : "border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
            }`}
          >
            Dashboard
          </button>
          <button
            onClick={() => setActiveTab("timeline")}
            className={`text-sm font-medium pb-2 border-b-2 transition-colors ${
              activeTab === "timeline"
                ? "border-blue-500 text-blue-600 dark:text-blue-400"
                : "border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
            }`}
          >
            Timeline &amp; News
          </button>
        </div>

        {activeTab === "dashboard" && (
          <>
            {/* Stat Card Grid — 5 prominent cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              <StatCard
                label="National Median Rent"
                value={`$${nationalSummary.nationalMedianRent.toLocaleString()}`}
                trend={{ direction: "down", value: "1.0% YoY" }}
                color="blue"
                detail="Down $20 from last year. Data via Apartment List."
              />
              <StatCard
                label="Rent YoY Change"
                value={`${nationalSummary.rentChangeYoY}%`}
                trend={{ direction: "down", value: "Cooling" }}
                color="emerald"
                detail="Near-zero growth signals market normalization."
              />
              <StatCard
                label="Vacancy Rate"
                value={`${nationalSummary.vacancyRate}%`}
                trend={{ direction: "up", value: "+0.4 pp" }}
                color="amber"
                detail="Highest since 2021. More supply, less competition."
              />
              <StatCard
                label="Listings with Deals"
                value={`${nationalSummary.shareWithDeals}%`}
                trend={{ direction: "up", value: "+5 pp" }}
                color="emerald"
                detail="~40% of Zillow rentals offer move-in concessions."
              />
              <StatCard
                label="Renter Households"
                value={`${nationalSummary.totalRenterHouseholds}M`}
                color="slate"
                detail="44.1 million households; 32% of U.S. population."
              />
            </div>

            {/* Secondary: Sortable Table */}
            <MarketTable markets={markets} />

            {/* Mini chart / regional breakdown as inline visual */}
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Bar chart of deal share by metro — CSS-driven */}
              <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700 p-4">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
                  Move-in Deal Share by Metro
                </h3>
                <div className="space-y-2">
                  {markets
                    .slice()
                    .sort((a, b) => b.dealShare - a.dealShare)
                    .map((m) => (
                      <div key={m.metro} className="flex items-center gap-2">
                        <span className="text-xs w-24 text-right text-slate-600 dark:text-slate-400 truncate">
                          {m.metro.split(",")[0]}
                        </span>
                        <div className="flex-1 h-4 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-emerald-400 dark:bg-emerald-500 rounded-full transition-all"
                            style={{ width: `${m.dealShare}%` }}
                          ></div>
                        </div>
                        <span className="text-xs font-mono tabular-nums text-slate-700 dark:text-slate-300 w-8">
                          {m.dealShare}%
                        </span>
                      </div>
                    ))}
                </div>
              </div>

              {/* Key insight panel */}
              <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700 p-4">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                  Key Insight
                </h3>
                <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                  About <strong>40% of rentals on Zillow</strong> offer move-in deals like a month of free rent, thanks to a construction boom
                  that created an apartment surplus in some parts of the United States. In cities like Phoenix and Houston, over half of
                  listings feature concessions — a clear signal of a renter-friendly market. However, in New York, Los Angeles, and Miami,
                  low vacancy and persistent demand mean landlords still hold the upper hand.
                </p>
                <p className="mt-2 text-xs text-slate-400 dark:text-slate-500">
                  Source: NPR, CNBC, HousingWire
                </p>
              </div>
            </div>
          </>
        )}

        {activeTab === "timeline" && (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Timeline */}
              <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700 p-4">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
                  Rental Market Timeline
                </h3>
                <div className="space-y-3">
                  {timelineEvents.map((event, idx) => (
                    <div key={idx} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-3 h-3 rounded-full bg-blue-500 dark:bg-blue-400 border-2 border-white dark:border-slate-900"></div>
                        {idx < timelineEvents.length - 1 && (
                          <div className="w-0.5 flex-1 bg-slate-200 dark:bg-slate-700"></div>
                        )}
                      </div>
                      <div className="pb-3">
                        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{event.date}</p>
                        <p className="text-sm text-slate-800 dark:text-slate-200">{event.event}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* News articles */}
              <div className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700 p-4">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
                  Related Coverage
                </h3>
                <div className="space-y-3">
                  {recentArticles.map((article, idx) => (
                    <a
                      key={idx}
                      href={article.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block p-3 rounded-lg border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group"
                    >
                      <p className="text-sm font-medium text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {article.title}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        {article.source} · {article.date}
                      </p>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
// good enough
// not sure why
// fix later

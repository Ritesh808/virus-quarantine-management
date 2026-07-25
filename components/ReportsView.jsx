import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, Legend } from "recharts";

export default function ReportsView({ stats }) {
  const recovered = stats?.recovered || 61;
  const deaths = stats?.deaths || 8;
  const mortalityRate = parseFloat(stats?.mortalityRate || "14.0");
  const recoveryRate = parseFloat(stats?.recoveryRate || "86.0");

  const pieData = [
    { name: "Recovered", value: recovered, color: "#10B981" },
    { name: "Deaths", value: deaths, color: "#64748B" },
    { name: "Active Quarantine", value: stats?.totalPatients || 74, color: "#1F7A7D" },
  ];

  // Sample historical trend data over 7 days
  const lineData = [
    { day: "Day 1", avgTemp: 101.4, recoveredCount: 5 },
    { day: "Day 2", avgTemp: 100.8, recoveredCount: 12 },
    { day: "Day 3", avgTemp: 99.7, recoveredCount: 22 },
    { day: "Day 4", avgTemp: 98.9, recoveredCount: 35 },
    { day: "Day 5", avgTemp: 98.5, recoveredCount: 48 },
    { day: "Day 6", avgTemp: 98.2, recoveredCount: 55 },
    { day: "Day 7", avgTemp: 98.1, recoveredCount: recovered },
  ];

  return (
    <div className="space-y-6">
      {/* Reports Header */}
      <div className="bg-gray-900 p-6 rounded-xl text-white shadow-md flex items-center justify-between">
        <div>
          <span className="text-xs uppercase tracking-wider font-bold bg-white/20 px-2.5 py-1 rounded">
            📊 Executive Analytics &amp; Quality Metrics
          </span>
          <h2 className="font-display font-bold text-2xl mt-2">Facility Performance Report</h2>
          <p className="text-xs text-gray-300 mt-1">
            Tracking facility performance against the 15% mortality rate limit and 85% recovery benchmark.
          </p>
        </div>
        <div className="flex space-x-3">
          <div
            className={`px-4 py-2 rounded-xl border text-center ${
              mortalityRate <= 15.0
                ? "bg-emerald-500/20 border-emerald-400 text-emerald-300"
                : "bg-rose-500/20 border-rose-400 text-rose-300"
            }`}
          >
            <span className="text-[11px] block">Mortality Status</span>
            <span className="font-bold text-sm">
              {mortalityRate <= 15.0 ? "✅ Under 15% Target" : "⚠️ Above 15% Target"}
            </span>
          </div>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white p-5 rounded-xl border border-line shadow-sm">
          <span className="text-xs text-gray-500 font-medium">Total Processed</span>
          <p className="font-display text-3xl font-bold text-gray-900 mt-1">
            {recovered + deaths + (stats?.totalPatients || 74)}
          </p>
          <span className="text-xs text-gray-400">All-time Admissions</span>
        </div>

        <div className="bg-white p-5 rounded-xl border border-emerald-200 bg-emerald-50/20 shadow-sm">
          <span className="text-xs text-emerald-700 font-medium">Recovered</span>
          <p className="font-display text-3xl font-bold text-emerald-700 mt-1">{recovered}</p>
          <span className="text-xs text-emerald-600 font-semibold">Discharged Cured</span>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-300 bg-slate-50 shadow-sm">
          <span className="text-xs text-slate-700 font-medium">Deaths</span>
          <p className="font-display text-3xl font-bold text-slate-800 mt-1">{deaths}</p>
          <span className="text-xs text-slate-500">Facility Mortality</span>
        </div>

        <div className="bg-white p-5 rounded-xl border border-teal-200 bg-teal-50/20 shadow-sm">
          <span className="text-xs text-teal-800 font-medium">Mortality Rate</span>
          <p className="font-display text-3xl font-bold text-teal font-mono mt-1">{mortalityRate}%</p>
          <span className="text-xs font-bold text-emerald-600">Benchmark: &le; 15.0%</span>
        </div>

        <div className="bg-white p-5 rounded-xl border border-purple-200 bg-purple-50/20 shadow-sm">
          <span className="text-xs text-purple-800 font-medium">Recovery Rate</span>
          <p className="font-display text-3xl font-bold text-purple-700 font-mono mt-1">{recoveryRate}%</p>
          <span className="text-xs font-bold text-purple-600">Benchmark: &ge; 85.0%</span>
        </div>
      </div>

      {/* Visual Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pie Chart */}
        <div className="bg-white p-6 rounded-xl border border-line shadow-sm">
          <h3 className="font-display font-bold text-base text-gray-900 mb-1">
            Patient Outcome Breakdown
          </h3>
          <p className="text-xs text-gray-500 mb-4">Distribution of Recovered vs. Deaths vs. Active</p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Line Chart */}
        <div className="bg-white p-6 rounded-xl border border-line shadow-sm">
          <h3 className="font-display font-bold text-base text-gray-900 mb-1">
            Facility Recovery &amp; Temp Trend
          </h3>
          <p className="text-xs text-gray-500 mb-4">Average daily patient temperature (°F) vs Recovered volume</p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineData}>
                <XAxis dataKey="day" stroke="#94A3B8" fontSize={12} />
                <YAxis yAxisId="left" domain={[97, 103]} stroke="#1F7A7D" fontSize={12} />
                <YAxis yAxisId="right" orientation="right" stroke="#10B981" fontSize={12} />
                <Tooltip />
                <Legend />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="avgTemp"
                  name="Avg Temp (°F)"
                  stroke="#1F7A7D"
                  strokeWidth={3}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="recoveredCount"
                  name="Cum. Recovered"
                  stroke="#10B981"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

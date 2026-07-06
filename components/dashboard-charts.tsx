"use client";

import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  LineChart,
  Line,
  Legend
} from "recharts";

const departmentData = [
  { name: "Radiology", rate: 92, target: 90 },
  { name: "Cardiology", rate: 96, target: 90 },
  { name: "Pediatrics", rate: 88, target: 90 },
  { name: "Dental", rate: 78, target: 90 },
  { name: "Billing & Finance", rate: 60, target: 90 }, // Compliance Risk!
];

const searchTrendData = [
  { date: "07/01", searches: 45, unresolved: 3 },
  { date: "07/02", searches: 52, unresolved: 5 },
  { date: "07/03", searches: 61, unresolved: 1 },
  { date: "07/04", searches: 38, unresolved: 0 },
  { date: "07/05", searches: 74, unresolved: 8 }, // Unresolved spiked!
  { date: "07/06", searches: 92, unresolved: 12 },
];

export default function DashboardCharts() {
  return (
    <div className="grid md:grid-cols-2 gap-6 w-full">
      {/* Chart 1: Department Compliance Rate */}
      <div className="bg-card border border-border p-6 rounded-2xl">
        <div>
          <h4 className="font-bold text-sm">Department Compliance Rates (%)</h4>
          <p className="text-xs text-muted mt-1">Target is 90% completion for mandatory courses</p>
        </div>

        <div className="h-64 w-full mt-6">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={departmentData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} />
              <YAxis domain={[0, 100]} stroke="#64748b" fontSize={10} tickLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #334155", borderRadius: "8px", color: "#f8fafc" }}
                itemStyle={{ fontSize: "12px" }}
                labelStyle={{ fontSize: "10px", color: "#94a3b8", fontWeight: "bold" }}
              />
              <Bar dataKey="rate" radius={[4, 4, 0, 0]}>
                {departmentData.map((entry, index) => {
                  // Color low compliance as warning/danger
                  const color = entry.rate < 70 ? "#ef4444" : entry.rate < 85 ? "#f59e0b" : "#0d9488";
                  return <Cell key={`cell-${index}`} fill={color} />;
                })}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Chart 2: Knowledge Search & Gaps Trend */}
      <div className="bg-card border border-border p-6 rounded-2xl">
        <div>
          <h4 className="font-bold text-sm">Search Activity & Unanswered Questions</h4>
          <p className="text-xs text-muted mt-1">High unanswered questions indicate knowledge gaps</p>
        </div>

        <div className="h-64 w-full mt-6">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={searchTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="date" stroke="#64748b" fontSize={10} tickLine={false} />
              <YAxis stroke="#64748b" fontSize={10} tickLine={false} />
              <Tooltip
                contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #334155", borderRadius: "8px", color: "#f8fafc" }}
                itemStyle={{ fontSize: "12px" }}
                labelStyle={{ fontSize: "10px", color: "#94a3b8", fontWeight: "bold" }}
              />
              <Legend wrapperStyle={{ fontSize: "10px", marginTop: "10px" }} />
              <Line type="monotone" dataKey="searches" name="Total Searches" stroke="#3b82f6" strokeWidth={2.5} activeDot={{ r: 6 }} />
              <Line type="monotone" dataKey="unresolved" name="Unanswered Queries" stroke="#ef4444" strokeWidth={2.5} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

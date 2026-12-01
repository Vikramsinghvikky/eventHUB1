import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { Users2, Award } from 'lucide-react';

const CustomBarTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const total = payload.reduce((sum, item) => sum + (item.value || 0), 0);
    return (
      <div className="bg-white p-3 rounded-xl shadow-snow-lg border border-[#E5E7EB] text-xs">
        <div className="font-bold text-[#111827] mb-1.5 flex items-center justify-between gap-3">
          <span>Dept: {label}</span>
          <span className="font-mono text-[#FF6B00]">{total} total</span>
        </div>
        <div className="space-y-1">
          {payload.map((entry, index) => (
            <div key={index} className="flex items-center justify-between gap-4 text-[#6B7280]">
              <span className="flex items-center gap-1.5">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: entry.color }}
                />
                {entry.name}:
              </span>
              <span className="font-bold text-[#111827] font-mono">
                {entry.value} teams
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return null;
};

export default function DepartmentParticipationChart({ data }) {
  return (
    <div className="bg-white rounded-2xl border border-[#E5E7EB] p-5 shadow-snow">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-base font-bold text-[#111827] tracking-tight">
            Department & Category Distribution
          </h3>
          <p className="text-xs text-[#6B7280] mt-0.5 font-medium">
            Cross-department team registrations across technical fest tracks
          </p>
        </div>
        <div className="w-8 h-8 rounded-xl bg-orange-50 text-[#FF6B00] flex items-center justify-center">
          <Users2 size={16} />
        </div>
      </div>

      {/* Stacked Bar Canvas */}
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
            <XAxis
              dataKey="department"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#9CA3AF', fontSize: 11, fontWeight: 600 }}
              dy={6}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#9CA3AF', fontSize: 11, fontWeight: 500 }}
              dx={-4}
            />
            <Tooltip content={<CustomBarTooltip />} />
            <Legend
              verticalAlign="top"
              align="right"
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ fontSize: 11, paddingBottom: 10, fontWeight: 500 }}
            />
            <Bar dataKey="Hackathons" stackId="a" fill="#FF6B00" radius={[0, 0, 0, 0]} />
            <Bar dataKey="Coding" stackId="a" fill="#3B82F6" radius={[0, 0, 0, 0]} />
            <Bar dataKey="CTF" stackId="a" fill="#10B981" radius={[0, 0, 0, 0]} />
            <Bar dataKey="Robotics" stackId="a" fill="#F59E0B" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Footer Info */}
      <div className="flex items-center justify-between pt-3 border-t border-[#F3F4F6] mt-2 text-xs text-[#6B7280]">
        <div className="flex items-center gap-1.5">
          <Award size={13} className="text-[#FF6B00]" />
          <span>Top Contributing Branch: <strong className="text-[#111827]">CSE & AIML (58%)</strong></span>
        </div>
        <span className="text-[11px] font-mono text-gray-500">6 Academic Branches</span>
      </div>
    </div>
  );
}

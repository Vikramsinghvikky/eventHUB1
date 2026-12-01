import React, { useState } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { TrendingUp, Calendar, Zap } from 'lucide-react';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 rounded-xl shadow-snow-lg border border-[#E5E7EB] text-xs">
        <div className="font-bold text-[#111827] mb-1.5 flex items-center gap-1.5">
          <Calendar size={13} className="text-[#FF6B00]" />
          {label}, 2026
        </div>
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-4 text-[#6B7280]">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#FF6B00]" />
              Registrations:
            </span>
            <span className="font-bold text-[#111827] font-mono">
              {payload[0]?.value} teams
            </span>
          </div>
          {payload[1] && (
            <div className="flex items-center justify-between gap-4 text-[#6B7280]">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                Gate Check-ins:
              </span>
              <span className="font-bold text-[#10B981] font-mono">
                {payload[1]?.value} scans
              </span>
            </div>
          )}
        </div>
      </div>
    );
  }
  return null;
};

export default function RegistrationTrendsChart({ data }) {
  const [timeframe, setTimeframe] = useState('7d');

  return (
    <div className="bg-white rounded-2xl border border-[#E5E7EB] p-5 shadow-snow">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base font-bold text-[#111827] tracking-tight">
              Event Registration Trends
            </h3>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#ECFDF5] text-[#065F46] border border-[#A7F3D0]/60">
              <TrendingUp size={11} /> +28.4%
            </span>
          </div>
          <p className="text-xs text-[#6B7280] mt-0.5 font-medium">
            Daily student team enrollments & turnstile check-in velocity
          </p>
        </div>

        {/* Timeframe selector pill */}
        <div className="flex items-center bg-[#F8F9FA] p-1 rounded-xl border border-[#E5E7EB] self-start sm:self-auto">
          {['7d', '14d', 'All'].map((t) => (
            <button
              key={t}
              onClick={() => setTimeframe(t)}
              className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
                timeframe === t
                  ? 'bg-white text-[#FF6B00] shadow-2xs font-bold'
                  : 'text-[#6B7280] hover:text-[#111827]'
              }`}
            >
              {t === '7d' ? 'Last 7 Days' : t === '14d' ? '14 Days' : 'Full Fest'}
            </button>
          ))}
        </div>
      </div>

      {/* Chart Canvas */}
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <defs>
              {/* Energetic Orange Gradient Fill (#FF6B00) */}
              <linearGradient id="colorRegistrations" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#FF6B00" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#FF6B00" stopOpacity={0.0} />
              </linearGradient>
              {/* Emerald Green Gradient for Gate Check-Ins */}
              <linearGradient id="colorCheckIns" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10B981" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#10B981" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
            <XAxis
              dataKey="date"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#9CA3AF', fontSize: 11, fontWeight: 500 }}
              dy={6}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#9CA3AF', fontSize: 11, fontWeight: 500 }}
              dx={-4}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="registrations"
              stroke="#FF6B00"
              strokeWidth={2.5}
              fillOpacity={1}
              fill="url(#colorRegistrations)"
              activeDot={{ r: 6, fill: '#FF6B00', stroke: '#FFFFFF', strokeWidth: 2 }}
            />
            <Area
              type="monotone"
              dataKey="checkIns"
              stroke="#10B981"
              strokeWidth={2}
              strokeDasharray="4 4"
              fillOpacity={1}
              fill="url(#colorCheckIns)"
              activeDot={{ r: 5, fill: '#10B981', stroke: '#FFFFFF', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Legend Meta */}
      <div className="flex items-center justify-between pt-3 border-t border-[#F3F4F6] mt-2 text-xs text-[#6B7280]">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-1 bg-[#FF6B00] rounded-full" />
            <span className="font-medium text-[#111827]">Registered Teams</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-1 bg-[#10B981] rounded-full" />
            <span className="font-medium text-[#111827]">Gate Turnstile Scans</span>
          </div>
        </div>
        <div className="font-mono text-[11px] text-[#FF6B00] font-semibold">
          Redis Synced: 2.1ms
        </div>
      </div>
    </div>
  );
}

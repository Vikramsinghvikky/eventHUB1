import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function StatCard({
  title,
  value,
  subValue,
  icon: Icon,
  iconBg = 'bg-[#FFF7ED]',
  iconColor = 'text-[#FF6B00]',
  trend,
  trendType = 'up',
  tag,
  tagColor = 'bg-gray-100 text-gray-700',
  latency
}) {
  return (
    <div className="bg-white rounded-2xl border border-[#E5E7EB] p-5 shadow-snow hover:shadow-snow-md transition-all duration-200 group">
      {/* Top Row: Title + Icon */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="text-xs font-semibold text-[#6B7280] tracking-wide uppercase">
          {title}
        </span>
        <div className={`w-10 h-10 rounded-xl ${iconBg} ${iconColor} flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-105`}>
          <Icon size={20} />
        </div>
      </div>

      {/* Main Metric Value */}
      <div className="flex items-baseline gap-2 mb-2">
        <span className="text-3xl font-extrabold text-[#111827] tracking-tight">
          {value}
        </span>
        {trend && (
          <span
            className={`inline-flex items-center text-xs font-bold ${
              trendType === 'up' ? 'text-[#10B981]' : 'text-[#EF4444]'
            }`}
          >
            {trendType === 'up' ? (
              <ArrowUpRight size={14} className="mr-0.5" />
            ) : (
              <ArrowDownRight size={14} className="mr-0.5" />
            )}
            {trend}
          </span>
        )}
      </div>

      {/* Footer Sub-stats & Tags */}
      <div className="flex items-center justify-between text-xs pt-1 border-t border-[#F3F4F6] mt-3">
        <span className="text-[#6B7280] font-medium truncate">
          {subValue}
        </span>

        {latency && (
          <span className="font-mono text-[10px] text-[#10B981] font-semibold bg-[#ECFDF5] px-1.5 py-0.5 rounded-md border border-[#A7F3D0]/60">
            {latency}
          </span>
        )}

        {tag && !latency && (
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${tagColor}`}>
            {tag}
          </span>
        )}
      </div>
    </div>
  );
}

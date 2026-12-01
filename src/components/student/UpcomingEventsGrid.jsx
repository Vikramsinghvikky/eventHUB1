import React, { useState } from 'react';
import {
  Calendar,
  MapPin,
  Users,
  IndianRupee,
  Sparkles,
  ArrowRight,
  Filter,
  CheckCircle2,
  Clock
} from 'lucide-react';
import StatusBadge from '../common/StatusBadge';

export default function UpcomingEventsGrid({
  events,
  onRegisterTeam,
  onOpenRagChat
}) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDept, setSelectedDept] = useState('All');

  const categories = ['All', 'Hackathon', 'Coding', 'Robotics', 'Cybersecurity', 'Entrepreneurship'];
  const departments = ['All', 'AIML', 'CSE', 'ISE', 'ECE'];

  const filteredEvents = events.filter((evt) => {
    const matchesCat = selectedCategory === 'All' || evt.category === selectedCategory;
    const matchesDept = selectedDept === 'All' || evt.department === selectedDept;
    return matchesCat && matchesDept;
  });

  return (
    <div className="space-y-6">
      {/* Filter and Controls Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-[#E5E7EB] shadow-snow">
        <div>
          <h2 className="text-base font-bold text-[#111827]">
            Campus Events & Competitions
          </h2>
          <p className="text-xs text-[#6B7280]">
            Browse official tech fest events, review rulebooks, and register your team
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Category Filter */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="text-xs font-semibold px-3 py-1.5 bg-[#F8F9FA] rounded-xl border border-[#E5E7EB] text-[#111827] focus:outline-none focus:border-[#FF6B00]"
          >
            {categories.map((c) => (
              <option key={c} value={c}>{c === 'All' ? 'All Categories' : c}</option>
            ))}
          </select>

          {/* Department Filter */}
          <select
            value={selectedDept}
            onChange={(e) => setSelectedDept(e.target.value)}
            className="text-xs font-semibold px-3 py-1.5 bg-[#F8F9FA] rounded-xl border border-[#E5E7EB] text-[#111827] focus:outline-none focus:border-[#FF6B00]"
          >
            {departments.map((d) => (
              <option key={d} value={d}>{d === 'All' ? 'All Departments' : `Dept: ${d}`}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Grid of Event Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEvents.map((evt) => {
          const formattedDate = new Date(evt.startDate).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
          });

          return (
            <div
              key={evt.id}
              className="bg-white rounded-2xl border border-[#E5E7EB] p-5 shadow-snow hover:shadow-snow-md transition-all duration-200 flex flex-col justify-between group"
            >
              <div>
                {/* Top Meta: Dept & Status */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-[#FFF7ED] text-[#FF6B00] border border-[#FFEDD5]">
                    {evt.department} • {evt.category}
                  </span>
                  <StatusBadge status={evt.status} size="xs" />
                </div>

                {/* Title & Description */}
                <h3 className="text-base font-bold text-[#111827] group-hover:text-[#FF6B00] transition-colors leading-snug line-clamp-1">
                  {evt.title}
                </h3>
                <p className="text-xs text-[#6B7280] mt-1.5 line-clamp-2 leading-relaxed">
                  {evt.description}
                </p>

                {/* Key Spec Grid */}
                <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-[#F3F4F6] text-xs">
                  <div className="flex items-center gap-1.5 text-[#6B7280]">
                    <MapPin size={13} className="text-[#FF6B00] flex-shrink-0" />
                    <span className="truncate">{evt.venue}</span>
                  </div>

                  <div className="flex items-center gap-1.5 text-[#6B7280]">
                    <Calendar size={13} className="text-[#FF6B00] flex-shrink-0" />
                    <span>{formattedDate}</span>
                  </div>

                  <div className="flex items-center gap-1.5 text-[#6B7280]">
                    <Users size={13} className="text-[#FF6B00] flex-shrink-0" />
                    <span>{evt.minParticipants || 2} - {evt.maxParticipants} Members</span>
                  </div>

                  <div className="flex items-center gap-1.5 text-[#111827] font-semibold">
                    <IndianRupee size={13} className="text-[#10B981] flex-shrink-0" />
                    <span>{evt.registrationFee === 0 ? 'Free Entry' : `₹${evt.registrationFee} / Team`}</span>
                  </div>
                </div>

                {/* Qdrant AI Rulebook Indicator */}
                {evt.qdrantIndexed && (
                  <div className="mt-3 flex items-center justify-between px-2.5 py-1 rounded-lg bg-[#F8F9FA] border border-[#E5E7EB] text-[10px]">
                    <span className="flex items-center gap-1 text-[#6B7280]">
                      <Sparkles size={11} className="text-[#FF6B00]" />
                      Qdrant Rulebook Vectorized
                    </span>
                    <span className="font-mono text-[#10B981] font-bold">Ready</span>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="pt-4 mt-4 border-t border-[#F3F4F6] flex items-center gap-2">
                <button
                  onClick={() => onRegisterTeam(evt)}
                  className="flex-1 py-2 px-3 rounded-xl bg-[#FF6B00] hover:bg-[#E65100] text-white text-xs font-bold transition-all shadow-orange-glow flex items-center justify-center gap-1.5"
                >
                  <span>Register Team</span>
                  <ArrowRight size={14} />
                </button>

                <button
                  onClick={() => onOpenRagChat(evt)}
                  className="py-2 px-3 rounded-xl border border-[#E5E7EB] hover:border-orange-200 hover:bg-[#FFF7ED] text-[#6B7280] hover:text-[#FF6B00] text-xs font-semibold transition-all flex items-center gap-1"
                  title="Ask Rulebook Assistant"
                >
                  <Sparkles size={13} className="text-[#FF6B00]" />
                  <span className="hidden sm:inline">Ask AI</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

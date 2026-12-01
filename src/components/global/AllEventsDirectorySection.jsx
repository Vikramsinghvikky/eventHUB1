import React, { useState } from 'react';
import {
  Calendar,
  MapPin,
  Users,
  IndianRupee,
  Sparkles,
  ArrowRight,
  Filter,
  Sliders,
  CheckCircle2,
  Clock,
  Layers,
  Settings
} from 'lucide-react';
import StatusBadge from '../common/StatusBadge';

export default function AllEventsDirectorySection({
  events,
  activeRole,
  onRegisterTeam,
  onManageEvent,
  onOpenRagChat
}) {
  const [selectedCategory, setSelectedCategory] = useState('All Events');
  const [selectedStatus, setSelectedStatus] = useState('Upcoming');

  const categories = ['All Events', 'Hackathons', 'Workshops', 'Cultural', 'Sports'];
  const statuses = ['Upcoming', 'Ongoing', 'Recent'];

  // Filter logic (clean category and status filtering without search input)
  const filteredEvents = events.filter((evt) => {
    const matchesCategory =
      selectedCategory === 'All Events' || evt.category.toLowerCase() === selectedCategory.toLowerCase();

    const matchesStatus =
      selectedStatus === 'Upcoming'
        ? evt.status === 'Upcoming'
        : selectedStatus === 'Ongoing'
        ? evt.status === 'Ongoing'
        : true;

    return matchesCategory && matchesStatus;
  });

  return (
    <section id="events-section" className="py-12 sm:py-16 bg-[#F8F9FA] border-t border-[#E5E7EB] w-full max-w-[100vw] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#FF6B00] mb-1">
              Live College Calendar
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#111827] tracking-tight">
              All Campus Events Directory
            </h2>
            <p className="text-xs sm:text-sm text-[#6B7280] mt-1 font-medium">
              Explore hackathons, workshops, cultural nights, and sports meets across all JNNCE departments
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-[#6B7280]">
              Showing <strong className="text-[#111827]">{filteredEvents.length}</strong> events
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              Live API :8000
            </span>
          </div>
        </div>

        {/* Clean Filter Header Without Search Bar */}
        <div className="bg-white p-3 sm:p-4 rounded-2xl border border-[#E5E7EB] shadow-snow flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs font-semibold px-3.5 py-1.5 rounded-xl transition-all whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-[#111827] text-white shadow-2xs font-bold'
                    : 'bg-[#F8F9FA] text-[#6B7280] hover:text-[#111827] border border-[#E5E7EB]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Status Tabs */}
          <div className="flex items-center gap-1.5 self-start sm:self-auto bg-[#F8F9FA] p-1 rounded-xl border border-[#E5E7EB]">
            {statuses.map((stat) => (
              <button
                key={stat}
                onClick={() => setSelectedStatus(stat)}
                className={`text-[11px] font-bold px-3 py-1 rounded-lg transition-all ${
                  selectedStatus === stat
                    ? 'bg-white text-[#FF6B00] shadow-snow border border-[#E5E7EB]'
                    : 'text-[#6B7280] hover:text-[#111827]'
                }`}
              >
                {stat}
              </button>
            ))}
          </div>
        </div>

        {/* Event Cards 3-Column Grid */}
        {filteredEvents.length > 0 ? (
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
                  className="bg-white rounded-2xl border border-[#E5E7EB] p-5 shadow-snow hover:shadow-snow-md hover:border-[#FF6B00]/40 transition-all flex flex-col justify-between group"
                >
                  <div>
                    {/* Top Row: Department Badge + Status */}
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

                    {/* Meta Spec Grid */}
                    <div className="grid grid-cols-2 gap-2.5 mt-4 pt-3 border-t border-[#F3F4F6] text-xs">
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
                        <span>{evt.minParticipants || 2}-{evt.maxParticipants} Members</span>
                      </div>

                      <div className="flex items-center gap-1.5 text-[#111827] font-semibold">
                        <IndianRupee size={13} className="text-[#10B981] flex-shrink-0" />
                        <span>{evt.registrationFee === 0 ? 'Free Entry' : `₹${evt.registrationFee} / Team`}</span>
                      </div>
                    </div>

                    {/* Qdrant AI Vectorized Rulebook Indicator */}
                    {evt.qdrantIndexed && (
                      <div className="mt-3 flex items-center justify-between px-2.5 py-1 rounded-lg bg-[#F8F9FA] border border-[#E5E7EB] text-[10px]">
                        <span className="flex items-center gap-1 text-[#6B7280]">
                          <Sparkles size={11} className="text-[#FF6B00]" />
                          Qdrant Rulebook Synced
                        </span>
                        <span className="font-mono text-[#10B981] font-bold">Ready</span>
                      </div>
                    )}
                  </div>

                  {/* Role-Aware Action Buttons */}
                  <div className="pt-4 mt-4 border-t border-[#F3F4F6] flex items-center gap-2">
                    {activeRole === 'student' ? (
                      /* Student Action: "Register Team" */
                      <button
                        onClick={() => onRegisterTeam(evt)}
                        className="flex-1 py-2 px-3 rounded-xl bg-[#FF6B00] hover:bg-[#E65100] text-white text-xs font-bold transition-all shadow-orange-glow flex items-center justify-center gap-1.5"
                      >
                        <span>Register Team</span>
                        <ArrowRight size={14} />
                      </button>
                    ) : (
                      /* Faculty Action: "Manage Event" */
                      <button
                        onClick={() => onManageEvent(evt)}
                        className="flex-1 py-2 px-3 rounded-xl bg-[#111827] hover:bg-black text-white text-xs font-bold transition-all shadow-snow flex items-center justify-center gap-1.5"
                      >
                        <Settings size={13} className="text-[#FF6B00]" />
                        <span>Manage & Vectorize</span>
                      </button>
                    )}

                    {/* Ask AI Assistant Shortcut */}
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
        ) : (
          <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-[#E5E7EB] p-6 space-y-3">
            <Calendar size={32} className="mx-auto text-[#9CA3AF]" />
            <h3 className="text-sm font-bold text-[#111827]">No events found matching your filter</h3>
            <p className="text-xs text-[#6B7280]">Try selecting "All Events" or switching status tab.</p>
            <button
              onClick={() => {
                setSelectedCategory('All Events');
                setSelectedStatus('Upcoming');
              }}
              className="px-4 py-1.5 rounded-xl bg-[#FFF7ED] text-[#FF6B00] border border-[#FFEDD5] text-xs font-bold"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

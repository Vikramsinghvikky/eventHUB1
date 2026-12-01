import React from 'react';
import {
  Check,
  Sparkles,
  Zap,
  ShieldCheck,
  Building2,
  Users,
  Award,
  ArrowRight
} from 'lucide-react';

export default function SubscriptionPlansSection({
  activeRole,
  onSelectPlan,
  onToggleRole
}) {
  return (
    <section id="subscriptions-section" className="py-14 sm:py-20 bg-white border-t border-[#E5E7EB] w-full max-w-[100vw] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header (Bold centered mixed-tone typography) */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF7ED] text-[#FF6B00] border border-[#FFEDD5] text-xs font-bold uppercase tracking-wider">
            <Sparkles size={13} />
            <span>Transparent Campus Pricing</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-[#111827] tracking-tight">
            Start <span className="text-[#FF6B00]">free</span>.{' '}
            <span className="text-[#9CA3AF] font-bold">14 days</span> on us.
          </h2>

          <p className="text-sm sm:text-base text-[#6B7280] font-medium max-w-xl mx-auto">
            Choose the EventHub plan that fits your campus club or department.
          </p>
        </div>

        {/* PRICING CARDS LAYOUT (Role-Based Visibility) */}
        {activeRole === 'student' ? (
          /* WHEN STUDENT VIEW IS ACTIVE: SHOWS BOTH CARDS SIDE-BY-SIDE */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto items-stretch">
            {/* Card 1: Student Basic (₹0 / month) */}
            <div className="bg-[#F8F9FA] rounded-3xl border border-[#E5E7EB] p-8 flex flex-col justify-between shadow-snow hover:shadow-snow-md transition-all">
              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#6B7280]">
                      Student Basic
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gray-200 text-gray-700">
                      Free Forever
                    </span>
                  </div>

                  <div className="flex items-baseline gap-1 mt-2">
                    <span className="text-4xl sm:text-5xl font-black text-[#111827] tracking-tight">
                      ₹0
                    </span>
                    <span className="text-xs font-semibold text-[#6B7280]">
                      / month
                    </span>
                  </div>

                  <p className="text-xs text-[#6B7280] mt-2 font-medium">
                    For individual participants.
                  </p>
                </div>

                {/* Full-width dark/orange pill button "Get Started Free" */}
                <button
                  onClick={() => onSelectPlan('student-basic')}
                  className="w-full py-3 px-4 rounded-xl bg-[#111827] hover:bg-black text-white text-xs font-bold transition-all shadow-snow flex items-center justify-center gap-2 group"
                >
                  <span>Get Started Free</span>
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </button>

                {/* Features Checkmarks */}
                <div className="space-y-3.5 pt-4 border-t border-[#E5E7EB] text-xs">
                  <div className="flex items-start gap-2.5 text-[#4B5563]">
                    <div className="w-4 h-4 rounded-full bg-[#ECFDF5] text-[#10B981] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check size={11} strokeWidth={3} />
                    </div>
                    <span>Register for unlimited campus events</span>
                  </div>

                  <div className="flex items-start gap-2.5 text-[#4B5563]">
                    <div className="w-4 h-4 rounded-full bg-[#ECFDF5] text-[#10B981] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check size={11} strokeWidth={3} />
                    </div>
                    <span>24/7 AI Rulebook Chatbot access</span>
                  </div>

                  <div className="flex items-start gap-2.5 text-[#4B5563]">
                    <div className="w-4 h-4 rounded-full bg-[#ECFDF5] text-[#10B981] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check size={11} strokeWidth={3} />
                    </div>
                    <span>Instant QR Entry & Food Passes</span>
                  </div>

                  <div className="flex items-start gap-2.5 text-[#4B5563]">
                    <div className="w-4 h-4 rounded-full bg-[#ECFDF5] text-[#10B981] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check size={11} strokeWidth={3} />
                    </div>
                    <span>Digital Participation Certificates</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-[#E5E7EB] text-[11px] text-[#9CA3AF] text-center">
                Instant access with your campus ID
              </div>
            </div>

            {/* Card 2: Club / Organizer Pro (₹499 / month) */}
            <div className="bg-white rounded-3xl border-2 border-[#FF6B00] p-8 flex flex-col justify-between shadow-snow-lg relative hover:shadow-orange-glow/20 transition-all">
              {/* Highlight Badge */}
              <div className="absolute -top-3 right-6 bg-[#FF6B00] text-white text-[10px] font-black uppercase tracking-wider px-3 py-0.5 rounded-full shadow-orange-glow">
                Most Popular for Clubs
              </div>

              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#FF6B00]">
                      Club / Organizer Pro
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FFF7ED] text-[#FF6B00] border border-[#FFEDD5]">
                      14-Day Free Trial
                    </span>
                  </div>

                  <div className="flex items-baseline gap-1 mt-2">
                    <span className="text-4xl sm:text-5xl font-black text-[#111827] tracking-tight">
                      ₹499
                    </span>
                    <span className="text-xs font-semibold text-[#6B7280]">
                      / month
                    </span>
                  </div>

                  <p className="text-xs text-[#6B7280] mt-2 font-medium">
                    For student clubs & fest committees.
                  </p>
                </div>

                {/* Full-width #FF6B00 pill button "Try free for 14 days" */}
                <button
                  onClick={() => onSelectPlan('club-pro')}
                  className="w-full py-3 px-4 rounded-xl bg-[#FF6B00] hover:bg-[#E65100] text-white text-xs font-bold transition-all shadow-orange-glow flex items-center justify-center gap-2 group"
                >
                  <span>Try free for 14 days</span>
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </button>

                {/* Features Checkmarks */}
                <div className="space-y-3.5 pt-4 border-t border-[#F3F4F6] text-xs">
                  <div className="flex items-start gap-2.5 text-[#111827] font-medium">
                    <div className="w-4 h-4 rounded-full bg-[#FFF7ED] text-[#FF6B00] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check size={11} strokeWidth={3} />
                    </div>
                    <span>Everything in Basic</span>
                  </div>

                  <div className="flex items-start gap-2.5 text-[#111827] font-medium">
                    <div className="w-4 h-4 rounded-full bg-[#FFF7ED] text-[#FF6B00] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check size={11} strokeWidth={3} />
                    </div>
                    <span>Host up to 10 events/month</span>
                  </div>

                  <div className="flex items-start gap-2.5 text-[#111827] font-medium">
                    <div className="w-4 h-4 rounded-full bg-[#FFF7ED] text-[#FF6B00] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check size={11} strokeWidth={3} />
                    </div>
                    <span>Sub-3ms Redis Gate & Food QR Scanner</span>
                  </div>

                  <div className="flex items-start gap-2.5 text-[#111827] font-medium">
                    <div className="w-4 h-4 rounded-full bg-[#FFF7ED] text-[#FF6B00] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check size={11} strokeWidth={3} />
                    </div>
                    <span>Automated Team & UPI Verification</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-[#F3F4F6] text-[11px] text-[#6B7280] text-center">
                Cancel anytime during the 14-day trial with 1-click
              </div>
            </div>
          </div>
        ) : (
          /* WHEN FACULTY VIEW IS ACTIVE: RENDER ONLY 1 WIDE, CENTERED INSTITUTIONAL CARD */
          <div className="max-w-2xl mx-auto animate-in fade-in-50">
            <div className="bg-gradient-to-b from-white to-[#FFF7ED]/35 rounded-3xl border-2 border-orange-300 p-8 sm:p-10 shadow-snow-xl space-y-8 relative">
              <div className="absolute -top-3.5 right-8 bg-[#FF6B00] text-white text-[11px] font-black uppercase tracking-wider px-3.5 py-1 rounded-full shadow-orange-glow flex items-center gap-1.5">
                <Building2 size={13} />
                <span>JNNCE Institutional License</span>
              </div>

              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#FF6B00] mb-2 flex items-center gap-1.5">
                  <ShieldCheck size={15} />
                  <span>College-Wide Administration</span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mt-2">
                  <h3 className="text-3xl sm:text-4xl font-black text-[#111827] tracking-tight">
                    Faculty & Department Enterprise
                  </h3>
                  <div className="text-xs font-bold text-[#10B981] bg-[#ECFDF5] px-3 py-1 rounded-xl border border-[#A7F3D0]">
                    Institutional License
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#6B7280] mt-2 font-medium">
                  For official department fests & college-wide administration.
                </p>
              </div>

              {/* Full-width #FF6B00 pill button "Activate Faculty Portal" */}
              <button
                onClick={() => onSelectPlan('faculty-enterprise')}
                className="w-full py-3.5 px-6 rounded-2xl bg-[#FF6B00] hover:bg-[#E65100] text-white text-sm font-extrabold transition-all shadow-orange-glow flex items-center justify-center gap-2 group"
              >
                <span>Activate Faculty Portal</span>
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </button>

              {/* Features List */}
              <div className="pt-6 border-t border-orange-200/60 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="flex items-start gap-2.5 text-[#111827] font-semibold">
                  <div className="w-5 h-5 rounded-full bg-[#FF6B00] text-white flex items-center justify-center flex-shrink-0 mt-0.5 shadow-2xs">
                    <Check size={12} strokeWidth={3} />
                  </div>
                  <span>Unlimited official college events</span>
                </div>

                <div className="flex items-start gap-2.5 text-[#111827] font-semibold">
                  <div className="w-5 h-5 rounded-full bg-[#FF6B00] text-white flex items-center justify-center flex-shrink-0 mt-0.5 shadow-2xs">
                    <Check size={12} strokeWidth={3} />
                  </div>
                  <span>Qdrant Cloud PDF Rulebook Vectorization</span>
                </div>

                <div className="flex items-start gap-2.5 text-[#111827] font-semibold">
                  <div className="w-5 h-5 rounded-full bg-[#FF6B00] text-white flex items-center justify-center flex-shrink-0 mt-0.5 shadow-2xs">
                    <Check size={12} strokeWidth={3} />
                  </div>
                  <span>LangGraph AI Budget & Attendance Co-Pilot</span>
                </div>

                <div className="flex items-start gap-2.5 text-[#111827] font-semibold">
                  <div className="w-5 h-5 rounded-full bg-[#FF6B00] text-white flex items-center justify-center flex-shrink-0 mt-0.5 shadow-2xs">
                    <Check size={12} strokeWidth={3} />
                  </div>
                  <span>Unlimited Student Coordinator Invites</span>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E5E7EB] text-center text-xs text-[#6B7280]">
                Pre-authorized for Dean, HODs, and Fest Conveners via college LDAP / SSO.
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

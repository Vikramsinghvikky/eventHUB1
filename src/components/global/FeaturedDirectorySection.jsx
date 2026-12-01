import React from 'react';
import {
  Sparkles,
  Zap,
  Cpu,
  Layers,
  ArrowRight,
  ExternalLink,
  Shield,
  FileText,
  HelpCircle,
  Mail,
  GraduationCap
} from 'lucide-react';

export default function FeaturedDirectorySection({
  onLaunchPortal,
  onNavigateSection
}) {
  const poweredBadges = [
    { label: 'Qdrant AI', icon: Sparkles, color: 'text-indigo-600 bg-indigo-50 border-indigo-200' },
    { label: 'Redis Fast-Scan', icon: Zap, color: 'text-red-600 bg-red-50 border-red-200' },
    { label: 'LangGraph Agent', icon: Cpu, color: 'text-orange-600 bg-orange-50 border-orange-200' },
    { label: 'JNNCE Campus', icon: GraduationCap, color: 'text-blue-600 bg-blue-50 border-blue-200' },
    { label: 'AIML Forum', icon: Layers, color: 'text-emerald-600 bg-emerald-50 border-emerald-200' },
    { label: '+5', isCount: true, color: 'text-gray-700 bg-gray-100 border-gray-200' },
  ];

  return (
    <section id="directory-section" className="py-12 sm:py-16 bg-[#F8F9FA] border-t border-[#E5E7EB] w-full max-w-[100vw] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top "Powered By" Strip (Clean horizontal row of rounded pill badges) */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-white border border-[#E5E7EB] shadow-snow">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#9CA3AF]">
              Powered by:
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2.5">
            {poweredBadges.map((b, i) => {
              const Icon = b.icon;
              return (
                <div
                  key={i}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border shadow-2xs ${b.color}`}
                >
                  {Icon && <Icon size={12} className="flex-shrink-0" />}
                  <span>{b.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4-Column Navigation Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pt-4">
          {/* Column 1: Brand Info (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#FF6B00] flex items-center justify-center text-white shadow-orange-glow flex-shrink-0">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-lg tracking-tight text-[#111827]">
                  Event<span className="text-[#FF6B00]">Hub</span>
                </span>
                <span className="text-[11px] text-[#6B7280] font-medium leading-none">
                  Fest Operating System
                </span>
              </div>
            </div>

            <p className="text-xs text-[#6B7280] leading-relaxed max-w-sm">
              100% stress-free college event management powered by AI.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center gap-3">
              {/* Dark Pill "Launch Portal" Button */}
              <button
                onClick={onLaunchPortal}
                className="px-4 py-2 rounded-xl bg-[#111827] hover:bg-black text-white text-xs font-bold transition-all shadow-snow flex items-center gap-1.5 group"
              >
                <span>Launch Portal</span>
                <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
              </button>

              <span className="text-[11px] font-mono text-[#9CA3AF] px-2.5 py-1 rounded-md bg-white border border-[#E5E7EB]">
                v2.6 • Web & Mobile Ready
              </span>
            </div>
          </div>

          {/* Column 2: Platform (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#111827]">
              Platform
            </h4>
            <ul className="space-y-2 text-xs text-[#6B7280]">
              <li>
                <button onClick={() => onNavigateSection('events-section')} className="hover:text-[#FF6B00] transition-colors">
                  Upcoming Events
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('workflow-section')} className="hover:text-[#FF6B00] transition-colors">
                  AI RAG Chatbot
                </button>
              </li>
              <li>
                <button onClick={onLaunchPortal} className="hover:text-[#FF6B00] transition-colors">
                  Gate QR Scanner
                </button>
              </li>
              <li>
                <button onClick={onLaunchPortal} className="hover:text-[#FF6B00] transition-colors">
                  Food Pass Validator
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('events-section')} className="hover:text-[#FF6B00] transition-colors">
                  Team Registration
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('subscriptions-section')} className="hover:text-[#FF6B00] transition-colors">
                  Pricing
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Resources (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#111827]">
              Resources
            </h4>
            <ul className="space-y-2 text-xs text-[#6B7280]">
              <li className="flex items-center gap-1 hover:text-[#FF6B00] cursor-pointer">
                <span>API Documentation</span>
                <ExternalLink size={11} className="opacity-60" />
              </li>
              <li className="flex items-center gap-1 hover:text-[#FF6B00] cursor-pointer">
                <span>Postman Guide</span>
                <ExternalLink size={11} className="opacity-60" />
              </li>
              <li>
                <span className="hover:text-[#FF6B00] cursor-pointer">Rulebook Templates</span>
              </li>
              <li>
                <span className="hover:text-[#FF6B00] cursor-pointer">Coordinator Handbook</span>
              </li>
              <li>
                <span className="hover:text-[#FF6B00] cursor-pointer">FAQ</span>
              </li>
              <li>
                <span className="hover:text-[#FF6B00] cursor-pointer">Support</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Roles & Legal (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#111827]">
              Roles & Legal
            </h4>
            <ul className="space-y-2 text-xs text-[#6B7280]">
              <li>
                <button onClick={onLaunchPortal} className="hover:text-[#FF6B00] transition-colors">
                  Student Portal
                </button>
              </li>
              <li>
                <button onClick={onLaunchPortal} className="hover:text-[#FF6B00] transition-colors">
                  Faculty Portal
                </button>
              </li>
              <li>
                <button onClick={onLaunchPortal} className="hover:text-[#FF6B00] transition-colors">
                  Coordinator Onboarding
                </button>
              </li>
              <li>
                <span className="hover:text-[#FF6B00] cursor-pointer">Privacy Policy</span>
              </li>
              <li>
                <span className="hover:text-[#FF6B00] cursor-pointer">Terms of Use</span>
              </li>
              <li>
                <span className="hover:text-[#FF6B00] cursor-pointer">Contact Us</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

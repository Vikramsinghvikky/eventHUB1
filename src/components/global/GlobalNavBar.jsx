import React, { useState } from 'react';
import DayNightToggle from '../common/DayNightToggle';
import { useTheme } from '../../context/ThemeContext';
import {
  Calendar,
  Layers,
  Sparkles,
  BookOpen,
  ArrowRight,
  Menu,
  X,
  Shield,
  GraduationCap,
  LayoutDashboard,
  Workflow,
  Zap
} from 'lucide-react';

export default function GlobalNavBar({
  activeRole,
  onRoleChange,
  onOpenAuthModal,
  onNavigateSection,
  onOpenDashboard,
  currentPage,
  onTriggerLoader
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isDark, setTheme } = useTheme();

  const navLinks = [
    { id: 'events-section', label: 'Events' },
    { id: 'workflow-section', label: 'Workflow' },
    { id: 'subscriptions-section', label: 'Subscriptions' },
    { id: 'directory-section', label: 'Resources' },
  ];

  const handleLinkClick = (id) => {
    setMobileMenuOpen(false);
    onNavigateSection(id);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-[#E5E7EB] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: EventHub Logo Badge + Navigation Links */}
        <div className="flex items-center gap-8">
          <div
            onClick={() => onNavigateSection('top')}
            className="flex items-center gap-3 cursor-pointer group select-none"
          >
            {/* Vibrant Orange EventHub Logo Badge */}
            <div className="w-10 h-10 rounded-xl bg-[#FF6B00] flex items-center justify-center text-white shadow-orange-glow flex-shrink-0 transition-transform group-hover:scale-105">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-lg tracking-tight text-[#111827]">
                  Event<span className="text-[#FF6B00]">Hub</span>
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.2 rounded bg-[#FFF7ED] text-[#FF6B00] border border-[#FFEDD5]">
                  Global
                </span>
              </div>
            </div>
          </div>

          {/* Clean Desktop Nav Links (Events, Workflow, Subscriptions, Resources) */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className="text-xs font-semibold text-[#6B7280] hover:text-[#111827] transition-colors"
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Right: Day/Night Toggle + Role Preview Toggle + Auth Buttons */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Interactive Day/Night Theme Toggle */}
          <DayNightToggle
            size="sm"
            isNight={isDark}
            onChange={(_, nextNight) => setTheme(nextNight ? 'dark' : 'light')}
            className="hidden sm:inline-block"
          />

          {/* Interactive Trigger for the ID Card Break Loader Animation */}
          {onTriggerLoader && (
            <button
              onClick={onTriggerLoader}
              className="hidden xl:inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold text-[#FF6B00] bg-[#FFF7ED] hover:bg-[#FFEDD5] border border-[#FFEDD5] rounded-xl transition-all shadow-2xs"
              title="Test ID Card Crack & Break-Open Loader"
            >
              <Zap size={12} className="fill-current" />
              <span>ID Card Loader</span>
            </button>
          )}

          {/* Role Preview Toggle (Desktop: Full Pills, Mobile: Compact Icons) */}
          <div className="bg-[#F8F9FA] p-1 rounded-xl border border-[#E5E7EB] flex items-center shadow-snow">
            <button
              onClick={() => onRoleChange('student')}
              className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeRole === 'student'
                  ? 'bg-white text-[#FF6B00] shadow-snow border border-[#E5E7EB]'
                  : 'text-[#6B7280] hover:text-[#111827]'
              }`}
              title="Preview Student View"
            >
              <GraduationCap size={13} />
              <span className="hidden sm:inline">Student</span>
            </button>
            <button
              onClick={() => onRoleChange('faculty')}
              className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeRole === 'faculty'
                  ? 'bg-white text-[#FF6B00] shadow-snow border border-[#E5E7EB]'
                  : 'text-[#6B7280] hover:text-[#111827]'
              }`}
              title="Preview Faculty View"
            >
              <Shield size={13} />
              <span className="hidden sm:inline">Faculty</span>
            </button>
          </div>

          {/* Option to Open Dashboard */}
          {onOpenDashboard && (
            <button
              onClick={onOpenDashboard}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all bg-[#111827] hover:bg-black text-white shadow-snow cursor-pointer"
              title="Open Operations Dashboard"
            >
              <LayoutDashboard size={13} className="text-[#FF6B00]" />
              <span>Dashboard</span>
            </button>
          )}

          {/* Sign In Button */}
          <button
            onClick={() => onOpenAuthModal('signin')}
            className="hidden md:inline-flex px-3.5 py-1.5 text-xs font-bold text-[#111827] hover:text-[#FF6B00] transition-colors cursor-pointer"
          >
            Sign in
          </button>

          {/* Vibrant Orange Pill "Create Account" */}
          <button
            onClick={() => onOpenAuthModal('signup')}
            className="hidden sm:flex px-4 py-2 text-xs font-bold rounded-xl bg-[#FF6B00] hover:bg-[#E65100] text-white shadow-orange-glow transition-all items-center gap-1.5"
          >
            <span>Create Account</span>
            <ArrowRight size={13} />
          </button>

          {/* Mobile Menu Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#6B7280] hover:text-[#111827] rounded-xl hover:bg-[#F3F4F6] transition-colors"
            title="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-[#E5E7EB] px-4 py-4 space-y-3 animate-in fade-in-50 shadow-lg">
          {/* Mobile Theme Row */}
          <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#F8F9FA] border border-[#E5E7EB]">
            <span className="text-xs font-bold text-[#111827]">
              {isDark ? 'Night Mode' : 'Day Mode'}
            </span>
            <DayNightToggle
              size="sm"
              isNight={isDark}
              onChange={(_, nextNight) => setTheme(nextNight ? 'dark' : 'light')}
            />
          </div>

          {/* Mobile Role Switcher Pill */}
          <div className="bg-[#F8F9FA] p-1 rounded-xl border border-[#E5E7EB] flex items-center justify-between">
            <button
              onClick={() => {
                onRoleChange('student');
                setMobileMenuOpen(false);
              }}
              className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                activeRole === 'student'
                  ? 'bg-white text-[#FF6B00] shadow-snow border border-[#E5E7EB]'
                  : 'text-[#6B7280] hover:text-[#111827]'
              }`}
            >
              <GraduationCap size={13} />
              <span>Student View</span>
            </button>
            <button
              onClick={() => {
                onRoleChange('faculty');
                setMobileMenuOpen(false);
              }}
              className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                activeRole === 'faculty'
                  ? 'bg-white text-[#FF6B00] shadow-snow border border-[#E5E7EB]'
                  : 'text-[#6B7280] hover:text-[#111827]'
              }`}
            >
              <Shield size={13} />
              <span>Faculty View</span>
            </button>
          </div>

          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className="text-left py-2 px-3 text-xs font-bold text-[#111827] hover:bg-[#F8F9FA] rounded-xl transition-colors"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Option to Open Dashboard on Mobile */}
          {onOpenDashboard && (
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDashboard();
              }}
              className="w-full py-2.5 px-3 rounded-xl bg-[#111827] hover:bg-black text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
            >
              <LayoutDashboard size={14} className="text-[#FF6B00]" />
              <span>Open Dashboard Console</span>
            </button>
          )}

          <div className="pt-2 border-t border-[#F3F4F6]">
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuthModal('signin');
                }}
                className="py-2 text-center text-xs font-bold text-[#111827] bg-[#F8F9FA] border border-[#E5E7EB] rounded-xl"
              >
                Sign in
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuthModal('signup');
                }}
                className="py-2 text-center text-xs font-bold text-white bg-[#FF6B00] rounded-xl shadow-orange-glow"
              >
                Create Account
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

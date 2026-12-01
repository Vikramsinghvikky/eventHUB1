import React from 'react';
import {
  Calendar,
  Layers,
  Users,
  Cpu,
  QrCode,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Zap,
  BarChart3,
  ExternalLink,
  Settings,
  Globe
} from 'lucide-react';

export default function Sidebar({
  currentRole,
  onRoleChange,
  activeTab,
  onTabChange,
  isCollapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  onOpenSettings,
  onReturnToGlobal
}) {
  const navItems = [
    {
      id: 'overview',
      label: 'Overview & Analytics',
      icon: BarChart3,
      roles: ['student', 'faculty', 'coordinator'],
      badge: 'Live'
    },
    {
      id: 'student-events',
      label: 'Upcoming Events',
      icon: Calendar,
      roles: ['student'],
      badge: '5 Active'
    },
    {
      id: 'student-team',
      label: 'Team Registration',
      icon: Users,
      roles: ['student']
    },
    {
      id: 'student-rag',
      label: 'Rulebook AI Assistant',
      icon: Sparkles,
      roles: ['student'],
      badge: 'RAG'
    },
    {
      id: 'faculty-events',
      label: 'Manage & Vectorize',
      icon: Layers,
      roles: ['faculty'],
      badge: 'Qdrant'
    },
    {
      id: 'faculty-invites',
      label: 'Coordinator Invites',
      icon: ShieldCheck,
      roles: ['faculty']
    },
    {
      id: 'faculty-copilot',
      label: 'LangGraph Co-Pilot',
      icon: Cpu,
      roles: ['faculty'],
      badge: 'Agent'
    },
    {
      id: 'coordinator-onboard',
      label: 'Onboarding & Bank',
      icon: ShieldCheck,
      roles: ['coordinator']
    },
    {
      id: 'coordinator-gate',
      label: 'Gate Check-In (<3ms)',
      icon: QrCode,
      roles: ['coordinator'],
      badge: 'Redis'
    },
    {
      id: 'coordinator-food',
      label: 'Food Pass Scanner',
      icon: Zap,
      roles: ['coordinator']
    }
  ];

  // Filter items matching the active role
  const visibleItems = navItems.filter(item => item.roles.includes(currentRole));

  const roleLabels = {
    student: { title: 'Student Portal', subtitle: 'Participant Account', color: 'bg-blue-50 text-blue-700 border-blue-200' },
    faculty: { title: 'Faculty & Convener', subtitle: 'Fest Organizer Ops', color: 'bg-orange-50 text-[#FF6B00] border-orange-200' },
    coordinator: { title: 'Student Coordinator', subtitle: 'Turnstile & Scanner', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' }
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden transition-opacity"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 flex flex-col bg-white border-r border-[#E5E7EB] transition-all duration-300 ease-in-out
          ${isCollapsed ? 'w-20' : 'w-64'}
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Brand Header */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-[#E5E7EB]">
          <div className="flex items-center gap-3 overflow-hidden">
            {/* Orange EventHub Logo Badge */}
            <div className="w-10 h-10 rounded-xl bg-[#FF6B00] flex items-center justify-center text-white shadow-orange-glow flex-shrink-0 transition-transform hover:scale-105">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            {!isCollapsed && (
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-lg tracking-tight text-[#111827]">
                    Event<span className="text-[#FF6B00]">Hub</span>
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-[#FFF7ED] text-[#FF6B00] border border-[#FFEDD5]">
                    OS
                  </span>
                </div>
                <span className="text-[11px] text-[#6B7280] font-medium leading-none">
                  Fest Operating System
                </span>
              </div>
            )}
          </div>

          {/* Desktop Collapse Toggle */}
          <button
            onClick={onToggleCollapse}
            className="hidden lg:flex w-7 h-7 rounded-lg items-center justify-center text-[#6B7280] hover:text-[#111827] hover:bg-[#F3F4F6] transition-colors"
            title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        </div>

        {/* Current Active Role Indicator */}
        {!isCollapsed ? (
          <div className="px-4 py-3 border-b border-[#F3F4F6] bg-[#F8F9FA]/60">
            <div className="text-[11px] uppercase font-semibold tracking-wider text-[#6B7280] mb-1">
              Active Persona
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#111827] capitalize">
                {roleLabels[currentRole].title}
              </span>
              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border ${roleLabels[currentRole].color}`}>
                {currentRole}
              </span>
            </div>
          </div>
        ) : (
          <div className="py-2 flex justify-center border-b border-[#F3F4F6]">
            <div
              className="w-3 h-3 rounded-full bg-[#FF6B00] ring-4 ring-[#FFF7ED]"
              title={`Role: ${currentRole}`}
            />
          </div>
        )}

        {/* Navigation List */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          <div className="px-2 pb-2 text-[10px] font-bold uppercase tracking-wider text-[#9CA3AF]">
            {!isCollapsed ? 'Navigation' : '•••'}
          </div>

          {visibleItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onTabChange(item.id);
                  if (onCloseMobile) onCloseMobile();
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all group
                  ${isActive
                    ? 'bg-[#FFF7ED] text-[#FF6B00] shadow-sm'
                    : 'text-[#6B7280] hover:text-[#111827] hover:bg-[#F9FAFB]'
                  }
                  ${isCollapsed ? 'justify-center' : ''}
                `}
                title={isCollapsed ? item.label : undefined}
              >
                <Icon
                  size={19}
                  className={`flex-shrink-0 transition-transform group-hover:scale-110 ${
                    isActive ? 'text-[#FF6B00]' : 'text-[#9CA3AF] group-hover:text-[#111827]'
                  }`}
                />
                {!isCollapsed && (
                  <span className="truncate flex-1 text-left font-medium">
                    {item.label}
                  </span>
                )}
                {!isCollapsed && item.badge && (
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      isActive
                        ? 'bg-[#FF6B00] text-white'
                        : 'bg-gray-100 text-gray-600 group-hover:bg-gray-200'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Microservice Quick Status Pill */}
        {!isCollapsed && (
          <div className="mx-3 my-2 p-3 rounded-xl bg-[#F8F9FA] border border-[#E5E7EB]">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="text-[#6B7280] font-medium flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                Redis Cluster
              </span>
              <span className="text-[11px] font-bold text-[#10B981]">1.2ms</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#6B7280] font-medium flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#FF6B00]" />
                Qdrant Cloud
              </span>
              <span className="text-[11px] font-bold text-[#111827]">Synced</span>
            </div>
          </div>
        )}

        {/* Return to Global Page Button */}
        {onReturnToGlobal && (
          <div className="px-3 py-1.5">
            <button
              onClick={onReturnToGlobal}
              className={`w-full flex items-center gap-2 py-2 px-3 rounded-xl text-xs font-bold transition-all bg-[#FFF7ED] text-[#FF6B00] border border-[#FFEDD5] hover:bg-[#FFEDD5] shadow-2xs ${
                isCollapsed ? 'justify-center' : ''
              }`}
              title="Return to Global Page"
            >
              <Globe size={15} />
              {!isCollapsed && <span>Return to Global</span>}
            </button>
          </div>
        )}

        {/* User Profile Pill & Settings */}
        <div className="p-3 border-t border-[#E5E7EB] bg-white">
          <div className={`flex items-center gap-3 ${isCollapsed ? 'justify-center' : ''}`}>
            <div className="relative flex-shrink-0">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
                alt="User Avatar"
                className="w-9 h-9 rounded-full object-cover border-2 border-white shadow-sm ring-2 ring-[#FFEDD5]"
              />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#10B981] border-2 border-white" />
            </div>

            {!isCollapsed && (
              <div className="flex-1 min-w-0">
                <div className="text-xs font-bold text-[#111827] truncate">
                  {currentRole === 'faculty' ? 'Dr. Ramesh Kumar' : currentRole === 'coordinator' ? 'Kiran Varma' : 'Aarav Sharma'}
                </div>
                <div className="text-[11px] text-[#6B7280] truncate">
                  {currentRole === 'faculty' ? 'ramesh.k@campus.edu' : currentRole === 'coordinator' ? 'kiran.coord@campus.edu' : 'aarav.sharma@campus.edu'}
                </div>
              </div>
            )}

            {!isCollapsed && (
              <button
                onClick={onOpenSettings}
                className="p-1.5 rounded-lg text-[#6B7280] hover:text-[#111827] hover:bg-[#F3F4F6] transition-colors"
                title="API & Service Settings"
              >
                <Settings size={16} />
              </button>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}

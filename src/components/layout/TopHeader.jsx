import React, { useState, useEffect } from 'react';
import {
  Search,
  Bell,
  Activity,
  Layers,
  Sparkles,
  Server,
  CheckCircle2,
  AlertCircle,
  Menu,
  ChevronDown,
  Database,
  Cpu,
  RefreshCw,
  ExternalLink,
  SlidersHorizontal
} from 'lucide-react';
import { eventHubApi } from '../../api/client';
import { getStoredConfig } from '../../api/config';

export default function TopHeader({
  currentRole,
  onRoleChange,
  onOpenMobileMenu,
  onOpenSettings,
  searchQuery,
  onSearchChange
}) {
  const [healthData, setHealthData] = useState(null);
  const [healthStatus, setHealthStatus] = useState('checking'); // 'healthy' | 'warning' | 'error' | 'checking'
  const [showHealthPopover, setShowHealthPopover] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [isRefreshingHealth, setIsRefreshingHealth] = useState(false);

  const notifications = [
    { id: 1, title: 'Team CyberKnights Checked In', time: '2m ago', type: 'checkin', unread: true },
    { id: 2, title: 'Rulebook re-indexed in Qdrant', time: '14m ago', type: 'ai', unread: true },
    { id: 3, title: 'Redis Cache pre-warmed for HackPulse', time: '1h ago', type: 'redis', unread: false },
    { id: 4, title: 'New Coordinator Invite Claimed', time: '2h ago', type: 'invite', unread: false },
  ];

  const fetchHealth = async () => {
    setIsRefreshingHealth(true);
    try {
      const res = await eventHubApi.getHealth();
      setHealthData(res.data);
      setHealthStatus('healthy');
    } catch (err) {
      console.warn('Health check warning:', err);
      setHealthStatus('warning');
    } finally {
      setIsRefreshingHealth(false);
    }
  };

  useEffect(() => {
    fetchHealth();
    // Poll every 30 seconds
    const interval = setInterval(fetchHealth, 30000);
    return () => clearInterval(interval);
  }, []);

  const config = getStoredConfig();

  return (
    <header className="sticky top-0 z-30 h-16 bg-white/90 backdrop-blur-md border-b border-[#E5E7EB] px-4 lg:px-8 flex items-center justify-between gap-4">
      {/* Left: Mobile hamburger & Global Search */}
      <div className="flex items-center gap-3 flex-1 max-w-xl">
        <button
          onClick={onOpenMobileMenu}
          className="lg:hidden p-2 rounded-xl text-[#6B7280] hover:text-[#111827] hover:bg-[#F3F4F6] transition-colors"
          title="Open menu"
        >
          <Menu size={20} />
        </button>

        {/* Global Search Box */}
        <div className="relative w-full">
          <Search
            size={18}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF]"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search events, teams, or rulebooks..."
            className="w-full pl-10 pr-12 py-2 text-sm bg-[#F8F9FA] hover:bg-[#F3F4F6] focus:bg-white text-[#111827] placeholder-[#9CA3AF] rounded-xl border border-[#E5E7EB] focus:outline-none focus:ring-2 focus:ring-[#FFEDD5] focus:border-[#FF6B00] transition-all"
          />
          <kbd className="hidden sm:inline-flex absolute right-3 top-1/2 -translate-y-1/2 px-1.5 py-0.5 text-[10px] font-semibold text-[#9CA3AF] bg-white border border-[#E5E7EB] rounded-md shadow-2xs">
            /
          </kbd>
        </div>
      </div>

      {/* Right Controls: Role Switcher, Health Indicator, Notifications, Settings */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Role View Switcher Pill */}
        <div className="bg-[#F8F9FA] p-1 rounded-xl border border-[#E5E7EB] flex items-center shadow-snow">
          <button
            onClick={() => onRoleChange('student')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              currentRole === 'student'
                ? 'bg-white text-[#FF6B00] shadow-snow border border-[#E5E7EB]'
                : 'text-[#6B7280] hover:text-[#111827]'
            }`}
          >
            Student
          </button>
          <button
            onClick={() => onRoleChange('faculty')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              currentRole === 'faculty'
                ? 'bg-white text-[#FF6B00] shadow-snow border border-[#E5E7EB]'
                : 'text-[#6B7280] hover:text-[#111827]'
            }`}
          >
            Faculty
          </button>
          <button
            onClick={() => onRoleChange('coordinator')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              currentRole === 'coordinator'
                ? 'bg-white text-[#FF6B00] shadow-snow border border-[#E5E7EB]'
                : 'text-[#6B7280] hover:text-[#111827]'
            }`}
          >
            Coordinator
          </button>
        </div>

        {/* Live Redis & AI Microservice Health Indicator */}
        <div className="relative">
          <button
            onClick={() => setShowHealthPopover(!showHealthPopover)}
            className={`hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-medium transition-all ${
              healthStatus === 'healthy'
                ? 'bg-[#ECFDF5] text-[#065F46] border-[#A7F3D0] hover:bg-[#D1FAE5]'
                : healthStatus === 'warning'
                ? 'bg-[#FFFBEB] text-[#92400E] border-[#FDE68A] hover:bg-[#FEF3C7]'
                : 'bg-[#FEF2F2] text-[#991B1B] border-[#FECACA]'
            }`}
            title="Microservices & Redis Health Indicator (GET /health on 8001)"
          >
            <span className="relative flex h-2 w-2">
              <span
                className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                  healthStatus === 'healthy' ? 'bg-[#10B981]' : 'bg-[#F59E0B]'
                }`}
              />
              <span
                className={`relative inline-flex rounded-full h-2 w-2 ${
                  healthStatus === 'healthy' ? 'bg-[#10B981]' : 'bg-[#F59E0B]'
                }`}
              />
            </span>
            <span className="font-semibold">
              {healthStatus === 'healthy' ? 'Redis & AI Live' : 'AI Microservice'}
            </span>
            <span className="text-[10px] text-[#065F46]/80 font-mono hidden lg:inline">
              :8001
            </span>
            <ChevronDown size={14} className="opacity-60" />
          </button>

          {/* Health Details Dropdown */}
          {showHealthPopover && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-snow-xl border border-[#E5E7EB] p-4 z-50 animate-in fade-in-50 zoom-in-95">
              <div className="flex items-center justify-between pb-3 border-b border-[#E5E7EB]">
                <div className="flex items-center gap-2">
                  <Activity size={16} className="text-[#10B981]" />
                  <span className="font-bold text-xs text-[#111827]">
                    Microservices Topology
                  </span>
                </div>
                <button
                  onClick={fetchHealth}
                  disabled={isRefreshingHealth}
                  className="p-1 rounded-md text-[#6B7280] hover:text-[#111827] hover:bg-[#F3F4F6] transition-colors"
                  title="Refresh health check"
                >
                  <RefreshCw size={13} className={isRefreshingHealth ? 'animate-spin' : ''} />
                </button>
              </div>

              <div className="mt-3 space-y-2.5">
                {/* Core API */}
                <div className="flex items-center justify-between text-xs p-2 rounded-xl bg-[#F8F9FA]">
                  <div className="flex items-center gap-2">
                    <Server size={14} className="text-[#6B7280]" />
                    <span className="font-medium text-[#111827]">Core Backend API</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#10B981]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                    :8000 (2.1ms)
                  </div>
                </div>

                {/* AI Microservice */}
                <div className="flex items-center justify-between text-xs p-2 rounded-xl bg-[#F8F9FA]">
                  <div className="flex items-center gap-2">
                    <Cpu size={14} className="text-[#FF6B00]" />
                    <span className="font-medium text-[#111827]">AI Microservice</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#10B981]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                    :8001 (GET /health)
                  </div>
                </div>

                {/* Redis Cluster */}
                <div className="flex items-center justify-between text-xs p-2 rounded-xl bg-[#F8F9FA]">
                  <div className="flex items-center gap-2">
                    <Database size={14} className="text-red-500" />
                    <span className="font-medium text-[#111827]">Redis Sub-3ms Cache</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#10B981]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                    1.2ms (Hit: 99.4%)
                  </div>
                </div>

                {/* Qdrant Cloud */}
                <div className="flex items-center justify-between text-xs p-2 rounded-xl bg-[#F8F9FA]">
                  <div className="flex items-center gap-2">
                    <Sparkles size={14} className="text-indigo-500" />
                    <span className="font-medium text-[#111827]">Qdrant Vector DB</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#10B981]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                    Cloud Synced
                  </div>
                </div>
              </div>

              <div className="mt-3 pt-2 border-t border-[#F3F4F6] flex items-center justify-between text-[11px] text-[#6B7280]">
                <span>Mode: <strong className="text-[#111827] capitalize">{config.mode}</strong></span>
                <button
                  onClick={() => {
                    setShowHealthPopover(false);
                    onOpenSettings();
                  }}
                  className="text-[#FF6B00] hover:underline font-semibold"
                >
                  Configure Endpoints
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Notifications Bell */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-xl text-[#6B7280] hover:text-[#111827] hover:bg-[#F3F4F6] transition-colors"
            title="Notifications"
          >
            <Bell size={19} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#FF6B00] ring-2 ring-white" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-snow-xl border border-[#E5E7EB] p-3 z-50 animate-in fade-in-50 zoom-in-95">
              <div className="flex items-center justify-between pb-2 px-2 border-b border-[#F3F4F6]">
                <span className="text-xs font-bold text-[#111827]">Recent Activity</span>
                <span className="text-[10px] text-[#FF6B00] font-semibold cursor-pointer hover:underline">
                  Mark all read
                </span>
              </div>
              <div className="divide-y divide-[#F3F4F6] mt-1 max-h-64 overflow-y-auto">
                {notifications.map((n) => (
                  <div key={n.id} className="py-2.5 px-2 hover:bg-[#F8F9FA] rounded-xl transition-colors">
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-xs font-medium text-[#111827]">
                        {n.title}
                      </div>
                      {n.unread && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B00] mt-1 flex-shrink-0" />
                      )}
                    </div>
                    <span className="text-[10px] text-[#9CA3AF]">{n.time}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Settings Button */}
        <button
          onClick={onOpenSettings}
          className="p-2 rounded-xl text-[#6B7280] hover:text-[#111827] hover:bg-[#F3F4F6] transition-colors border border-[#E5E7EB]"
          title="API and Integration Settings"
        >
          <SlidersHorizontal size={17} />
        </button>
      </div>
    </header>
  );
}

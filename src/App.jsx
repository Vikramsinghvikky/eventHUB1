import React, { useState, useEffect } from 'react';
import GlobalNavBar from './components/global/GlobalNavBar';
import LoginPage from './components/global/LoginPage';
import HeroShowcaseSection from './components/global/HeroShowcaseSection';
import AllEventsDirectorySection from './components/global/AllEventsDirectorySection';
import EcosystemFlowchartSection from './components/global/EcosystemFlowchartSection';
import SubscriptionPlansSection from './components/global/SubscriptionPlansSection';
import FeaturedDirectorySection from './components/global/FeaturedDirectorySection';
import GlobalWatermarkFooter from './components/global/GlobalWatermarkFooter';
import AuthModal from './components/global/AuthModal';
import EventHubLoader from './components/common/EventHubLoader';
import DayNightToggle from './components/common/DayNightToggle';
import { useTheme } from './context/ThemeContext';

// Operations Dashboard Components
import Sidebar from './components/layout/Sidebar';
import StatCard from './components/common/StatCard';
import ApiConfigModal from './components/common/ApiConfigModal';
import RegistrationTrendsChart from './components/charts/RegistrationTrendsChart';
import DepartmentParticipationChart from './components/charts/DepartmentParticipationChart';

// Student Components
import UpcomingEventsGrid from './components/student/UpcomingEventsGrid';
import TeamRegistrationDrawer from './components/student/TeamRegistrationDrawer';
import StudentRagChat from './components/student/StudentRagChat';

// Faculty Components
import CreateEventModal from './components/faculty/CreateEventModal';
import RulebookVectorizerDropzone from './components/faculty/RulebookVectorizerDropzone';
import CoordinatorInviteCard from './components/faculty/CoordinatorInviteCard';
import RedisPrewarmCard from './components/faculty/RedisPrewarmCard';
import LangGraphCoPilotChat from './components/faculty/LangGraphCoPilotChat';

// Coordinator Components
import CoordinatorOnboardingCard from './components/coordinator/CoordinatorOnboardingCard';
import LiveGateCheckInScanner from './components/coordinator/LiveGateCheckInScanner';
import FoodPassValidator from './components/coordinator/FoodPassValidator';

import { eventHubApi } from './api/client';
import {
  Calendar,
  Users,
  DoorOpen,
  Utensils,
  Plus,
  Sparkles,
  Zap,
  Globe,
  Settings
} from 'lucide-react';

export default function App() {
  const { isDark, setTheme } = useTheme();
  // Page mode: 'login' (Login Page) | 'global' (Global Page) | 'dashboard' (Operations Console)
  const [currentPage, setCurrentPage] = useState(() => {
    if (typeof window !== 'undefined') {
      const hash = (window.location.hash || '').toLowerCase();
      const params = new URLSearchParams(window.location.search);
      if (hash.includes('dashboard') || params.get('page') === 'dashboard') {
        return 'dashboard';
      }
      if (hash.includes('global') || params.get('page') === 'global') {
        return 'global';
      }
    }
    return 'login';
  });
  const [activeRole, setActiveRole] = useState('student'); // 'student' | 'faculty'

  // High-Energy ID Card Loading Screen State
  // Triggers upon login or page transitions
  const [isLoaderActive, setIsLoaderActive] = useState(false);
  const [loaderBreakAction, setLoaderBreakAction] = useState(null);
  const [loaderCompleteAction, setLoaderCompleteAction] = useState(null);

  /**
   * Triggers the high-energy ID card loader with break-open page reveal.
   * @param {Function} onBreakAction - Executed the millisecond the ID card breaks/parts,
   *                                   opening the next page directly behind the parting card.
   * @param {Function} [onCompleteAction] - Executed after the animation completes and loader unmounts.
   */
  const triggerLoaderTransition = (onBreakAction, onCompleteAction) => {
    setLoaderBreakAction(() => onBreakAction);
    setLoaderCompleteAction(() => onCompleteAction);
    setIsLoaderActive(true);
  };

  const handleLoginSuccess = ({ role }) => {
    if (role) {
      setActiveRole(role);
      setDashboardRole(role);
    }
    // Step 2 -> Step 3: Trigger ID card loader, then open Global Page
    triggerLoaderTransition(() => {
      setCurrentPage('global');
    });
  };

  const handleLoaderBreak = () => {
    // THIS FIRES RIGHT AS THE ID CARD BREAKS / CRACKS OPEN!
    // The next page is mounted and opened immediately while the card pieces part!
    if (loaderBreakAction) {
      loaderBreakAction();
      setLoaderBreakAction(null);
    }
  };

  const handleLoaderComplete = () => {
    // Unmount the loader once the break and fade animation finishes
    setIsLoaderActive(false);
    if (loaderCompleteAction) {
      loaderCompleteAction();
      setLoaderCompleteAction(null);
    }
  };

  // Dashboard Sub-navigation
  const [dashboardTab, setDashboardTab] = useState('overview');
  const [dashboardRole, setDashboardRole] = useState('faculty'); // 'student' | 'faculty' | 'coordinator'
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Modals & Drawers
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState('signin');
  const [apiSettingsOpen, setApiSettingsOpen] = useState(false);
  const [teamRegisterModalOpen, setTeamRegisterModalOpen] = useState(false);
  const [createEventModalOpen, setCreateEventModalOpen] = useState(false);
  const [ragChatModalOpen, setRagChatModalOpen] = useState(false);
  const [selectedEventForModal, setSelectedEventForModal] = useState(null);

  // Core Data
  const [events, setEvents] = useState([]);
  const [teams, setTeams] = useState([]);
  const [inviteCodes, setInviteCodes] = useState([]);
  const [trendsData, setTrendsData] = useState([]);
  const [deptData, setDeptData] = useState([]);
  const [selectedEventId, setSelectedEventId] = useState('');

  const loadData = async () => {
    try {
      const eventsRes = await eventHubApi.getEvents();
      const localState = eventHubApi.getLocalState();
      const trends = eventHubApi.getTrendsData();
      const depts = eventHubApi.getDepartmentData();

      setEvents(eventsRes.data || localState.events);
      setTeams(localState.teams);
      setInviteCodes(localState.inviteCodes);
      setTrendsData(trends);
      setDeptData(depts);

      if (eventsRes.data?.length > 0 && !selectedEventId) {
        setSelectedEventId(eventsRes.data[0].id);
      }
    } catch (e) {
      console.error('Failed to load data:', e);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const activeSelectedEvent = events.find((e) => e.id === selectedEventId) || events[0] || {};

  // Handlers
  const handleRoleChange = (newRole) => {
    setActiveRole(newRole);
    setDashboardRole(newRole);
  };

  const handleOpenRegister = (event) => {
    setSelectedEventForModal(event);
    setTeamRegisterModalOpen(true);
  };

  const handleOpenRagChat = (event) => {
    setSelectedEventForModal(event);
    setSelectedEventId(event.id);
    setRagChatModalOpen(true);
  };

  const handleManageEvent = (event) => {
    setSelectedEventId(event.id);
    triggerLoaderTransition(() => {
      setCurrentPage('dashboard');
      setDashboardRole('faculty');
      setDashboardTab('faculty-events');
    });
  };

  const handleNavigateSection = (sectionId) => {
    if (currentPage !== 'global') {
      triggerLoaderTransition(
        () => {
          setCurrentPage('global');
        },
        () => {
          setTimeout(() => {
            const el = document.getElementById(sectionId);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }, 100);
        }
      );
      return;
    }
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectPlan = (planId) => {
    if (planId === 'faculty-enterprise') {
      setAuthModalMode('signin');
      setAuthModalOpen(true);
    } else {
      setAuthModalMode('signup');
      setAuthModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#111827] flex flex-col font-sans selection:bg-[#FFF7ED] selection:text-[#FF6B00] w-full max-w-[100vw] overflow-x-hidden">
      {/* 
        ========================================================
        HIGH-ENERGY EVENTHUB ID CARD LOADING SCREEN
        (Continuous speed-synced shake, crack, and break-open reveal)
        ======================================================== 
      */}
      {isLoaderActive && (
        <EventHubLoader
          isLoading={isLoaderActive}
          onBreak={handleLoaderBreak}
          onComplete={handleLoaderComplete}
          duration={1600}
        />
      )}

      {/* ========================================================
          STEP 1: LOGIN PAGE VIEW
          (When app loads, first the Login page opens)
          ======================================================== */}
      {currentPage === 'login' && (
        <LoginPage
          onLoginSuccess={handleLoginSuccess}
          onExploreDirectly={() => {
            triggerLoaderTransition(() => {
              setCurrentPage('global');
            });
          }}
        />
      )}

      {/* ========================================================
          STEP 3: GLOBAL PAGE VIEW
          (After ID card loader finishes, the Global page opens)
          ======================================================== */}
      {currentPage === 'global' && (
        <div className="flex-1 flex flex-col animate-in fade-in duration-300">
          {/* Top Navigation Bar (With Option to Open Dashboard) */}
          <GlobalNavBar
            activeRole={activeRole}
            onRoleChange={handleRoleChange}
            onOpenAuthModal={(mode) => {
              setAuthModalMode(mode);
              setAuthModalOpen(true);
            }}
            onNavigateSection={handleNavigateSection}
            onOpenDashboard={() => {
              triggerLoaderTransition(() => {
                setCurrentPage('dashboard');
              });
            }}
            currentPage={currentPage}
            onTriggerLoader={() => {
              triggerLoaderTransition(() => {
                setCurrentPage((prev) => (prev === 'global' ? 'dashboard' : 'global'));
              });
            }}
          />

          {/* Section 1: Continuous Laptop Pass-Through Event Advertisement Hero (Inspired by Video) */}
          <HeroShowcaseSection
            events={events}
            onQuickRegister={handleOpenRegister}
            onExploreEvents={() => handleNavigateSection('events-section')}
            onHostEvent={() => {
              if (activeRole === 'faculty') {
                triggerLoaderTransition(() => {
                  setCurrentPage('dashboard');
                  setDashboardRole('faculty');
                  setCreateEventModalOpen(true);
                });
              } else {
                setAuthModalMode('signin');
                setAuthModalOpen(true);
              }
            }}
          />

          {/* Section 2: All Events Directory (Directly Below the Advertisement Hero) */}
          <AllEventsDirectorySection
            events={events}
            activeRole={activeRole}
            onRegisterTeam={handleOpenRegister}
            onManageEvent={handleManageEvent}
            onOpenRagChat={handleOpenRagChat}
          />

          {/* Section 3: Interactive EventHub Ecosystem Flowchart (Placed Directly Above Subscriptions) */}
          <EcosystemFlowchartSection
            onOpenPortal={() => {
              triggerLoaderTransition(() => {
                setCurrentPage('dashboard');
              });
            }}
            onOpenRagChat={() => handleOpenRagChat(events[0])}
            onOpenScanner={() => {
              triggerLoaderTransition(() => {
                setCurrentPage('dashboard');
                setDashboardRole('coordinator');
              });
            }}
          />

          {/* Section 4: Subscription Plans Section (Below the Flowchart — Role-Aware) */}
          <SubscriptionPlansSection
            activeRole={activeRole}
            onSelectPlan={handleSelectPlan}
            onToggleRole={handleRoleChange}
          />

          {/* Section 5: Featured Badges & 4-Column Site Directory */}
          <FeaturedDirectorySection
            onLaunchPortal={() => {
              triggerLoaderTransition(() => {
                setCurrentPage('dashboard');
              });
            }}
            onNavigateSection={handleNavigateSection}
          />

          {/* Section 6: Giant Watermark Footer (At the Very Bottom) */}
          <GlobalWatermarkFooter />
        </div>
      )}

      {/* ========================================================
          STEP 4: OPERATIONS DASHBOARD CONSOLE VIEW
          (Accessible via "Open Dashboard" option inside Global Page)
          ======================================================== */}
      {currentPage === 'dashboard' && (
        <div className="flex-1 flex min-h-screen animate-in fade-in duration-300">
          {/* Dashboard Left Sidebar */}
          <Sidebar
            currentRole={dashboardRole}
            onRoleChange={setDashboardRole}
            activeTab={dashboardTab}
            onTabChange={setDashboardTab}
            isCollapsed={sidebarCollapsed}
            onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
            mobileOpen={mobileMenuOpen}
            onCloseMobile={() => setMobileMenuOpen(false)}
            onOpenSettings={() => setApiSettingsOpen(true)}
            onReturnToGlobal={() => {
              triggerLoaderTransition(() => {
                setCurrentPage('global');
              });
            }}
          />

          {/* Dashboard Main Scroll Container */}
          <div
            className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ease-in-out ${
              sidebarCollapsed ? 'lg:pl-20' : 'lg:pl-64'
            }`}
          >
            {/* Top Bar with Return to Global Button */}
            <header className="sticky top-0 z-30 h-16 bg-white/90 backdrop-blur-md border-b border-[#E5E7EB] px-4 lg:px-8 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    triggerLoaderTransition(() => {
                      setCurrentPage('global');
                    });
                  }}
                  className="px-3 py-1.5 rounded-xl bg-[#FFF7ED] text-[#FF6B00] border border-[#FFEDD5] hover:bg-[#FFEDD5] text-xs font-bold transition-all flex items-center gap-1.5 shadow-2xs"
                >
                  <Globe size={14} />
                  <span>Return to Global Page</span>
                </button>
                <span className="text-xs text-[#9CA3AF] hidden sm:inline">•</span>
                <span className="text-xs font-bold text-[#111827] hidden sm:inline capitalize">
                  {dashboardRole} Console
                </span>
              </div>

              {/* Header Right */}
              <div className="flex items-center gap-3">
                {/* Day / Night Theme Switch */}
                <DayNightToggle
                  size="sm"
                  isNight={isDark}
                  onChange={(_, nextNight) => setTheme(nextNight ? 'dark' : 'light')}
                />

                {/* ID Card Loader Replay Pill */}
                <button
                  onClick={() => {
                    triggerLoaderTransition(() => {
                      setCurrentPage((prev) => (prev === 'global' ? 'dashboard' : 'global'));
                    });
                  }}
                  className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold text-[#FF6B00] bg-[#FFF7ED] hover:bg-[#FFEDD5] border border-[#FFEDD5] rounded-xl transition-all shadow-2xs"
                  title="Replay ID Card Break Transition"
                >
                  <Zap size={12} className="fill-current" />
                  <span>ID Card Loader</span>
                </button>

                {/* Switch Role Pill */}
                <div className="bg-[#F8F9FA] p-1 rounded-xl border border-[#E5E7EB] flex items-center">
                  <button
                    onClick={() => setDashboardRole('student')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                      dashboardRole === 'student' ? 'bg-white text-[#FF6B00] shadow-snow' : 'text-[#6B7280]'
                    }`}
                  >
                    Student
                  </button>
                  <button
                    onClick={() => setDashboardRole('faculty')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                      dashboardRole === 'faculty' ? 'bg-white text-[#FF6B00] shadow-snow' : 'text-[#6B7280]'
                    }`}
                  >
                    Faculty
                  </button>
                  <button
                    onClick={() => setDashboardRole('coordinator')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                      dashboardRole === 'coordinator' ? 'bg-white text-[#FF6B00] shadow-snow' : 'text-[#6B7280]'
                    }`}
                  >
                    Coordinator
                  </button>
                </div>

                <button
                  onClick={() => setApiSettingsOpen(true)}
                  className="px-3 py-1.5 text-xs font-bold text-[#6B7280] hover:text-[#111827] bg-[#F8F9FA] hover:bg-white rounded-xl border border-[#E5E7EB]"
                >
                  API :8000
                </button>
              </div>
            </header>

            {/* Dashboard Body */}
            <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full space-y-8">
              {/* Top Summary KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard
                  title="Upcoming Events"
                  value={events.filter((e) => e.status === 'Upcoming').length}
                  subValue={`${events.length} Total Competitions`}
                  icon={Calendar}
                  iconBg="bg-blue-50"
                  iconColor="text-blue-600"
                  trend="+3 New"
                  trendType="up"
                />
                <StatCard
                  title="Registered Teams"
                  value={teams.length + 58}
                  subValue="Verified UPI & Roster"
                  icon={Users}
                  iconBg="bg-[#FFF7ED]"
                  iconColor="text-[#FF6B00]"
                  trend="+28.4%"
                  trendType="up"
                />
                <StatCard
                  title="Live Gate Check-Ins"
                  value={events.reduce((s, e) => s + (e.gateCheckInsCount || 0), 184)}
                  subValue="Redis In-Memory Counter"
                  icon={DoorOpen}
                  iconBg="bg-[#ECFDF5]"
                  iconColor="text-[#10B981]"
                  latency="1.2ms"
                  trend="+92/hr"
                  trendType="up"
                />
                <StatCard
                  title="Food Passes Scanned"
                  value={events.reduce((s, e) => s + (e.foodScansCount || 0), 168)}
                  subValue="Atomic Double-Claim Guard"
                  icon={Utensils}
                  iconBg="bg-amber-50"
                  iconColor="text-[#F59E0B]"
                  latency="1.6ms"
                  tag="Redis Locked"
                />
              </div>

              {/* Charts Row */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7">
                  <RegistrationTrendsChart data={trendsData} />
                </div>
                <div className="lg:col-span-5">
                  <DepartmentParticipationChart data={deptData} />
                </div>
              </div>

              {/* Role-Specific Workflows */}
              {dashboardRole === 'student' && (
                <div className="space-y-6">
                  <UpcomingEventsGrid
                    events={events}
                    onRegisterTeam={handleOpenRegister}
                    onOpenRagChat={handleOpenRagChat}
                  />
                  <StudentRagChat
                    events={events}
                    activeEvent={activeSelectedEvent}
                    onSelectEvent={(e) => setSelectedEventId(e.id)}
                  />
                </div>
              )}

              {dashboardRole === 'faculty' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-[#E5E7EB]">
                    <div className="text-xs font-bold text-[#111827]">
                      Configuring: {activeSelectedEvent.title}
                    </div>
                    <button
                      onClick={() => setCreateEventModalOpen(true)}
                      className="px-4 py-2 rounded-xl bg-[#FF6B00] hover:bg-[#E65100] text-white text-xs font-bold shadow-orange-glow flex items-center gap-1.5"
                    >
                      <Plus size={14} />
                      <span>Create New Event</span>
                    </button>
                  </div>

                  <RedisPrewarmCard
                    event={activeSelectedEvent}
                    onPrewarmSuccess={loadData}
                  />

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <RulebookVectorizerDropzone
                      event={activeSelectedEvent}
                      onSyncCompleted={loadData}
                    />
                    <CoordinatorInviteCard
                      event={activeSelectedEvent}
                      inviteCodes={inviteCodes}
                      onInviteGenerated={loadData}
                    />
                  </div>

                  <LangGraphCoPilotChat
                    event={activeSelectedEvent}
                    events={events}
                    onSelectEvent={(e) => setSelectedEventId(e.id)}
                  />
                </div>
              )}

              {dashboardRole === 'coordinator' && (
                <div className="space-y-6">
                  <CoordinatorOnboardingCard
                    events={events}
                    onboardedCoordinator={null}
                    onOnboardSuccess={loadData}
                  />
                  <LiveGateCheckInScanner
                    events={events}
                    teams={teams}
                    onCheckInCompleted={loadData}
                  />
                  <FoodPassValidator
                    teams={teams}
                    events={events}
                    onFoodScanCompleted={loadData}
                  />
                </div>
              )}

              {/* Watermark Footer inside dashboard */}
              <GlobalWatermarkFooter />
            </main>
          </div>
        </div>
      )}

      {/* Global Modals */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialMode={authModalMode}
        onAuthSuccess={({ role }) => {
          triggerLoaderTransition(() => {
            setActiveRole(role);
            setDashboardRole(role);
            setCurrentPage('dashboard');
          });
        }}
      />

      <TeamRegistrationDrawer
        isOpen={teamRegisterModalOpen}
        onClose={() => setTeamRegisterModalOpen(false)}
        selectedEvent={selectedEventForModal}
        events={events}
        onRegistrationSuccess={loadData}
      />

      <CreateEventModal
        isOpen={createEventModalOpen}
        onClose={() => setCreateEventModalOpen(false)}
        onEventCreated={(newEvt) => {
          loadData();
          setSelectedEventId(newEvt.id);
        }}
      />

      {/* Student RAG Chat Modal */}
      {ragChatModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setRagChatModalOpen(false)}
          />
          <div className="flex min-h-full items-center justify-center p-4">
            <div
              className="relative w-full max-w-2xl bg-white rounded-2xl shadow-snow-xl border border-[#E5E7EB] overflow-hidden my-8"
              onClick={(e) => e.stopPropagation()}
            >
              <StudentRagChat
                events={events}
                activeEvent={selectedEventForModal || activeSelectedEvent}
                onSelectEvent={(e) => setSelectedEventId(e.id)}
              />
            </div>
          </div>
        </div>
      )}

      <ApiConfigModal
        isOpen={apiSettingsOpen}
        onClose={() => setApiSettingsOpen(false)}
        onConfigSaved={loadData}
      />
    </div>
  );
}

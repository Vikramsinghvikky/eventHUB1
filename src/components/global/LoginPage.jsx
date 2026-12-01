import React, { useState } from 'react';
import DayNightToggle from '../common/DayNightToggle';
import { useTheme } from '../../context/ThemeContext';
import {
  Calendar,
  Eye,
  EyeOff,
  Zap,
  ArrowRight,
  Sparkles,
  GraduationCap,
  Shield,
  RotateCw,
  Mail,
  Phone,
  PhoneCall,
  Code2,
  Gamepad2,
  Cpu,
  Music,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';

const REMEMBER_LOGIN_KEY = 'eventhub_remembered_login';

const DEPARTMENTS = [
  'AIML - AI & Machine Learning',
  'CSE - Computer Science & Engg.',
  'ISE - Information Science & Engg.',
  'ECE - Electronics & Comm. Engg.',
  'EEE - Electrical & Electronics Engg.',
  'ME - Mechanical Engineering',
  'CV - Civil Engineering',
  'MBA / MCA',
];

export default function LoginPage({ onLoginSuccess, onExploreDirectly }) {
  const { isDark, setTheme } = useTheme();
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'signup'
  const [role, setRole] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(REMEMBER_LOGIN_KEY) || 'null');
      return saved?.role || 'student';
    } catch {
      return 'student';
    }
  });

  // Login & shared fields
  const [email, setEmail] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(REMEMBER_LOGIN_KEY) || 'null');
      return saved?.email || '';
    } catch {
      return '';
    }
  });
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Create Account fields
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [collegeName, setCollegeName] = useState('');
  const [department, setDepartment] = useState(DEPARTMENTS[0]);
  const [emailVerified, setEmailVerified] = useState(false);

  // UI state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [infoNotice, setInfoNotice] = useState('');
  const [callBookedNotice, setCallBookedNotice] = useState(false);

  const detectRoleFromEmail = (value, fallbackRole = 'student') => {
    const lower = (value || '').toLowerCase();
    if (lower.includes('faculty') || lower.includes('hod') || lower.includes('prof')) {
      return 'faculty';
    }
    if (lower.includes('student')) {
      return 'student';
    }
    return fallbackRole;
  };

  const handleAutoFill = (selectedRole) => {
    const demoEmail =
      selectedRole === 'student' ? 'student@jnnce.ac.in' : 'faculty@jnnce.ac.in';
    const demoPassword =
      selectedRole === 'student' ? 'student@2026' : 'faculty@2026';
    setRole(selectedRole);
    setEmail(demoEmail);
    setPassword(demoPassword);
    setInfoNotice('');
  };

  const handleVerifyEmail = () => {
    if (!email.trim()) {
      setInfoNotice('Please enter your institutional email first to verify.');
      return;
    }
    setEmailVerified(true);
    setInfoNotice('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const resolvedRole = authMode === 'signup' ? role : detectRoleFromEmail(email, role);
    setIsSubmitting(true);

    try {
      localStorage.setItem(
        REMEMBER_LOGIN_KEY,
        JSON.stringify({ email, role: resolvedRole })
      );
    } catch {
      // Ignore storage errors
    }

    onLoginSuccess({
      role: resolvedRole,
      email,
      fullName,
      phone,
      collegeName,
      department,
    });
  };

  const handleCardMouseMove = (e) => {
    if (isFlipped) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: Math.round(-yPct * 7 * 10) / 10,
      y: Math.round(xPct * 9 * 10) / 10,
    });
  };

  const handleCardMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-2 bg-white font-sans text-[#111827] overflow-x-hidden">
      {/* ========================================================
          LEFT PANEL: VIBRANT ORANGE / MIDNIGHT STAGE + CLOUDS + 3D ID CARD
          ======================================================== */}
      <div
        className="relative flex flex-col items-center justify-center px-6 py-10 lg:py-0 overflow-hidden min-h-[560px] lg:min-h-screen select-none transition-colors duration-500"
        style={{
          backgroundColor: isDark ? '#0B1033' : '#FF6B00',
          backgroundImage: isDark
            ? 'radial-gradient(circle at 50% 42%, #2B2E7A 0%, #15194D 58%, #0B1033 100%)'
            : 'radial-gradient(circle at 50% 42%, #FF7E1D 0%, #FF6B00 62%, #E85A00 100%)',
        }}
      >
        {/* Twinkling 4-Point Star Dots (Visible in Both Light & Dark Mode) */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          {[
            { top: '12%', left: '16%', delay: '0s', size: 12 },
            { top: '20%', right: '18%', delay: '0.6s', size: 10 },
            { top: '34%', left: '10%', delay: '1.1s', size: 9 },
            { top: '28%', right: '12%', delay: '0.3s', size: 13 },
            { bottom: '22%', left: '14%', delay: '0.9s', size: 11 },
            { bottom: '18%', right: '16%', delay: '1.4s', size: 10 },
          ].map((star, idx) => (
            <svg
              key={idx}
              width={star.size}
              height={star.size}
              viewBox="-6 -6 12 12"
              className="absolute animate-star-twinkle"
              style={{
                top: star.top,
                left: star.left,
                right: star.right,
                bottom: star.bottom,
                animationDelay: star.delay,
                filter: isDark
                  ? 'drop-shadow(0 0 6px rgba(255, 248, 204, 0.7))'
                  : 'drop-shadow(0 0 6px rgba(255, 255, 255, 0.75))',
              }}
            >
              <path
                d="M0,-6 Q0,0 6,0 Q0,0 0,6 Q0,0 -6,0 Q0,0 0,-6 Z"
                fill={isDark ? '#FFF8CC' : '#FFFFFF'}
              />
            </svg>
          ))}
        </div>
        {/* Soft Puffy Animated Clouds Matching Video Background */}
        {/* Top-Left Cloud */}
        <svg
          viewBox="0 0 220 90"
          className="absolute -top-2 -left-8 w-52 sm:w-64 text-white/20 animate-cloud-slow pointer-events-none"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M40 78h138c17 0 30-12 30-27 0-14-10-25-24-27-4-14-17-24-33-24-12 0-23 6-29 15-5-3-11-5-18-5-16 0-29 12-31 27-14 2-25 13-25 27 0 8 5 14 12 14z" />
        </svg>

        {/* Top-Right Cloud */}
        <svg
          viewBox="0 0 220 90"
          className="absolute top-2 -right-10 w-56 sm:w-72 text-white/20 animate-cloud-med pointer-events-none"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M35 80h145c18 0 32-13 32-29 0-15-11-27-26-29-5-13-18-22-33-22-14 0-27 8-33 20-5-3-11-5-17-5-17 0-31 13-32 30-13 2-23 13-23 26 0 5 3 9 9 9z" />
        </svg>

        {/* Mid-Left Small Drifting Cloud */}
        <svg
          viewBox="0 0 180 75"
          className="absolute top-[42%] -left-10 w-36 sm:w-44 text-white/15 animate-cloud-fast pointer-events-none"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M28 68h120c14 0 25-10 25-23 0-12-9-22-21-24-4-12-15-20-28-20-12 0-22 7-27 17-4-2-9-4-15-4-14 0-25 10-26 24-11 2-20 11-20 22 0 5 4 8 12 8z" />
        </svg>

        {/* Bottom-Left Cloud */}
        <svg
          viewBox="0 0 220 90"
          className="absolute bottom-6 -left-12 w-52 sm:w-64 text-white/15 animate-cloud-med pointer-events-none"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M38 78h140c17 0 30-12 30-27 0-14-10-25-24-27-4-14-17-24-33-24-12 0-23 6-29 15-5-3-11-5-18-5-16 0-29 12-31 27-14 2-25 13-25 27 0 8 5 14 10 14z" />
        </svg>

        {/* Bottom-Right Cloud */}
        <svg
          viewBox="0 0 200 85"
          className="absolute bottom-10 -right-8 w-44 sm:w-56 text-white/15 animate-cloud-slow pointer-events-none"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M34 76h128c16 0 28-11 28-25 0-13-10-23-23-25-4-13-16-22-31-22-11 0-21 6-27 14-5-3-10-5-16-5-15 0-27 11-29 25-13 2-23 12-23 25 0 7 4 13 13 13z" />
        </svg>

        {/* Hanging Lanyard + Continuously Moving 3D Flippable ID Card Wrapper */}
        <div className="relative z-10 flex flex-col items-center w-full max-w-[365px] animate-id-pendulum">
          {/* Lanyard Strap, Angled Tag & Metallic Swivel Clip */}
          <div className="flex flex-col items-center pointer-events-none z-20">
            {/* Woven Orange Lanyard Strap extending from top */}
            <div className="relative w-12 sm:w-14 h-20 sm:h-24 -mt-12 bg-gradient-to-b from-[#B84000] via-[#FF6B00] to-[#C84A00] rounded-b-sm shadow-lg flex items-center justify-center overflow-visible">
              <div
                className="absolute inset-0 opacity-30 rounded-b-sm overflow-hidden"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(45deg, #000 0, #000 3px, transparent 0, transparent 6px)',
                }}
              />
              <span className="text-[10px] font-black text-white/30 tracking-widest uppercase rotate-90">
                EVENTHUB
              </span>

              {/* Angled White Side Tag labeled EVENTHUB */}
              <div className="absolute bottom-4 transform -rotate-12 bg-white text-[#FF6B00] border border-orange-200/90 text-[10px] font-black px-2.5 py-0.5 rounded shadow-md whitespace-nowrap">
                EVENTHUB
              </div>
            </div>

            {/* Compact Silver Metallic Swivel Clip */}
            <div className="relative flex flex-col items-center -mt-0.5 z-10">
              <div className="w-4 h-4 rounded-full border-2 border-gray-300 bg-gradient-to-br from-gray-100 via-white to-gray-400 shadow-xs" />
              <div className="w-3.5 h-4 bg-gradient-to-r from-gray-300 via-white to-gray-400 rounded-2xs border border-gray-300 shadow-xs -mt-1 flex items-center justify-center">
                <div className="w-1 h-1 rounded-full bg-gray-500" />
              </div>
              <div className="w-3.5 h-2.5 border-2 border-gray-300 border-t-0 rounded-b-sm bg-transparent -mt-0.5" />
            </div>
          </div>

          {/* 3D Perspective Container */}
          <div
            className="w-full -mt-2"
            style={{ perspective: '1400px' }}
            onMouseMove={handleCardMouseMove}
            onMouseLeave={handleCardMouseLeave}
          >
            <div
              className="relative w-full transition-transform duration-700"
              style={{
                transformStyle: 'preserve-3d',
                transform: isFlipped
                  ? 'rotateY(180deg)'
                  : `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {/* ==================== ID CARD FRONT FACE ==================== */}
              <div
                onClick={() => setIsFlipped(true)}
                title="Click anywhere to flip card"
                className={`w-full rounded-[28px] bg-white border border-white/60 shadow-[0_26px_65px_-12px_rgba(0,0,0,0.34)] overflow-hidden cursor-pointer ${
                  isFlipped ? 'pointer-events-none' : 'pointer-events-auto'
                }`}
                style={{
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                }}
              >
                {/* Top Orange Header Band with Punch Hole Slot */}
                <div className="bg-[#FF6B00] pt-2.5 pb-4 px-6 flex flex-col justify-center">
                  <div className="w-12 h-2.5 bg-[#111827] rounded-full ring-2 ring-white/50 shadow-inner mx-auto mb-3.5" />

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center text-white">
                        <Calendar size={15} />
                      </div>
                      <span className="font-black text-white text-base sm:text-lg tracking-tight">
                        EVENTHUB
                      </span>
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-white bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full border border-white/30">
                      OFFICIAL PASS
                    </span>
                  </div>
                </div>

                {/* Center Body */}
                <div className="px-7 pt-10 pb-8 text-center flex flex-col items-center bg-white">
                  <div className="w-20 h-20 rounded-[22px] border-2 border-orange-200/90 bg-white flex items-center justify-center shadow-[0_8px_24px_rgba(255,107,0,0.12)] mb-5">
                    <Calendar size={34} className="text-[#FF6B00]" />
                  </div>

                  <h2 className="text-[26px] font-black text-[#111827] tracking-tight leading-none mb-2.5">
                    EventHub
                  </h2>

                  <p className="text-sm font-extrabold text-[#111827] mb-3">
                    &ldquo;Where Campus Culture <span className="text-[#FF6B00]">Connects</span>.&rdquo;
                  </p>

                  <p className="text-xs text-gray-500 max-w-[260px] leading-relaxed font-medium">
                    Discover upcoming events, collaborate with teams, and never miss out on campus action.
                  </p>
                </div>

                {/* Bottom ID Card Metadata & Barcode Footer */}
                <div className="px-6 py-4 bg-white border-t border-gray-100">
                  <div className="grid grid-cols-3 gap-2 pb-3.5 border-b border-gray-100 text-left">
                    <div>
                      <span className="text-[9px] text-gray-400 block font-bold tracking-wider uppercase">
                        PLATFORM
                      </span>
                      <strong className="text-[11px] font-extrabold text-[#111827]">
                        EVENTHUB
                      </strong>
                    </div>
                    <div className="text-center">
                      <span className="text-[9px] text-gray-400 block font-bold tracking-wider uppercase">
                        ACCESS
                      </span>
                      <strong className="text-[11px] font-black text-[#FF6B00]">
                        ALL CAMPUS
                      </strong>
                    </div>
                    <div className="text-right">
                      <span className="text-[9px] text-gray-400 block font-bold tracking-wider uppercase">
                        PASS
                      </span>
                      <strong className="text-[11px] font-extrabold text-[#111827]">
                        OFFICIAL 2026
                      </strong>
                    </div>
                  </div>

                  <div className="pt-3.5 flex items-center justify-between">
                    <div className="flex items-center gap-0.5 h-7" aria-hidden="true">
                      {[3, 1.5, 2.5, 4, 1.5, 3, 2, 1.5, 4.5, 2.5, 1.5, 3.5, 1.5, 2.5].map((w, i) => (
                        <div
                          key={i}
                          className="bg-[#111827] dark:bg-white/90 h-full rounded-[1px]"
                          style={{ width: `${w}px` }}
                        />
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsFlipped(true);
                      }}
                      className="px-4 py-1.5 rounded-full bg-[#FF6B00] hover:bg-[#E65100] text-white text-xs font-bold shadow-orange-glow flex items-center gap-1.5 transition-all cursor-pointer"
                    >
                      <span>Flip for more</span>
                      <RotateCw size={12} />
                    </button>
                  </div>
                </div>
              </div>

              {/* ==================== ID CARD BACK FACE (HOST AN EVENT) ==================== */}
              <div
                onClick={() => setIsFlipped(false)}
                className={`absolute inset-0 w-full rounded-[28px] bg-white border border-white/60 shadow-[0_26px_65px_-12px_rgba(0,0,0,0.34)] overflow-hidden flex flex-col justify-between cursor-pointer ${
                  isFlipped ? 'pointer-events-auto' : 'pointer-events-none'
                }`}
                style={{
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                }}
              >
                {/* Top Orange Header Band */}
                <div className="bg-[#FF6B00] pt-2.5 pb-3.5 px-5 flex flex-col justify-center">
                  <div className="w-12 h-2.5 bg-[#111827] rounded-full ring-2 ring-white/50 shadow-inner mx-auto mb-3" />
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-black text-white text-xs sm:text-sm tracking-wide uppercase">
                      HOST AN EVENT • EVENTHUB
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsFlipped(false);
                      }}
                      className="px-2.5 py-1 rounded-full bg-white text-[#FF6B00] hover:bg-orange-50 text-[11px] font-bold flex items-center gap-1 shadow-xs transition-colors cursor-pointer"
                    >
                      <span>Front</span>
                      <RotateCw size={11} />
                    </button>
                  </div>
                </div>

                {/* Back Body */}
                <div className="px-5 py-4 space-y-3.5 flex-1 flex flex-col justify-between bg-white">
                  {/* Hostable Campus Events Grid */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="font-extrabold uppercase tracking-wider text-[#6B7280]">
                        HOSTABLE CAMPUS EVENTS
                      </span>
                      <span className="font-bold text-[#FF6B00]">Live on Campus</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { label: 'Cultural Fests', Icon: Music },
                        { label: 'Hackathons', Icon: Code2 },
                        { label: 'Gaming & Esports', Icon: Gamepad2 },
                        { label: 'Tech Workshops', Icon: Cpu },
                      ].map(({ label, Icon }) => (
                        <div
                          key={label}
                          className="flex items-center gap-2 px-2.5 py-2 rounded-xl bg-[#F8F9FA] border border-[#E5E7EB] text-[11px] font-bold text-[#111827]"
                        >
                          <Icon size={13} className="text-[#FF6B00] flex-shrink-0" />
                          <span className="truncate">{label}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* For Custom Events Contact Us */}
                  <div
                    className="space-y-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#6B7280]">
                      FOR CUSTOM EVENTS, CONTACT US:
                    </div>

                    <a
                      href="mailto:shivamchy676@gmail.com?subject=Host%20an%20Event%20on%20EventHub"
                      className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-[#F8F9FA] hover:bg-[#FFF7ED] border border-[#E5E7EB] hover:border-[#FED7AA] transition-colors group"
                    >
                      <div className="min-w-0">
                        <div className="text-[11px] font-black text-[#111827] uppercase tracking-wide">
                          SHIVAM
                        </div>
                        <div className="text-[11px] text-[#6B7280] truncate">
                          shivamchy676@gmail.com
                        </div>
                      </div>
                      <Mail size={14} className="text-gray-400 group-hover:text-[#FF6B00] flex-shrink-0" />
                    </a>

                    <a
                      href="mailto:vikramsingh0077770@gmail.com?subject=Host%20an%20Event%20on%20EventHub"
                      className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-[#F8F9FA] hover:bg-[#FFF7ED] border border-[#E5E7EB] hover:border-[#FED7AA] transition-colors group"
                    >
                      <div className="min-w-0">
                        <div className="text-[11px] font-black text-[#111827] uppercase tracking-wide">
                          VIKRAM
                        </div>
                        <div className="text-[11px] text-[#6B7280] truncate">
                          vikramsingh0077770@gmail.com
                        </div>
                      </div>
                      <Mail size={14} className="text-gray-400 group-hover:text-[#FF6B00] flex-shrink-0" />
                    </a>
                  </div>

                  {/* Host an Event - Book a Call CTA */}
                  <div className="space-y-1.5 pt-0.5" onClick={(e) => e.stopPropagation()}>
                    <button
                      type="button"
                      onClick={() => {
                        setCallBookedNotice(true);
                        setTimeout(() => setCallBookedNotice(false), 3500);
                      }}
                      className="w-full py-2.5 px-4 rounded-full bg-[#FF6B00] hover:bg-[#E65100] text-white text-xs font-bold shadow-orange-glow flex items-center justify-center gap-2 transition-all cursor-pointer"
                    >
                      <PhoneCall size={13} />
                      <span>
                        {callBookedNotice
                          ? 'Request Noted — Reach Out Above!'
                          : 'Host an Event - Book a Call'}
                      </span>
                      <ChevronRight size={14} />
                    </button>
                    <p className="text-[10px] text-gray-400 text-center font-medium">
                      Tap anywhere on card to flip back
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================
          RIGHT PANEL: LOG IN / CREATE ACCOUNT FORM
          ======================================================== */}
      <div className="flex flex-col justify-center items-center px-6 sm:px-12 py-8 bg-white dark:bg-[#0B1120] transition-colors duration-300">
        <div className="w-full max-w-[430px] space-y-5">
          {/* Heading, Theme Toggle & Subtitle */}
          <div className="space-y-1">
            <div className="flex items-center justify-between gap-4">
              <h1 className="text-[28px] sm:text-3xl font-black text-[#111827] tracking-tight">
                {authMode === 'login' ? 'Log in' : 'Create Account'}
              </h1>
              <DayNightToggle
                size="sm"
                isNight={isDark}
                onChange={(_, nextNight) => setTheme(nextNight ? 'dark' : 'light')}
                ariaLabel="Switch between Day and Night theme"
              />
            </div>
            {authMode === 'login' ? (
              <p className="text-xs text-[#6B7280]">
                By logging in, you agree to our{' '}
                <button
                  type="button"
                  onClick={() =>
                    setInfoNotice('Campus portal Terms of Use apply to all JNNCE students & faculty.')
                  }
                  className="font-bold text-[#111827] hover:underline cursor-pointer"
                >
                  Terms of Use
                </button>
                .
              </p>
            ) : (
              <p className="text-xs text-[#6B7280]">
                Sign up for EventHub to explore and manage campus events.
              </p>
            )}
          </div>

          {authMode === 'login' ? (
            /* ==================== LOG IN FORM ==================== */
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-[#111827]">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    const val = e.target.value;
                    setEmail(val);
                    setRole(detectRoleFromEmail(val, role));
                  }}
                  placeholder="Your email"
                  className="w-full px-4 py-3 text-sm bg-white rounded-xl border border-[#E5E7EB] text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#FFEDD5] focus:border-[#FF6B00] transition-all"
                />
                <p className="text-[11px] text-[#6B7280]">
                  Enter your institutional or registered email.
                </p>
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-semibold text-[#111827]">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setInfoNotice('Use Demo Login IDs below or click Direct Access to enter immediately.')
                    }
                    className="text-xs font-bold text-[#FF6B00] hover:underline cursor-pointer"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-4 pr-11 py-3 text-sm bg-white rounded-xl border border-[#E5E7EB] text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#FFEDD5] focus:border-[#FF6B00] transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </div>

              {infoNotice && (
                <div className="text-[11px] font-medium text-[#FF6B00] bg-[#FFF7ED] border border-[#FFEDD5] rounded-xl px-3 py-2">
                  {infoNotice}
                </div>
              )}

              {/* Primary Log in Pill Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-full bg-[#FF6B00] hover:bg-[#E65100] text-white text-sm font-bold shadow-orange-glow transition-all cursor-pointer disabled:opacity-70"
              >
                {isSubmitting ? 'Signing in...' : 'Log in'}
              </button>

              {/* Green Direct Access to Main Page Button */}
              {onExploreDirectly && (
                <button
                  type="button"
                  onClick={onExploreDirectly}
                  className="w-full py-3.5 rounded-full bg-[#149E72] hover:bg-[#0F855F] text-white text-sm font-bold shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer group"
                >
                  <Zap size={15} className="fill-current" />
                  <span>Direct Access to Main Page (Skip Login)</span>
                  <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
                </button>
              )}

              {/* DEMO LOGIN IDS Box */}
              <div className="rounded-2xl bg-[#FFFBF5] border border-[#FED7AA] p-4 space-y-3">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-extrabold uppercase tracking-wider text-[#FF6B00] flex items-center gap-1.5">
                    <Sparkles size={13} />
                    <span>DEMO LOGIN IDS:</span>
                  </span>
                  <span className="text-[#9CA3AF] font-medium">Click to Auto-fill</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleAutoFill('student')}
                    className={`text-left p-3 rounded-xl bg-white border transition-all cursor-pointer group ${
                      role === 'student' && email === 'student@jnnce.ac.in'
                        ? 'border-[#FF6B00] ring-1 ring-[#FFEDD5]'
                        : 'border-[#E5E7EB] hover:border-[#FF6B00]'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#111827]">
                      <GraduationCap size={14} className="text-[#FF6B00]" />
                      <span>Student ID</span>
                    </div>
                    <div className="text-[11px] font-mono text-[#6B7280] mt-0.5 truncate">
                      student@jnnce.ac.in
                    </div>
                    <div className="text-[11px] font-bold text-[#FF6B00] mt-1.5 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                      <span>Auto-fill</span>
                      <ArrowRight size={11} />
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleAutoFill('faculty')}
                    className={`text-left p-3 rounded-xl bg-white border transition-all cursor-pointer group ${
                      role === 'faculty' && email === 'faculty@jnnce.ac.in'
                        ? 'border-[#FF6B00] ring-1 ring-[#FFEDD5]'
                        : 'border-[#E5E7EB] hover:border-[#FF6B00]'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#111827]">
                      <Shield size={14} className="text-[#FF6B00]" />
                      <span>Faculty ID</span>
                    </div>
                    <div className="text-[11px] font-mono text-[#6B7280] mt-0.5 truncate">
                      faculty@jnnce.ac.in
                    </div>
                    <div className="text-[11px] font-bold text-[#FF6B00] mt-1.5 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                      <span>Auto-fill</span>
                      <ArrowRight size={11} />
                    </div>
                  </button>
                </div>
              </div>
            </form>
          ) : (
            /* ==================== CREATE ACCOUNT FORM ==================== */
            <form onSubmit={handleSubmit} className="space-y-3.5">
              {/* Full Name */}
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-[#111827]">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g., Arjun Kumar"
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white rounded-xl border border-[#E5E7EB] text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#FFEDD5] focus:border-[#FF6B00] transition-all"
                />
              </div>

              {/* Institutional / College Email + Verify */}
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-[#111827]">
                  Institutional / College Email
                </label>
                <div className="relative flex items-center">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setEmailVerified(false);
                    }}
                    placeholder="e.g., student@jnnce.ac.in"
                    className="w-full pl-3.5 pr-20 py-2.5 text-xs sm:text-sm bg-white rounded-xl border border-[#E5E7EB] text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#FFEDD5] focus:border-[#FF6B00] transition-all"
                  />
                  <button
                    type="button"
                    onClick={handleVerifyEmail}
                    className={`absolute right-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold transition-colors cursor-pointer flex items-center gap-1 ${
                      emailVerified
                        ? 'bg-[#ECFDF5] text-[#10B981] border border-emerald-200'
                        : 'bg-[#FF6B00] hover:bg-[#E65100] text-white'
                    }`}
                  >
                    {emailVerified ? (
                      <>
                        <CheckCircle2 size={11} />
                        <span>Verified</span>
                      </>
                    ) : (
                      <span>Verify</span>
                    )}
                  </button>
                </div>
              </div>

              {/* Phone Number & College Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-[#111827]">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g., +919845012345"
                      className="w-full pl-8 pr-3 py-2.5 text-xs bg-white rounded-xl border border-[#E5E7EB] text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#FFEDD5] focus:border-[#FF6B00]"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-[#111827]">
                    College Name
                  </label>
                  <input
                    type="text"
                    required
                    value={collegeName}
                    onChange={(e) => setCollegeName(e.target.value)}
                    placeholder="e.g., JNNCE"
                    className="w-full px-3.5 py-2.5 text-xs bg-white rounded-xl border border-[#E5E7EB] text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#FFEDD5] focus:border-[#FF6B00]"
                  />
                </div>
              </div>

              {/* Department & Password */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-[#111827]">
                    Department
                  </label>
                  <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full px-3 py-2.5 text-xs bg-white rounded-xl border border-[#E5E7EB] text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#FFEDD5] focus:border-[#FF6B00]"
                  >
                    {DEPARTMENTS.map((dept) => (
                      <option key={dept} value={dept}>
                        {dept}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-[#111827]">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="e.g., Password@123"
                      className="w-full pl-3.5 pr-9 py-2.5 text-xs bg-white rounded-xl border border-[#E5E7EB] text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#FFEDD5] focus:border-[#FF6B00]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Select your role */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-semibold text-[#111827]">
                    Select your role
                  </label>
                  <span className="text-[11px] font-bold text-[#EF4444]">* Required</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setRole('student')}
                    className={`relative p-3 rounded-xl border text-center flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      role === 'student'
                        ? 'border-[#FF6B00] bg-[#FFF7ED] text-[#111827] shadow-2xs'
                        : 'border-[#E5E7EB] bg-white text-[#6B7280] hover:border-gray-300'
                    }`}
                  >
                    <span
                      className={`w-3.5 h-3.5 rounded-full border absolute top-2 right-2 flex items-center justify-center ${
                        role === 'student'
                          ? 'border-[#FF6B00] bg-[#FF6B00]'
                          : 'border-gray-300 bg-white'
                      }`}
                    >
                      {role === 'student' && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                    </span>
                    <GraduationCap
                      size={18}
                      className={role === 'student' ? 'text-[#FF6B00]' : 'text-gray-400'}
                    />
                    <span className="text-xs font-bold">Student</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setRole('faculty')}
                    className={`relative p-3 rounded-xl border text-center flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      role === 'faculty'
                        ? 'border-[#FF6B00] bg-[#FFF7ED] text-[#111827] shadow-2xs'
                        : 'border-[#E5E7EB] bg-white text-[#6B7280] hover:border-gray-300'
                    }`}
                  >
                    <span
                      className={`w-3.5 h-3.5 rounded-full border absolute top-2 right-2 flex items-center justify-center ${
                        role === 'faculty'
                          ? 'border-[#FF6B00] bg-[#FF6B00]'
                          : 'border-gray-300 bg-white'
                      }`}
                    >
                      {role === 'faculty' && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                    </span>
                    <Shield
                      size={18}
                      className={role === 'faculty' ? 'text-[#FF6B00]' : 'text-gray-400'}
                    />
                    <span className="text-xs font-bold">Faculty</span>
                  </button>
                </div>
              </div>

              {infoNotice && (
                <div className="text-[11px] font-medium text-[#FF6B00] bg-[#FFF7ED] border border-[#FFEDD5] rounded-xl px-3 py-2">
                  {infoNotice}
                </div>
              )}

              {/* Create Account Pill Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-full bg-[#FF6B00] hover:bg-[#E65100] text-white text-sm font-bold shadow-orange-glow transition-all cursor-pointer disabled:opacity-70"
              >
                {isSubmitting ? 'Creating Account...' : 'Create Account'}
              </button>
            </form>
          )}

          {/* Bottom Switch & Privacy Policy */}
          <div className="text-center space-y-2.5 pt-1">
            <p className="text-xs text-[#6B7280]">
              {authMode === 'login' ? (
                <>
                  Don&apos;t have an account?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode('signup');
                      setInfoNotice('');
                    }}
                    className="font-bold text-[#FF6B00] hover:underline cursor-pointer"
                  >
                    Create Account
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode('login');
                      setInfoNotice('');
                    }}
                    className="font-bold text-[#FF6B00] hover:underline cursor-pointer"
                  >
                    Log in
                  </button>
                </>
              )}
            </p>

            {authMode === 'login' && (
              <p className="text-[11px] text-[#9CA3AF]">
                For more information, please see our{' '}
                <button
                  type="button"
                  onClick={() =>
                    setInfoNotice('Your campus credentials are stored locally only when you sign in.')
                  }
                  className="font-bold text-[#6B7280] hover:underline cursor-pointer"
                >
                  Privacy Policy
                </button>
                .
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

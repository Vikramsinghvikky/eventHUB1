import React, { useState } from 'react';
import {
  Calendar,
  MapPin,
  ArrowRight,
  Flame,
  Users,
  Trophy,
  Sparkles,
  Zap,
  ArrowDown,
  Instagram,
  Youtube,
  Play,
  Pause,
  RotateCcw
} from 'lucide-react';

export default function HeroShowcaseSection({
  events,
  onQuickRegister,
  onExploreEvents,
  onHostEvent
}) {
  // Strictly take the 5 featured event advertisements
  const featured5 = events.slice(0, 5);

  const [isPaused, setIsPaused] = useState(false);
  const [scrollSpeed, setScrollSpeed] = useState('normal'); // 'normal' (40s) | 'slow' (60s)

  // Duplicate for seamless infinite continuous anti-clockwise loop without any gap or rewind
  const marqueeItems = [...featured5, ...featured5, ...featured5];

  // Custom visual compositions & editorial highlights for each of the strictly 5 featured events
  const bannerVisuals = [
    {
      clubTag: 'AIML FORUM',
      categoryBadge: 'FLAGSHIP HACKATHON',
      prize: '₹1,50,000 Prize Pool',
      bgGradient: 'from-[#140D07] via-[#241306] to-[#FF6B00]',
      accentGlow: 'rgba(255,107,0,0.4)',
      visualBadge: '24H',
      visualSubtext: 'Non-stop AI Build',
      themeIcon: Zap,
    },
    {
      clubTag: 'DEPT OF CSE & AIML',
      categoryBadge: 'TECH SYMPOSIUM',
      prize: '₹50,000 in Prizes',
      bgGradient: 'from-[#0A101D] via-[#121B35] to-[#2563EB]',
      accentGlow: 'rgba(37,99,235,0.4)',
      visualBadge: '14+',
      visualSubtext: 'Paper Tracks',
      themeIcon: Sparkles,
    },
    {
      clubTag: 'SAE JNNCE RACING',
      categoryBadge: 'MOTORSPORT GP',
      prize: '₹75,000 Championship',
      bgGradient: 'from-[#160808] via-[#2B0E0E] to-[#DC2626]',
      accentGlow: 'rgba(220,38,38,0.4)',
      visualBadge: '850M',
      visualSubtext: 'Circuit Track',
      themeIcon: Flame,
    },
    {
      clubTag: 'CAMPUS STUDENT COUNCIL',
      categoryBadge: 'ANNUAL MEGA FEST',
      prize: 'Battle of Bands Pro',
      bgGradient: 'from-[#12081C] via-[#220E38] to-[#7C3AED]',
      accentGlow: 'rgba(124,58,237,0.4)',
      visualBadge: '18',
      visualSubtext: 'Live Bands Arena',
      themeIcon: Trophy,
    },
    {
      clubTag: 'GDSC & IEEE CHAPTER',
      categoryBadge: 'PRODUCT BUILDATHON',
      prize: '₹60,000 Grant Fund',
      bgGradient: 'from-[#061813] via-[#0A2D23] to-[#059669]',
      accentGlow: 'rgba(5,150,105,0.4)',
      visualBadge: '48H',
      visualSubtext: 'UI Jam Challenge',
      themeIcon: Zap,
    },
  ];

  return (
    <section className="relative min-h-[calc(100dvh-4rem)] sm:min-h-0 flex flex-col justify-between pt-4 sm:pt-8 pb-4 sm:pb-12 overflow-hidden bg-[#F8F9FA] select-none border-b border-[#E5E7EB] w-full max-w-[100vw]">
      {/* Background Subtle Geometric Grid Mesh */}
      <div
        className="absolute inset-0 pointer-events-none opacity-45"
        style={{
          backgroundImage: 'radial-gradient(#CBD5E1 1.2px, transparent 1.2px)',
          backgroundSize: '24px 24px',
        }}
      />

      {/* Soft Ambient Radial #FF6B00 Orange Glow Behind Center Stage */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[720px] h-[240px] sm:h-[380px] bg-gradient-to-r from-orange-400/20 via-[#FF6B00]/15 to-amber-400/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 text-center space-y-4 sm:space-y-6 w-full flex flex-col justify-between flex-1">
        {/* ========================================================
            1. TOP HERO HEADLINE & ACTION PILLS
            ======================================================== */}
        <div className="max-w-3xl mx-auto space-y-2 sm:space-y-3 pt-1">
          {/* Punchy 3-word Headline: "Discover. Register. Lead." */}
          <h1 className="text-2xl sm:text-5xl md:text-6xl font-black tracking-tight text-[#111827] leading-[1.1]">
            Discover. Register. Lead.
          </h1>

          {/* Muted Subtitle */}
          <p className="text-[11px] sm:text-sm text-[#6B7280] font-medium max-w-md mx-auto leading-relaxed px-2">
            The smart campus event showcase powered by EventHub AI—explore live fests, hackathons, and workshops.
          </p>

          {/* Two Centered Action Pills Side-by-Side */}
          <div className="pt-0.5 flex items-center justify-center gap-2.5">
            <button
              onClick={onExploreEvents}
              className="px-4 sm:px-6 py-2 sm:py-2.5 rounded-full bg-[#FF6B00] hover:bg-[#E65100] text-white text-xs sm:text-sm font-bold shadow-orange-glow transition-all flex items-center gap-1.5 sm:gap-2 group cursor-pointer"
            >
              <span>Explore Events</span>
              <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
            </button>

            <button
              onClick={onHostEvent}
              className="px-4 sm:px-6 py-2 sm:py-2.5 rounded-full bg-white hover:bg-gray-50 border border-[#E5E7EB] text-[#111827] text-xs sm:text-sm font-bold shadow-snow transition-all cursor-pointer"
            >
              Host an Event
            </button>
          </div>
        </div>

        {/* ========================================================
            2. CONTINUOUS CIRCULAR ANTI-CLOCKWISE PROMOTIONAL BANNER CONVEYOR
            (Moves continuously in an infinite circle, does NOT pause for 2-3s,
             and after the 5th ad seamlessly continues in anti-clockwise flow!)
            ======================================================== */}
        <div className="relative w-full max-w-[1340px] mx-auto pt-1 sm:pt-2 pb-1 overflow-hidden">
          {/* Control & Mode Indicator Bar */}
          <div className="flex flex-col sm:flex-row items-center sm:justify-between gap-1.5 sm:gap-2 px-2 sm:px-6 mb-2 text-xs">
            {/* Live Circular Mode Pill */}
            <div className="flex items-center gap-1.5">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FFF7ED] text-[#FF6B00] border border-[#FFEDD5] text-[9px] sm:text-[10px] font-black uppercase tracking-wider shadow-2xs">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B00] animate-pulse" />
                Anti-Clockwise Flow
              </span>
              <span className="text-[10px] text-[#6B7280] font-mono">
                (Strictly 5 Featured Ads)
              </span>
            </div>

            {/* Quick Interactive Pause/Resume & Speed Toggles */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setScrollSpeed((prev) => (prev === 'normal' ? 'slow' : 'normal'))}
                className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-lg bg-white hover:bg-gray-50 border border-[#E5E7EB] text-[10px] sm:text-[11px] font-bold text-[#6B7280] hover:text-[#111827] transition-all cursor-pointer shadow-2xs"
                title="Toggle circular scrolling speed"
              >
                <span>Speed: {scrollSpeed === 'normal' ? 'Normal (1x)' : 'Relaxed (0.6x)'}</span>
              </button>

              <button
                onClick={() => setIsPaused((prev) => !prev)}
                className={`px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-lg border text-[10px] sm:text-[11px] font-bold transition-all flex items-center gap-1 cursor-pointer shadow-2xs ${
                  isPaused
                    ? 'bg-[#FF6B00] text-white border-[#FF6B00]'
                    : 'bg-white text-[#6B7280] hover:text-[#111827] border-[#E5E7EB] hover:bg-gray-50'
                }`}
                title={isPaused ? 'Resume continuous motion' : 'Pause motion to inspect'}
              >
                {isPaused ? <Play size={10} className="fill-current" /> : <Pause size={10} className="fill-current" />}
                <span>{isPaused ? 'Resume' : 'Pause'}</span>
              </button>
            </div>
          </div>

          {/* Horizontal Track Wrapper (Crisp, 100% visible edge-to-edge, zero white blur or fade masks) */}
          <div className="relative w-full overflow-hidden py-2">
            {/* The Continuous Infinite Marquee Conveyor */}
            <div
              className={`flex gap-6 sm:gap-8 items-center ${isPaused ? '' : 'animate-marquee-continuous'}`}
              style={{
                animationPlayState: isPaused ? 'paused' : 'running',
                animationDuration: scrollSpeed === 'normal' ? '38s' : '58s',
              }}
            >
              {marqueeItems.map((event, idx) => {
                const uniqueIndex = idx % featured5.length;
                const visual = bannerVisuals[uniqueIndex] || bannerVisuals[0];
                const IconComponent = visual.themeIcon;
                const formattedDate = new Date(event.startDate).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                });

                return (
                  <div
                    key={`${event.id}-${idx}`}
                    className={`preserve-light-surface w-[86vw] max-w-[960px] sm:w-[86vw] sm:max-w-[1020px] md:w-[1080px] h-[210px] sm:h-[260px] md:h-[290px] rounded-3xl overflow-hidden flex-shrink-0 relative shadow-xl border border-white/20 bg-gradient-to-r ${visual.bgGradient} flex items-center group/card transition-transform hover:scale-[1.01]`}
                  >
                    {/* Subtle Background Geometric Pattern (Zero white haze) */}
                    <div
                      className="absolute inset-0 opacity-10 pointer-events-none"
                      style={{
                        backgroundImage:
                          'linear-gradient(45deg, rgba(255,255,255,0.06) 25%, transparent 25%, transparent 50%, rgba(255,255,255,0.06) 50%, rgba(255,255,255,0.06) 75%, transparent 75%, transparent)',
                        backgroundSize: '30px 30px',
                      }}
                    />

                    {/* Dark gradient overlay for ultra-crisp typography */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none" />

                    {/* Top Slide Counter Badge (01 / 05) - Crisp Solid */}
                    <div className="absolute top-3 sm:top-4 right-4 sm:right-7 z-20 flex items-center gap-1 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-black/60 border border-white/20 text-[10px] sm:text-[11px] font-mono font-bold text-white/90">
                      <span className="text-[#FF6B00]">0{uniqueIndex + 1}</span>
                      <span className="text-white/40">/</span>
                      <span>05</span>
                    </div>

                    {/* Split Editorial Layout Container */}
                    <div className="w-full h-full flex items-center justify-between px-4 sm:px-10 md:px-12 relative z-10 gap-4 sm:gap-6">
                      {/* LEFT SIDE: Rich Visual / Graphic Composition */}
                      <div className="hidden sm:flex items-center justify-center w-5/12 lg:w-4/12 h-full relative">
                        {/* Ambient Glowing Halo */}
                        <div
                          className="w-44 h-44 sm:w-52 sm:h-52 rounded-full blur-2xl absolute pointer-events-none"
                          style={{ backgroundColor: visual.accentGlow }}
                        />

                        {/* Graphic Showcase Badge Card (Crisp Solid Dark Badge, Zero White Blur) */}
                        <div className="relative p-5 rounded-2xl bg-black/60 border border-white/20 shadow-2xl flex flex-col items-center justify-center text-center transform -rotate-2 group-hover/card:rotate-0 transition-transform">
                          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-tr from-[#FF6B00] to-amber-300 flex items-center justify-center text-white shadow-orange-glow mb-2">
                            <IconComponent size={30} className="fill-current" />
                          </div>
                          <span className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-none">
                            {visual.visualBadge}
                          </span>
                          <span className="text-[11px] font-bold text-orange-200 uppercase tracking-wider mt-0.5">
                            {visual.visualSubtext}
                          </span>
                          <span className="mt-2 text-[10px] font-mono px-2 py-0.5 rounded-full bg-black/50 text-white border border-white/20 font-semibold">
                            {visual.prize}
                          </span>
                        </div>
                      </div>

                      {/* RIGHT SIDE: Bold Display Typography & CTA */}
                      <div className="w-full sm:w-7/12 lg:w-8/12 flex flex-col justify-center text-left space-y-1.5 sm:space-y-3">
                        {/* Top Badges Row */}
                        <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                          <span className="text-[9px] sm:text-[11px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#FF6B00] text-white shadow-sm">
                            {visual.clubTag}
                          </span>
                          <span className="text-[9px] sm:text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-black/50 text-white border border-white/20">
                            {visual.categoryBadge}
                          </span>
                          <span className="text-[9px] sm:text-[10px] font-bold text-[#10B981] bg-black/60 px-2 py-0.5 rounded-md border border-emerald-500/30">
                            ● LIVE
                          </span>
                        </div>

                        {/* Huge Event Highlight Headline */}
                        <h2 className="text-xl sm:text-3xl md:text-4xl lg:text-[40px] font-black text-white tracking-tight leading-tight line-clamp-1 drop-shadow-md">
                          {event.title}
                        </h2>

                        {/* Subtitle / Highlight */}
                        <p className="text-[11px] sm:text-sm text-gray-200 font-medium line-clamp-1 max-w-xl">
                          {event.subtitle || event.description}
                        </p>

                        {/* Metadata Badges & Register Button */}
                        <div className="pt-1 sm:pt-2 flex flex-wrap items-center gap-2.5 sm:gap-4">
                          {/* Date & Venue Pill */}
                          <div className="hidden sm:flex items-center gap-2 text-xs text-white/90 bg-black/60 px-3 py-1.5 rounded-xl border border-white/15">
                            <Calendar size={13} className="text-[#FF6B00]" />
                            <span className="font-semibold">{formattedDate}</span>
                            <span className="text-white/40">•</span>
                            <MapPin size={13} className="text-[#FF6B00]" />
                            <span className="truncate max-w-[130px] lg:max-w-xs">{event.venue.split(',')[0]}</span>
                          </div>

                          {/* Sleek "Register Now" Pill Button */}
                          <button
                            onClick={() => onQuickRegister(event)}
                            className="px-4 sm:px-6 py-2 sm:py-2.5 rounded-full bg-white text-[#111827] hover:bg-[#FF6B00] hover:text-white text-xs sm:text-sm font-black transition-all shadow-xl flex items-center gap-1.5 sm:gap-2 group/btn cursor-pointer"
                          >
                            <span>Register Now</span>
                            <ArrowRight
                              size={13}
                              className="text-[#FF6B00] group-hover/btn:text-white transition-all group-hover/btn:translate-x-1"
                            />
                          </button>

                          <span className="text-[11px] sm:text-xs font-bold text-orange-200 font-mono">
                            {event.registrationFee === 0 ? 'Free Entry' : `₹${event.registrationFee} / Team`}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ========================================================
            3. BOTTOM SOCIAL STRIP & SCROLL EXPLORE INDICATOR
            ======================================================== */}
        <div className="pt-1 sm:pt-2 pb-1 flex items-center justify-between gap-3 max-w-5xl mx-auto text-xs text-[#9CA3AF] border-t border-[#E5E7EB]/80 w-full px-2">
          {/* Social Icons */}
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-[#6B7280] text-[11px] sm:text-xs">Social:</span>

            {/* Instagram */}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-7 h-7 rounded-lg border border-[#E5E7EB] bg-white text-gray-500 hover:text-[#FF6B00] hover:border-orange-200 hover:bg-[#FFF7ED] flex items-center justify-center transition-all shadow-2xs group"
            >
              <Instagram size={13} className="transition-transform group-hover:scale-110" />
            </a>

            {/* X (formerly Twitter) */}
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X (formerly Twitter)"
              className="w-7 h-7 rounded-lg border border-[#E5E7EB] bg-white text-gray-500 hover:text-[#111827] hover:border-gray-300 hover:bg-gray-50 flex items-center justify-center transition-all shadow-2xs group"
            >
              <svg className="w-3 h-3 fill-current transition-transform group-hover:scale-110" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>

            {/* YouTube */}
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="w-7 h-7 rounded-lg border border-[#E5E7EB] bg-white text-gray-500 hover:text-[#EF4444] hover:border-red-200 hover:bg-red-50 flex items-center justify-center transition-all shadow-2xs group"
            >
              <Youtube size={14} className="transition-transform group-hover:scale-110" />
            </a>
          </div>

          {/* Scroll to explore */}
          <button
            onClick={onExploreEvents}
            className="flex items-center gap-1.5 font-bold text-xs text-[#6B7280] hover:text-[#FF6B00] transition-colors group cursor-pointer"
          >
            <span>Scroll to explore</span>
            <ArrowDown size={14} className="text-[#FF6B00] group-hover:translate-y-1 transition-transform animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  );
}

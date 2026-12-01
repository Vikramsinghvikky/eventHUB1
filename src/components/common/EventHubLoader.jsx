import React, { useState, useEffect, useRef, createContext, useContext } from 'react';
import { Calendar, Sparkles, ArrowRight } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

// Loader Context for app-wide triggering
const PageLoaderContext = createContext({
  triggerLoader: () => {},
  isLoading: false,
  progress: 0,
});

export const usePageLoader = () => useContext(PageLoaderContext);

export function PageLoaderProvider({ children }) {
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [breakCallback, setBreakCallback] = useState(null);
  const [completeCallback, setCompleteCallback] = useState(null);

  const triggerLoader = (onBreak, onComplete) => {
    setProgress(0);
    setIsLoading(true);
    setBreakCallback(() => onBreak);
    setCompleteCallback(() => onComplete);
  };

  const handleBreak = () => {
    if (breakCallback) {
      breakCallback();
      setBreakCallback(null);
    }
  };

  const handleComplete = () => {
    setIsLoading(false);
    setProgress(0);
    if (completeCallback) {
      completeCallback();
      setCompleteCallback(null);
    }
  };

  return (
    <PageLoaderContext.Provider value={{ triggerLoader, isLoading, progress }}>
      {children}
      {isLoading && (
        <EventHubLoader
          isLoading={isLoading}
          onBreak={handleBreak}
          onComplete={handleComplete}
        />
      )}
    </PageLoaderContext.Provider>
  );
}

// 4 Clean Smooth Quadrants (Zero Jagged Cracks)
// Together these 4 parts seamlessly cover 100% of the ID card before smoothly parting
const SHARD_TL = 'polygon(0% 0%, 50% 0%, 50% 50%, 0% 50%)';
const SHARD_TR = 'polygon(50% 0%, 100% 0%, 100% 50%, 50% 50%)';
const SHARD_BL = 'polygon(0% 50%, 50% 50%, 50% 100%, 0% 100%)';
const SHARD_BR = 'polygon(50% 50%, 100% 50%, 100% 100%, 50% 100%)';

export default function EventHubLoader({
  isLoading = true,
  progress: controlledProgress,
  onBreak,
  onComplete,
  duration = 1600
}) {
  const { isDark } = useTheme();
  const [internalProgress, setInternalProgress] = useState(controlledProgress ?? 0);
  const [stage, setStage] = useState('loading'); // 'loading' | 'breaking' | 'revealed'

  const currentProgress = controlledProgress !== undefined ? controlledProgress : internalProgress;
  const sequenceTriggeredRef = useRef(false);
  const timersRef = useRef([]);
  const onBreakRef = useRef(onBreak);
  const onCompleteRef = useRef(onComplete);

  // Keep callback refs fresh without re-triggering effects
  useEffect(() => {
    onBreakRef.current = onBreak;
    onCompleteRef.current = onComplete;
  });

  const clearAllTimers = () => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
  };

  // Clean up timers on unmount
  useEffect(() => {
    return () => clearAllTimers();
  }, []);

  // Auto-progress simulation if progress is not controlled externally
  useEffect(() => {
    if (controlledProgress !== undefined) return;
    if (!isLoading) return;

    sequenceTriggeredRef.current = false;
    clearAllTimers();
    setInternalProgress(0);
    setStage('loading');

    let startTime = performance.now();
    let animId;

    const tick = (now) => {
      const elapsed = now - startTime;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setInternalProgress(pct);

      if (pct < 100) {
        animId = requestAnimationFrame(tick);
      }
    };

    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [controlledProgress, isLoading, duration]);

  // Break-Open Sequence:
  // 1. Loading hits 100% -> Card breaks and pieces shatter to ALL sides (0ms)
  // 2. Next page mounts underneath as shards fly outward (280ms)
  // 3. Shards scatter completely, loader unmounts, next page appears (580ms)
  useEffect(() => {
    if (currentProgress >= 100 && !sequenceTriggeredRef.current && stage === 'loading') {
      sequenceTriggeredRef.current = true;

      // Card breaks! Shards and pieces fly to all sides!
      setStage('breaking');

      // As the pieces fly to all sides, prepare and mount the next page
      const mountTimer = setTimeout(() => {
        if (onBreakRef.current) {
          onBreakRef.current();
        }
      }, 280);
      timersRef.current.push(mountTimer);

      // After pieces fly past all sides, complete transition and reveal next page cleanly
      const completeTimer = setTimeout(() => {
        setStage('revealed');
        if (onCompleteRef.current) {
          onCompleteRef.current();
        }
      }, 580);
      timersRef.current.push(completeTimer);
    }
  }, [currentProgress, stage]);

  const handleSkip = () => {
    clearAllTimers();
    setStage('revealed');
    if (onBreakRef.current) onBreakRef.current();
    if (onCompleteRef.current) onCompleteRef.current();
  };

  // Completely unmount if revealed or not loading
  if (stage === 'revealed' || !isLoading) {
    return null;
  }

  // Continuous Speed-Synced Shake (@keyframes fastCardShake)
  // 0%–40%: brisk shake (0.40s, -3.5deg to 3.5deg)
  // 41%–80%: faster shake (0.22s, -5deg to 5deg)
  // 81%–99%: high-speed rapid shake (0.12s, -6.5deg to 6.5deg)
  let shakeClass = '';
  if (stage === 'loading') {
    if (currentProgress <= 40) {
      shakeClass = 'shake-slow';
    } else if (currentProgress <= 80) {
      shakeClass = 'shake-med';
    } else {
      shakeClass = 'shake-fast';
    }
  }

  // Card Content Component rendered identically inside all shard clip-paths
  // Card Content Component rendered identically inside all shard clip-paths (Exact Match to Photo)
  const renderCardContent = () => (
    <div
      className={`w-[335px] sm:w-[355px] rounded-[32px] border shadow-[0_22px_70px_-15px_rgba(0,0,0,0.38)] overflow-hidden text-left select-none relative ${
        isDark ? 'bg-[#111827] border-white/15' : 'bg-white border-white/50'
      }`}
    >
      {/* Horizontal Laser Scanner Beam sweeping rapidly across the card face during loading */}
      {stage === 'loading' && (
        <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#FF6B00] to-transparent shadow-[0_0_14px_#FF6B00] animate-laser-scan pointer-events-none z-30" />
      )}

      {/* Top Header Band with Centered Punch Hole Slot (Matches Photo) */}
      <div className="bg-[#FF6B00] pt-2.5 pb-4 px-6 flex flex-col justify-center">
        {/* Punch Hole Slot */}
        <div className="w-12 h-2.5 bg-[#111827] rounded-full ring-2 ring-white/50 shadow-inner mx-auto mb-3" />

        {/* Header Content Row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center text-white shadow-xs">
              <Calendar size={16} className="fill-current" />
            </div>
            <span className="font-black text-white text-lg tracking-tight">
              EVENTHUB
            </span>
          </div>
          <span className="text-[11px] font-black uppercase tracking-wider text-white bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full border border-white/30">
            OFFICIAL PASS
          </span>
        </div>
      </div>

      {/* Center Body (Exact Match to Photo) */}
      <div
        className={`px-6 pt-7 pb-5 text-center flex flex-col items-center relative ${
          isDark ? 'bg-[#111827]' : 'bg-white'
        }`}
      >
        {/* Soft-Curved Rounded Square Icon Container */}
        <div
          className={`w-20 h-20 rounded-[22px] border-2 flex items-center justify-center shadow-[0_8px_25px_rgba(255,107,0,0.12)] relative mb-3.5 ${
            isDark
              ? 'border-orange-500/40 bg-[#1E293B]'
              : 'border-orange-200/90 bg-white'
          }`}
        >
          <Calendar size={36} className="text-[#FF6B00]" />
          <Sparkles size={14} className="text-[#FF6B00] absolute top-2 right-2 animate-spin" />
        </div>

        {/* Title: EventHub */}
        <h3
          className={`text-2xl font-black tracking-tight leading-none mb-1.5 ${
            isDark ? 'text-white' : 'text-[#111827]'
          }`}
        >
          EventHub
        </h3>

        {/* Tagline: "Where Campus Culture Connects." */}
        <p className={`text-sm font-bold mb-2 ${isDark ? 'text-gray-100' : 'text-[#111827]'}`}>
          &ldquo;Where Campus Culture <span className="text-[#FF6B00]">Connects</span>.&rdquo;
        </p>

        {/* Description: Discover upcoming events... */}
        <p
          className={`text-xs max-w-[270px] leading-relaxed mb-4 font-medium ${
            isDark ? 'text-gray-400' : 'text-gray-500'
          }`}
        >
          Discover upcoming events, collaborate with teams, and never miss out on campus action.
        </p>

        {/* Loading Progress Bar & Percentage */}
        <div className="w-full space-y-1.5 pt-1">
          <div className="flex items-center justify-between text-xs font-mono font-black px-1">
            <span className={isDark ? 'text-gray-200' : 'text-gray-700'}>
              Loading EventHub...
            </span>
            <span className="text-[#FF6B00]">{currentProgress}%</span>
          </div>

          <div
            className={`w-full h-2 rounded-full overflow-hidden p-0.5 border shadow-inner ${
              isDark
                ? 'bg-white/10 border-white/15'
                : 'bg-orange-100 border-orange-200/60'
            }`}
          >
            <div
              className="h-full rounded-full bg-[#FF6B00] transition-all duration-75 ease-out shadow-[0_0_8px_#FF6B00]"
              style={{ width: `${currentProgress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Bottom ID Card Metadata & Barcode Footer (Exact Match to Photo) */}
      <div
        className={`px-6 py-4 border-t ${
          isDark ? 'bg-[#111827] border-gray-800' : 'bg-white border-gray-100'
        }`}
      >
        {/* 3-Column Metadata Row */}
        <div
          className={`grid grid-cols-3 gap-2 pb-3 border-b text-left ${
            isDark ? 'border-gray-800' : 'border-gray-100'
          }`}
        >
          <div>
            <span className="text-[9px] text-gray-400 block font-bold tracking-wider">PLATFORM</span>
            <strong className={`text-xs font-extrabold ${isDark ? 'text-white' : 'text-[#111827]'}`}>
              EVENTHUB
            </strong>
          </div>
          <div className="text-center">
            <span className="text-[9px] text-gray-400 block font-bold tracking-wider">ACCESS</span>
            <strong className="text-xs font-black text-[#FF6B00]">ALL CAMPUS</strong>
          </div>
          <div className="text-right">
            <span className="text-[9px] text-gray-400 block font-bold tracking-wider">PASS</span>
            <strong className={`text-xs font-extrabold ${isDark ? 'text-white' : 'text-[#111827]'}`}>
              OFFICIAL 2026
            </strong>
          </div>
        </div>

        {/* Bottom Barcode & Flip For More Button */}
        <div className="pt-3 flex items-center justify-between">
          {/* Decorative vertical barcode */}
          <div className="flex items-center gap-0.5 h-7">
            {[4, 1.5, 3, 5, 1.5, 4, 3, 1.5, 5, 3, 1.5, 4, 2, 3].map((w, i) => (
              <div
                key={i}
                className={`h-full rounded-2xs ${isDark ? 'bg-white/90' : 'bg-[#111827]'}`}
                style={{ width: `${w}px` }}
              />
            ))}
          </div>

          {/* Flip for more button (Exact Match to Photo) */}
          <div
            className={`px-3.5 py-1.5 rounded-full border text-[#FF6B00] text-xs font-bold shadow-2xs flex items-center gap-1.5 ${
              isDark ? 'border-orange-500/50 bg-[#1E293B]' : 'border-orange-300 bg-white'
            }`}
          >
            <span>Flip for more</span>
            <span className="text-sm">↻</span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden transition-all duration-400 ${
        stage === 'breaking' || stage === 'revealed'
          ? 'scale-[1.08] opacity-0 pointer-events-none'
          : 'scale-100 opacity-100'
      }`}
      style={{
        backgroundColor: isDark ? '#0B1033' : '#FF6B00',
        backgroundImage: isDark
          ? 'radial-gradient(circle at 50% 45%, #2B2E7A 0%, #15194D 58%, #0B1033 100%)'
          : 'radial-gradient(circle at 50% 45%, #FF7B1C 0%, #FF6B00 65%, #E65100 100%)',
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      {/* Quick Skip / Enter Button */}
      <button
        onClick={handleSkip}
        className="absolute top-5 right-5 z-50 px-3.5 py-1.5 rounded-full bg-white/20 hover:bg-white/30 text-xs font-bold text-white border border-white/40 shadow-sm backdrop-blur-sm transition-all flex items-center gap-1.5 group cursor-pointer"
        title="Open page immediately"
      >
        <span>Open Page</span>
        <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
      </button>

      {/* Warm Ambient Halo Glow Behind Hanging Card */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[580px] h-[580px] bg-gradient-to-r from-orange-300/30 via-white/10 to-amber-300/30 rounded-full blur-3xl pointer-events-none" />

      {/* ========================================================
          GLOWING ORANGE SPRINKLES, SPARKLES & SWIRLING STREAKS
          ======================================================== */}
      <div className="absolute inset-0 pointer-events-none overflow-visible flex items-center justify-center">
        {/* Swirling Curved Energy Light Streak Orbit 1 */}
        <div className="absolute w-[360px] h-[360px] rounded-full border border-white/20 animate-swirl-orbit pointer-events-none">
          <div className="w-3 h-3 rounded-full bg-white shadow-[0_0_12px_#FFF] absolute -top-1.5 left-1/2 -translate-x-1/2" />
        </div>

        {/* Swirling Curved Energy Light Streak Orbit 2 (Reverse) */}
        <div className="absolute w-[400px] h-[400px] rounded-full border border-amber-300/20 animate-swirl-orbit-rev pointer-events-none">
          <div className="w-2.5 h-2.5 rounded-full bg-amber-200 shadow-[0_0_10px_#FFA500] absolute -bottom-1.5 left-1/2 -translate-x-1/2" />
        </div>

        {/* Floating Glowing Orange Ember Sprinkles */}
        {[
          { top: '16%', left: '30%', size: 'w-2 h-2', anim: 'animate-sprinkle-slow', delay: '0s' },
          { top: '30%', right: '28%', size: 'w-2.5 h-2.5', anim: 'animate-sprinkle-med', delay: '0.2s' },
          { top: '70%', left: '28%', size: 'w-1.5 h-1.5', anim: 'animate-sprinkle-fast', delay: '0.4s' },
          { top: '80%', right: '30%', size: 'w-2 h-2', anim: 'animate-sprinkle-slow', delay: '0.1s' },
          { top: '22%', right: '34%', size: 'w-1.5 h-1.5', anim: 'animate-sprinkle-med', delay: '0.5s' },
          { top: '74%', left: '33%', size: 'w-2 h-2', anim: 'animate-sprinkle-fast', delay: '0.3s' },
        ].map((sprinkle, idx) => (
          <div
            key={idx}
            className={`absolute ${sprinkle.size} rounded-full bg-gradient-to-tr from-white to-amber-200 shadow-[0_0_10px_#FFF] pointer-events-none ${sprinkle.anim}`}
            style={{
              top: sprinkle.top,
              left: sprinkle.left,
              right: sprinkle.right,
              animationDelay: sprinkle.delay,
              opacity: currentProgress > 80 ? 1 : 0.75,
            }}
          />
        ))}

        {/* Tiny 4-Point Star Sparkles */}
        {[
          { top: '20%', right: '31%', delay: '0.1s' },
          { top: '60%', left: '31%', delay: '0.35s' },
          { top: '84%', left: '34%', delay: '0.2s' },
          { top: '32%', left: '29%', delay: '0.45s' },
        ].map((sparkle, idx) => (
          <div
            key={`sparkle-${idx}`}
            className="absolute pointer-events-none animate-pulse"
            style={{
              top: sparkle.top,
              left: sparkle.left,
              right: sparkle.right,
              animationDelay: sparkle.delay,
            }}
          >
            <Sparkles size={14} className="text-white filter drop-shadow-[0_0_8px_#FFF]" />
          </div>
        ))}
      </div>

      {/* PENDULUM SHAKE WRAPPER PIVOTING FROM TOP CENTER */}
      <div
        className={`relative flex flex-col items-center origin-top transition-transform ${shakeClass}`}
        style={{
          transformOrigin: 'top center',
        }}
      >
        {/* LANYARD STRAP, ANGLED SIDE TAG & METALLIC CLIP (Exact short photo size) */}
        <div
          className="flex flex-col items-center pointer-events-none"
          style={{
            transform:
              stage === 'breaking' || stage === 'revealed'
                ? 'translateY(-200%) rotate(4deg)'
                : 'translateY(0)',
            opacity: stage === 'breaking' || stage === 'revealed' ? 0 : 1,
            transition: 'transform 450ms cubic-bezier(0.16, 1, 0.3, 1), opacity 400ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {/* Top Woven Strap: Short & Wide (Matches photo strap length) */}
          <div className="relative w-12 sm:w-14 h-14 sm:h-16 bg-gradient-to-b from-[#B84000] via-[#FF6B00] to-[#B84000] rounded-b-sm shadow-md flex items-center justify-center overflow-visible">
            {/* Woven diagonal textured ribs */}
            <div
              className="absolute inset-0 opacity-30 rounded-b-sm overflow-hidden"
              style={{
                backgroundImage: 'repeating-linear-gradient(45deg, #000 0, #000 3px, transparent 0, transparent 6px)',
              }}
            />

            {/* Faint woven letters inside strap */}
            <span className="text-[10px] font-black text-white/30 tracking-widest uppercase select-none pointer-events-none">
              HUB
            </span>

            {/* Angled White Side Tag labeled EVENTHUB in bold orange text (Matches photo angle & size) */}
            <div className="absolute top-3 transform -rotate-12 bg-white text-[#FF6B00] border border-orange-200/90 text-[10px] font-black px-2.5 py-0.5 rounded shadow-md flex items-center gap-1 z-20 pointer-events-none whitespace-nowrap">
              <span>EVENTHUB</span>
            </div>
          </div>

          {/* Compact Silver Metallic Swivel Clip */}
          <div className="relative flex flex-col items-center -mt-0.5 z-10">
            {/* Clasp Ring */}
            <div className="w-4 h-4 rounded-full border-2 border-gray-400 bg-gradient-to-br from-gray-200 via-white to-gray-400 shadow-xs" />
            {/* Metal Swivel Body */}
            <div className="w-3 h-4 bg-gradient-to-r from-gray-400 via-white to-gray-500 rounded-2xs border border-gray-400 shadow-xs -mt-1" />
            {/* Hook entering into punch slot */}
            <div className="w-3.5 h-2.5 border-2 border-gray-500 border-t-0 rounded-b-sm bg-transparent -mt-0.5" />
          </div>
        </div>

        {/* ========================================================
            ID CARD BODY WITH 4-QUADRANT SHATTER & SPLINTER CHIPS
            (Pieces break and go to ALL THE SIDES!)
            ======================================================== */}
        <div className="relative -mt-2">
          {/* PIECE 1: TOP-LEFT SHARD (Flies to Top-Left side) */}
          <div
            style={{
              clipPath: SHARD_TL,
              WebkitClipPath: SHARD_TL,
              transform:
                stage === 'breaking' || stage === 'revealed'
                  ? 'translateX(-220px) translateY(-170px) rotate(-32deg) scale(0.8)'
                  : 'none',
              opacity: stage === 'breaking' || stage === 'revealed' ? 0 : 1,
              transition: 'transform 550ms cubic-bezier(0.16, 1, 0.3, 1), opacity 500ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {renderCardContent()}
          </div>

          {/* PIECE 2: TOP-RIGHT SHARD (Flies to Top-Right side) */}
          <div
            className="absolute inset-0"
            style={{
              clipPath: SHARD_TR,
              WebkitClipPath: SHARD_TR,
              transform:
                stage === 'breaking' || stage === 'revealed'
                  ? 'translateX(220px) translateY(-170px) rotate(32deg) scale(0.8)'
                  : 'none',
              opacity: stage === 'breaking' || stage === 'revealed' ? 0 : 1,
              transition: 'transform 550ms cubic-bezier(0.16, 1, 0.3, 1), opacity 500ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {renderCardContent()}
          </div>

          {/* PIECE 3: BOTTOM-LEFT SHARD (Flies to Bottom-Left side) */}
          <div
            className="absolute inset-0"
            style={{
              clipPath: SHARD_BL,
              WebkitClipPath: SHARD_BL,
              transform:
                stage === 'breaking' || stage === 'revealed'
                  ? 'translateX(-220px) translateY(190px) rotate(-28deg) scale(0.8)'
                  : 'none',
              opacity: stage === 'breaking' || stage === 'revealed' ? 0 : 1,
              transition: 'transform 550ms cubic-bezier(0.16, 1, 0.3, 1), opacity 500ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {renderCardContent()}
          </div>

          {/* PIECE 4: BOTTOM-RIGHT SHARD (Flies to Bottom-Right side) */}
          <div
            className="absolute inset-0"
            style={{
              clipPath: SHARD_BR,
              WebkitClipPath: SHARD_BR,
              transform:
                stage === 'breaking' || stage === 'revealed'
                  ? 'translateX(220px) translateY(190px) rotate(28deg) scale(0.8)'
                  : 'none',
              opacity: stage === 'breaking' || stage === 'revealed' ? 0 : 1,
              transition: 'transform 550ms cubic-bezier(0.16, 1, 0.3, 1), opacity 500ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {renderCardContent()}
          </div>
        </div>
      </div>
    </div>
  );
}

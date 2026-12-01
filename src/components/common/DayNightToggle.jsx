import React, { useState } from 'react';

const SIZE_SCALES = {
  sm: 0.44,
  md: 0.6,
  lg: 1,
};

/**
 * Interactive, animated Day/Night Theme Toggle Switch.
 * Supports both controlled (`isNight` + `onChange`) and uncontrolled (`defaultNight`) usage.
 */
export default function DayNightToggle({
  isNight: controlledNight,
  defaultNight = false,
  onChange,
  size = 'lg',
  className = '',
  ariaLabel = 'Toggle Day and Night theme',
}) {
  const [internalNight, setInternalNight] = useState(defaultNight);
  const isControlled = controlledNight !== undefined;
  const isNight = isControlled ? controlledNight : internalNight;

  const scale = SIZE_SCALES[size] ?? 1;
  const boxWidth = Math.round(176 * scale);
  const boxHeight = Math.round(80 * scale);

  const handleToggle = () => {
    const next = !isNight;
    if (!isControlled) {
      setInternalNight(next);
    }
    if (onChange) {
      onChange(next ? 'night' : 'day', next);
    }
  };

  const transitionTiming = 'cubic-bezier(0.34, 1.35, 0.64, 1)';

  return (
    <div
      className={`day-night-toggle-preserve relative inline-block flex-shrink-0 ${className}`}
      style={{ width: `${boxWidth}px`, height: `${boxHeight}px` }}
    >
      <button
        type="button"
        role="switch"
        aria-checked={isNight}
        aria-label={ariaLabel}
        onClick={handleToggle}
        className="relative inline-flex items-center w-[176px] h-[80px] rounded-full overflow-hidden cursor-pointer select-none focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FF8C00]/40 shadow-[0_12px_30px_-8px_rgba(11,16,51,0.35)]"
        style={{
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
        }}
      >
        {/* 1. SKY BACKGROUND LAYERS (Cross-faded gradients) */}
        <div
          className="absolute inset-0 z-0"
          style={{
            background: 'linear-gradient(135deg, #D05218 0%, #FF8C00 100%)',
            opacity: isNight ? 0 : 1,
            transition: 'opacity 480ms cubic-bezier(0.4, 0, 0.2, 1)',
          }}
        />
        <div
          className="absolute inset-0 z-0"
          style={{
            background: 'linear-gradient(135deg, #0B1033 0%, #2B2E7A 100%)',
            opacity: isNight ? 1 : 0,
            transition: 'opacity 480ms cubic-bezier(0.4, 0, 0.2, 1)',
          }}
        />

        {/* 2. CELESTIAL BODIES (z-10: behind all hills) */}
        {/* Day: Glowing Yellow Sun on the left tucked behind hills */}
        <div
          className="absolute left-[22px] z-10 pointer-events-none"
          style={{
            top: '20px',
            opacity: isNight ? 0 : 1,
            transform: isNight ? 'translateY(18px) scale(0.75)' : 'translateY(0px) scale(1)',
            transition: `opacity 440ms ease, transform 480ms ${transitionTiming}`,
          }}
        >
          <div
            className="w-11 h-11 rounded-full"
            style={{
              background: 'radial-gradient(circle at 35% 35%, #FFF4B8 0%, #FFD60A 55%, #FF9F0A 100%)',
              boxShadow: '0 0 22px 6px rgba(255, 214, 10, 0.65)',
            }}
          />
        </div>

        {/* Night: Twinkling 4-Point Stars & Glowing Yellow Crescent Moon on the right */}
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            opacity: isNight ? 1 : 0,
            transform: isNight ? 'translateY(0px)' : 'translateY(-10px)',
            transition: 'opacity 460ms ease, transform 480ms cubic-bezier(0.4, 0, 0.2, 1)',
          }}
        >
          <svg
            viewBox="0 0 176 80"
            className="absolute inset-0 w-full h-full"
            aria-hidden="true"
          >
            {[
              { x: 90, y: 18, s: 1.0, delay: '0s' },
              { x: 110, y: 34, s: 0.7, delay: '0.5s' },
              { x: 152, y: 17, s: 0.85, delay: '1.1s' },
              { x: 76, y: 36, s: 0.6, delay: '0.8s' },
              { x: 102, y: 12, s: 0.55, delay: '1.4s' },
            ].map((star, idx) => (
              <g
                key={idx}
                transform={`translate(${star.x}, ${star.y}) scale(${star.s})`}
              >
                <path
                  d="M0,-6 Q0,0 6,0 Q0,0 0,6 Q0,0 -6,0 Q0,0 0,-6 Z"
                  fill="#FFF8CC"
                  className="animate-star-twinkle"
                  style={{ animationDelay: star.delay }}
                />
              </g>
            ))}
          </svg>

          <div
            className="absolute right-[24px] top-[14px]"
            style={{
              transform: isNight ? 'rotate(0deg) scale(1)' : 'rotate(-25deg) scale(0.7)',
              transition: `transform 480ms ${transitionTiming}`,
            }}
          >
            <svg
              width="32"
              height="32"
              viewBox="0 0 32 32"
              className="overflow-visible"
              style={{ filter: 'drop-shadow(0 0 10px rgba(255, 232, 117, 0.75))' }}
              aria-hidden="true"
            >
              <path
                d="M21.5 22.8A10.5 10.5 0 0 1 11.2 4.5a10.5 10.5 0 1 0 14.3 14.3 10.4 10.4 0 0 1-4 4Z"
                fill="#FFE875"
              />
            </svg>
          </div>
        </div>

        {/* 3. BACK & MIDDLE OVERLAPPING SVG HILLS (z-20: behind the white toggle knob) */}
        <svg
          viewBox="0 0 176 80"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full z-20 pointer-events-none"
          aria-hidden="true"
        >
          <path
            d="M-4,58 Q38,32 82,53 T180,46 L180,82 L-4,82 Z"
            opacity="0.75"
            style={{
              fill: isNight ? '#3D2C8D' : '#E86F3A',
              transition: 'fill 480ms cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          />
          <path
            d="M-4,63 Q52,44 104,59 T180,55 L180,82 L-4,82 Z"
            opacity="0.75"
            style={{
              fill: isNight ? '#4C3595' : '#F4845F',
              transition: 'fill 480ms cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          />
        </svg>

        {/* 4. WHITE CIRCULAR TOGGLE KNOB (z-30: between back/middle hills and front hill) */}
        <span
          className="relative z-30 block w-[54px] h-[54px] rounded-full pointer-events-none"
          style={{
            marginLeft: '12px',
            backgroundColor: '#FFFFFF',
            transform: isNight ? 'translateX(0px)' : 'translateX(98px)',
            boxShadow: isNight
              ? '0 4px 14px rgba(11, 16, 51, 0.55), inset 0 -2px 5px rgba(43, 46, 122, 0.14)'
              : '0 4px 14px rgba(168, 56, 12, 0.4), inset 0 -2px 5px rgba(255, 140, 0, 0.15)',
            transition: `transform 480ms ${transitionTiming}, box-shadow 480ms ease`,
          }}
        />

        {/* 5. FRONT OVERLAPPING SVG HILL (z-40: partially covers lower edge of the knob) */}
        <svg
          viewBox="0 0 176 80"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full z-40 pointer-events-none"
          aria-hidden="true"
        >
          <path
            d="M-4,65 Q44,50 92,63 T180,58 L180,82 L-4,82 Z"
            opacity="0.75"
            style={{
              fill: isNight ? '#1E1B4B' : '#C84B1E',
              transition: 'fill 480ms cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          />
        </svg>

        {/* 6. SUBTLE INNER PILL BORDER HIGHLIGHT */}
        <span className="absolute inset-0 z-50 rounded-full ring-1 ring-inset ring-white/25 pointer-events-none" />
      </button>
    </div>
  );
}

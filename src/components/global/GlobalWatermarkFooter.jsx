import React from 'react';

export default function GlobalWatermarkFooter() {
  return (
    <footer className="w-full pt-10 pb-6 overflow-hidden border-t border-[#E5E7EB] bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Row: Left Copyright & Right Minimal Social Icons (Exact Match to Image 4) */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-4">
          {/* Left-aligned Copyright in muted slate */}
          <div className="text-xs text-gray-400 font-medium tracking-wide">
            © 2026 EventHub. All rights reserved.
          </div>

          {/* Right-aligned minimal rounded square social icons (X and Instagram) */}
          <div className="flex items-center gap-2.5">
            {/* X Icon Button */}
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X (formerly Twitter)"
              className="w-8 h-8 rounded-lg border border-[#E5E7EB] bg-white text-gray-500 hover:text-[#111827] hover:border-gray-300 hover:bg-gray-50 flex items-center justify-center transition-all shadow-2xs group"
            >
              <svg className="w-3.5 h-3.5 fill-current transition-transform group-hover:scale-110" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>

            {/* Instagram Icon Button */}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-8 h-8 rounded-lg border border-[#E5E7EB] bg-white text-gray-500 hover:text-[#FF6B00] hover:border-orange-200 hover:bg-[#FFF7ED] flex items-center justify-center transition-all shadow-2xs group"
            >
              <svg className="w-4 h-4 fill-none stroke-current stroke-2 transition-transform group-hover:scale-110" viewBox="0 0 24 24">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
          </div>
        </div>

        {/* Centerpiece Giant Watermark (Exact Match to Image 4) */}
        <div className="relative w-full pt-4 pb-2 select-none pointer-events-none overflow-hidden">
          <div
            className="text-[clamp(4.5rem,15vw,12rem)] font-black tracking-tight text-gray-200/55 select-none text-center leading-none watermark-mask"
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              letterSpacing: '-0.04em'
            }}
          >
            EventHub
          </div>
        </div>
      </div>
    </footer>
  );
}

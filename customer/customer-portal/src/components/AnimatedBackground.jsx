import React from 'react';

/**
 * AnimatedBackground — Fixed, full-screen layer behind all screens.
 * Adapts automatically to light/dark theme via CSS variable inheritance.
 */
function AnimatedBackground({ isDark }) {
  const navyColor  = isDark ? '#2a4a80' : '#1a3c6b';
  const orangeColor = '#fc820c';
  const deepBlue   = isDark ? '#1e3d6f' : '#002651';

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden -z-20 select-none"
      aria-hidden="true"
    >
      {/* === Base Gradient Mesh (controlled by html/body in index.css) === */}

      {/* === Animated Radial Glow Blobs === */}
      <div
        className="absolute top-[-10%] left-[-5%] w-[55vw] h-[55vw] max-w-[600px] max-h-[600px] rounded-full blur-[100px] animate-blob-1"
        style={{ backgroundColor: navyColor, opacity: isDark ? 0.12 : 0.06 }}
      />
      <div
        className="absolute top-[30%] right-[-10%] w-[45vw] h-[45vw] max-w-[500px] max-h-[500px] rounded-full blur-[90px] animate-blob-2"
        style={{ backgroundColor: orangeColor, opacity: isDark ? 0.11 : 0.07 }}
      />
      <div
        className="absolute bottom-[-10%] left-[20%] w-[50vw] h-[50vw] max-w-[550px] max-h-[550px] rounded-full blur-[110px] animate-blob-3"
        style={{ backgroundColor: deepBlue, opacity: isDark ? 0.10 : 0.05 }}
      />
      <div
        className="absolute top-[60%] left-[-5%] w-[30vw] h-[30vw] max-w-[350px] max-h-[350px] rounded-full blur-[70px] animate-blob-4"
        style={{ backgroundColor: orangeColor, opacity: isDark ? 0.08 : 0.04 }}
      />

      {/* === City Grid Overlay === */}
      <div
        className="absolute inset-0 bg-[linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] bg-[size:44px_44px]"
        style={{ color: navyColor, opacity: isDark ? 0.04 : 0.025 }}
      />

      {/* === Flowing SVG Route Lines === */}
      <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path
          d="M -100,180 Q 250,60 500,220 T 1200,80"
          fill="none" stroke={navyColor} strokeWidth="2.5"
          strokeDasharray="18 12" opacity={isDark ? 0.16 : 0.08}
          className="animate-dash-flow"
        />
        <path
          d="M 1400,700 Q 900,520 550,680 T -200,450"
          fill="none" stroke={orangeColor} strokeWidth="2"
          strokeDasharray="14 10" opacity={isDark ? 0.18 : 0.10}
          className="animate-dash-flow-reverse"
        />
        <path
          d="M 150,-80 Q 500,350 120,750 T 700,1200"
          fill="none" stroke={navyColor} strokeWidth="1.5"
          strokeDasharray="10 14" opacity={isDark ? 0.12 : 0.06}
          className="animate-dash-flow"
        />
        <path
          d="M 800,-50 Q 1100,200 900,400 T 1300,650"
          fill="none" stroke={orangeColor} strokeWidth="2"
          strokeDasharray="8 16" opacity={isDark ? 0.14 : 0.07}
          className="animate-dash-flow-reverse"
        />
        <path
          d="M -100,900 Q 300,700 700,820 T 1400,600"
          fill="none" stroke={deepBlue} strokeWidth="1.5"
          strokeDasharray="12 12" opacity={isDark ? 0.10 : 0.05}
          className="animate-dash-flow"
        />
      </svg>

      {/* === Floating Delivery Icon Particles === */}
      <div
        className="absolute top-[8%] right-[6%] animate-float-slow"
        style={{ opacity: isDark ? 0.14 : 0.08, color: navyColor }}
      >
        <span className="material-symbols-outlined text-[52px]" style={{ fontVariationSettings: "'FILL' 1" }}>moped</span>
      </div>
      <div
        className="absolute bottom-[20%] left-[5%] animate-float-medium"
        style={{ opacity: isDark ? 0.13 : 0.07, color: orangeColor }}
      >
        <span className="material-symbols-outlined text-[44px]" style={{ fontVariationSettings: "'FILL' 1" }}>package_2</span>
      </div>
      <div
        className="absolute top-[50%] right-[3%] animate-float-slower"
        style={{ opacity: isDark ? 0.11 : 0.06, color: deepBlue }}
      >
        <span className="material-symbols-outlined text-[38px]" style={{ fontVariationSettings: "'FILL' 1" }}>location_on</span>
      </div>
      <div
        className="absolute top-[22%] left-[3%] animate-float-fast"
        style={{ opacity: isDark ? 0.11 : 0.06, color: orangeColor }}
      >
        <span className="material-symbols-outlined text-[46px]" style={{ fontVariationSettings: "'FILL' 1" }}>local_shipping</span>
      </div>
      <div
        className="absolute top-[70%] right-[18%] animate-float-slow"
        style={{ opacity: isDark ? 0.12 : 0.07, color: navyColor }}
      >
        <span className="material-symbols-outlined text-[34px]" style={{ fontVariationSettings: "'FILL' 1" }}>shopping_bag</span>
      </div>
      <div
        className="absolute top-[38%] left-[8%] animate-float-medium"
        style={{ opacity: isDark ? 0.10 : 0.05, color: deepBlue }}
      >
        <span className="material-symbols-outlined text-[30px]" style={{ fontVariationSettings: "'FILL' 1" }}>map</span>
      </div>

      {/* === Floating Glowing Orbs === */}
      <div
        className="absolute top-[15%] left-[30%] w-4 h-4 rounded-full blur-sm animate-pulse-orb"
        style={{ backgroundColor: orangeColor, opacity: isDark ? 0.3 : 0.2 }}
      />
      <div
        className="absolute top-[55%] right-[25%] w-3 h-3 rounded-full blur-sm animate-pulse-orb-delay"
        style={{ backgroundColor: navyColor, opacity: isDark ? 0.28 : 0.2 }}
      />
      <div
        className="absolute bottom-[30%] left-[45%] w-5 h-5 rounded-full blur-sm animate-pulse-orb"
        style={{ backgroundColor: orangeColor, opacity: isDark ? 0.22 : 0.15 }}
      />
      <div
        className="absolute top-[80%] left-[15%] w-3 h-3 rounded-full blur-sm animate-pulse-orb-delay"
        style={{ backgroundColor: deepBlue, opacity: isDark ? 0.28 : 0.2 }}
      />
      <div
        className="absolute top-[5%] right-[35%] w-4 h-4 rounded-full blur-sm animate-pulse-orb"
        style={{ backgroundColor: orangeColor, opacity: isDark ? 0.22 : 0.15 }}
      />
    </div>
  );
}

export default AnimatedBackground;

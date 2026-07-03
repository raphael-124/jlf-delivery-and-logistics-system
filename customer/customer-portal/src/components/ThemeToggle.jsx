import React from 'react';

/**
 * ThemeToggle — A fixed floating button to switch between light and dark mode.
 * Shows a sun icon in dark mode and a moon icon in light mode.
 */
function ThemeToggle({ isDark, onToggle }) {
  return (
    <button
      id="theme-toggle"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`
        fixed bottom-6 right-5 z-[9999]
        w-12 h-12 rounded-full
        flex items-center justify-center
        shadow-[0_8px_24px_rgba(0,0,0,0.25)]
        border border-white/20
        cursor-pointer
        active:scale-90
        select-none
        ${isDark
          ? 'bg-[#1e3d6f] text-[#fc820c] hover:bg-[#253f70]'
          : 'bg-[#1a3c6b] text-[#fc820c] hover:bg-[#1a3c6b]/90'
        }
      `}
      style={{
        transition: 'transform 0.15s ease, background-color 0.3s ease, box-shadow 0.3s ease',
      }}
    >
      {/* Sun icon shown in dark mode, moon icon shown in light mode */}
      <span
        className="material-symbols-outlined text-[22px] leading-none"
        style={{
          fontVariationSettings: "'FILL' 1",
          transition: 'opacity 0.3s ease, transform 0.4s ease',
          transform: isDark ? 'rotate(0deg)' : 'rotate(-30deg)',
        }}
      >
        {isDark ? 'light_mode' : 'dark_mode'}
      </span>

      {/* Subtle pulse ring */}
      <span
        className="absolute inset-0 rounded-full animate-ping opacity-20"
        style={{ backgroundColor: isDark ? '#fc820c' : '#89a7dd' }}
      />
    </button>
  );
}

export default ThemeToggle;

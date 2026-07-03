import React from 'react';

export default function BottomNav({ activeView, onViewChange, onToggleMobileMenu }) {
  // Map our sub-sections to standard mobile actions
  return (
    <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-2 py-3 bg-primary-container/95 backdrop-blur-xl lg:hidden z-50 rounded-t-2xl shadow-[0_-10px_25px_rgba(0,0,0,0.15)] border-t border-white/10 safe-area-bottom">
      <button
        onClick={() => onViewChange('overview')}
        className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all cursor-pointer ${
          activeView === 'overview' || activeView === 'analytics'
            ? 'bg-secondary-container text-on-secondary-container scale-95 px-4 font-bold shadow-md'
            : 'text-on-primary-container'
        }`}
      >
        <span className="material-symbols-outlined text-2xl">home</span>
        <span className="text-[10px] font-label font-bold mt-0.5">Home</span>
      </button>

      <button
        onClick={() => onViewChange('orders')}
        className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all cursor-pointer ${
          activeView === 'orders' || activeView === 'dispatch'
            ? 'bg-secondary-container text-on-secondary-container scale-95 px-4 font-bold shadow-md'
            : 'text-on-primary-container'
        }`}
      >
        <span className="material-symbols-outlined text-2xl">package_2</span>
        <span className="text-[10px] font-label font-bold mt-0.5">Orders</span>
      </button>

      <button
        onClick={() => onViewChange('fleet')}
        className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all cursor-pointer ${
          activeView === 'fleet'
            ? 'bg-secondary-container text-on-secondary-container scale-95 px-4 font-bold shadow-md'
            : 'text-on-primary-container'
        }`}
      >
        <span className="material-symbols-outlined text-2xl">map</span>
        <span className="text-[10px] font-label font-bold mt-0.5">Map</span>
      </button>

      <button
        onClick={onToggleMobileMenu}
        className="flex flex-col items-center justify-center p-2 text-on-primary-container hover:text-on-primary transition-all cursor-pointer"
      >
        <span className="material-symbols-outlined text-2xl">menu</span>
        <span className="text-[10px] font-label font-bold mt-0.5">Menu</span>
      </button>
    </nav>
  );
}

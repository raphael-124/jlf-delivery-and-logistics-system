import React from 'react';

// Screens where the bottom nav should be visible
const MAIN_SCREENS = ['home', 'search_results', 'order_history', 'profile', 'store_details', 'notifications'];

const NAV_ITEMS = [
  { id: 'home',          icon: 'home',             label: 'Home'    },
  { id: 'search_results', icon: 'search',           label: 'Search'  },
  { id: 'order_history', icon: 'receipt_long',      label: 'Orders'  },
  { id: 'profile',       icon: 'person',            label: 'Profile' },
];

function BottomNav({ currentScreen, onNavigate, cartCount = 0 }) {
  if (!MAIN_SCREENS.includes(currentScreen)) return null;

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-[9000]
        bg-surface-container-lowest/90 backdrop-blur-xl
        border-t border-outline-variant/20
        shadow-[0_-8px_32px_rgba(0,0,0,0.08)]
        flex items-center justify-around
        h-[68px] px-2
        safe-area-bottom"
      aria-label="Main navigation"
    >
      {NAV_ITEMS.map((item) => {
        const isActive = currentScreen === item.id ||
          (item.id === 'home' && currentScreen === 'store_details');

        return (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            aria-label={item.label}
            aria-current={isActive ? 'page' : undefined}
            className={`
              relative flex flex-col items-center justify-center
              gap-0.5 flex-1 h-full py-2
              cursor-pointer transition-all duration-200
              active:scale-90 select-none
              group
            `}
          >
            {/* Active indicator pill */}
            <span
              className={`
                absolute top-0 left-1/2 -translate-x-1/2
                h-0.5 rounded-full transition-all duration-300
                ${isActive ? 'w-8 bg-secondary-container opacity-100' : 'w-0 opacity-0'}
              `}
            />

            {/* Icon container */}
            <span className="relative">
              <span
                className={`
                  material-symbols-outlined text-[26px] transition-all duration-200
                  ${isActive
                    ? 'text-secondary-container scale-110'
                    : 'text-on-surface-variant group-hover:text-on-surface scale-100'
                  }
                `}
                style={{
                  fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0",
                }}
              >
                {item.icon}
              </span>

              {/* Cart badge on Orders tab */}
              {item.id === 'order_history' && cartCount > 0 && (
                <span className="absolute -top-1 -right-2 min-w-[16px] h-4 px-1 bg-secondary-container text-on-secondary-container text-[10px] font-black rounded-full flex items-center justify-center animate-bounce">
                  {cartCount > 9 ? '9+' : cartCount}
                </span>
              )}
            </span>

            {/* Label */}
            <span
              className={`
                text-[10px] font-label font-semibold tracking-wide transition-all duration-200
                ${isActive ? 'text-secondary-container' : 'text-on-surface-variant group-hover:text-on-surface'}
              `}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}

export default BottomNav;

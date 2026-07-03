import React, { useState } from 'react';

const NOTIFICATIONS = [
  { id: 1, text: 'New driver application: Adebayo A.', time: '2m ago', type: 'approval' },
  { id: 2, text: 'Disputed delivery flagged on Order #4829', time: '15m ago', type: 'issue' },
  { id: 3, text: 'Daily revenue benchmark reached ₦2M!', time: '1h ago', type: 'system' }
];

export default function TopHeader({ 
  title, 
  isDark, 
  onToggleTheme, 
  onToggleMobileMenu,
  adminUser,
  onViewChange
}) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  return (
    <header className="fixed top-0 right-0 left-0 lg:left-64 h-20 bg-surface-container-low border-b border-outline-variant/10 flex justify-between items-center px-4 md:px-6 z-40 shadow-sm backdrop-blur-md">
      
      {/* Left side: Hamburger (mobile) & Title */}
      <div className="flex items-center gap-3">
        <button 
          onClick={onToggleMobileMenu}
          className="lg:hidden text-on-surface hover:text-secondary-container p-2 rounded-xl transition-all cursor-pointer"
        >
          <span className="material-symbols-outlined text-2xl">menu</span>
        </button>
        <div>
          <h2 className="text-lg md:text-xl font-headline font-black text-primary leading-tight uppercase tracking-tight">
            {title}
          </h2>
          <p className="text-[10px] text-on-surface-variant font-medium hidden md:block">JLF Logistics Management Shell</p>
        </div>
      </div>

      {/* Right side: Search, Theme, Notifications, Profile */}
      <div className="flex items-center gap-3 md:gap-6">
        
        {/* Search - Hidden on Small Screens */}
        <div className="hidden md:flex bg-surface-container-high rounded-xl px-4 py-2.5 items-center gap-2 w-64 focus-within:ring-2 focus-within:ring-secondary-container transition-all">
          <span className="material-symbols-outlined text-outline">search</span>
          <input 
            className="bg-transparent border-none outline-none text-sm text-on-surface w-full focus:ring-0" 
            placeholder="Search hub data..." 
            type="text"
          />
        </div>

        {/* Theme Toggle */}
        <button 
          onClick={onToggleTheme}
          className="text-on-surface-variant hover:text-secondary-container p-2 rounded-xl hover:bg-surface-container-high transition-all cursor-pointer"
          title="Toggle Dark Mode"
        >
          <span className="material-symbols-outlined">
            {isDark ? 'light_mode' : 'dark_mode'}
          </span>
        </button>

        {/* Notifications Bell */}
        <div className="relative">
          <button 
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfileMenu(false);
            }}
            className="text-on-surface-variant hover:text-secondary-container p-2 rounded-xl hover:bg-surface-container-high transition-all relative cursor-pointer"
          >
            <span className="material-symbols-outlined">notifications</span>
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-secondary-container rounded-full animate-ping"></span>
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-secondary-container rounded-full"></span>
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-3 w-72 md:w-80 bg-surface-container-lowest border border-outline-variant/30 rounded-2xl shadow-2xl p-4 z-50 animate-toast-in">
              <div className="flex justify-between items-center mb-3 pb-2 border-b border-outline-variant/10">
                <span className="font-headline font-bold text-sm text-primary">Alert Inbox</span>
                <button 
                  onClick={() => {
                    setShowNotifications(false);
                    onViewChange('notifications');
                  }}
                  className="text-xs text-secondary-container font-semibold hover:underline"
                >
                  Manage
                </button>
              </div>
              <div className="space-y-3">
                {NOTIFICATIONS.map((notif) => (
                  <div 
                    key={notif.id} 
                    onClick={() => {
                      setShowNotifications(false);
                      onViewChange('notifications');
                    }}
                    className="flex gap-3 hover:bg-surface-container-low p-2 rounded-xl transition-all cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-secondary-container text-sm mt-0.5">
                      {notif.type === 'approval' ? 'verified_user' : notif.type === 'issue' ? 'report_problem' : 'info'}
                    </span>
                    <div className="flex-1">
                      <p className="text-xs text-on-surface leading-snug">{notif.text}</p>
                      <span className="text-[10px] text-outline font-medium">{notif.time}</span>
                    </div>
                  </div>
                ))}
              </div>
              <button 
                onClick={() => {
                  setShowNotifications(false);
                  onViewChange('notifications');
                }}
                className="w-full text-center text-xs font-bold text-primary hover:text-secondary-container bg-surface-container-low border border-outline-variant/20 py-2.5 rounded-xl mt-4 block cursor-pointer transition-all"
              >
                View All Alerts
              </button>
            </div>
          )}
        </div>

        {/* User Profile Info */}
        <div className="relative">
          <button 
            onClick={() => {
              setShowProfileMenu(!showProfileMenu);
              setShowNotifications(false);
            }}
            className="flex items-center gap-3 hover:bg-surface-container-high p-1.5 rounded-xl transition-all cursor-pointer"
          >
            <img 
              alt="Admin Profile" 
              className="w-9 h-9 rounded-xl object-cover border border-primary-container"
              src={adminUser?.avatar || "https://lh3.googleusercontent.com/aida-public/AB6AXuBPqDGnnQjhd1FKf1USC9NOHgEsQKHem6yRTobhBR4Kw7eURfzdrcQowVY6n2YMomkP1iWaeFI2DdjViSQf0LrpRvrnmzx4JK6j9j6AUp3S4s2K5rVDghwRv_o2KGbjNMmFNLSPXy3EiQBrDALdwfeqXAXwP10u4UkZ5Qkd6CfsMGUxGGI0d5DDWT3CFXce9fbXZeMR2hHh9XbRPKm6yo5zlfFKdJdaZmkI9DsXFolG7JAIpJE4pNh2PcsxilbpMs5sgKPXXRvz0upp"} 
            />
            <div className="text-left hidden sm:block">
              <p className="text-xs font-bold text-on-surface leading-none">{adminUser?.name || 'Adegoke O.'}</p>
              <p className="text-[9px] text-outline font-extrabold uppercase tracking-wider mt-0.5">{adminUser?.role || 'Super Admin'}</p>
            </div>
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-3 w-52 bg-surface-container-lowest border border-outline-variant/30 rounded-xl shadow-2xl p-2 z-50 animate-toast-in">
              <div className="px-3 py-2 border-b border-outline-variant/10 mb-1">
                <p className="text-xs font-bold text-on-surface">{adminUser?.email || 'admin@jlfdelivery.com'}</p>
                <p className="text-[10px] text-outline uppercase font-semibold">Osogbo Sector</p>
              </div>
              <button 
                onClick={() => { setShowProfileMenu(false); onViewChange('profilesettings'); }}
                className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-on-surface hover:bg-surface-container-low rounded-lg text-left cursor-pointer"
              >
                <span className="material-symbols-outlined text-sm">person</span>
                Profile Settings
              </button>
              <button 
                onClick={() => { setShowProfileMenu(false); onViewChange('privacycontrol'); }}
                className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-on-surface hover:bg-surface-container-low rounded-lg text-left cursor-pointer"
              >
                <span className="material-symbols-outlined text-sm">shield</span>
                Privacy Control
              </button>
            </div>
          )}
        </div>

      </div>
    </header>
  );
}

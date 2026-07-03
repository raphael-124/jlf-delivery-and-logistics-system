import React, { useState } from 'react';

const MENU_GROUPS = [
  {
    title: 'Dashboards',
    items: [
      { id: 'overview', label: 'Overview', icon: 'dashboard' },
      { id: 'analytics', label: 'Analytics', icon: 'monitoring' }
    ]
  },
  {
    title: 'Operations',
    items: [
      { id: 'orders', label: 'Shipments', icon: 'local_shipping' },
      { id: 'dispatch', label: 'Dispatch Center', icon: 'hail' },
      { id: 'fleet', label: 'Fleet Tracking', icon: 'map' },
      { id: 'issues', label: 'Issue Resolution', icon: 'report_problem' },
      { id: 'catalog', label: 'Catalog Manager', icon: 'restaurant_menu' }
    ]
  },
  {
    title: 'Accounts',
    items: [
      { id: 'drivers', label: 'Drivers Directory', icon: 'contacts' },
      { id: 'approvals', label: 'Approve Drivers', icon: 'verified_user' },
      { id: 'riders', label: 'Riders Directory', icon: 'group' }
    ]
  },
  {
    title: 'Financials',
    items: [
      { id: 'payouts', label: 'Payouts & Ledger', icon: 'payments' },
      { id: 'refunds', label: 'Refund Claims', icon: 'assignment_return' }
    ]
  },
  {
    title: 'Marketing & Comms',
    items: [
      { id: 'promos', label: 'Promo Codes', icon: 'redeem' },
      { id: 'broadcasts', label: 'Broadcast Info', icon: 'campaign' }
    ]
  },
  {
    title: 'Settings',
    items: [
      { id: 'pricing', label: 'Tariffs & Areas', icon: 'price_change' },
      { id: 'roleaccess', label: 'Admin Accounts', icon: 'admin_panel_settings' },
      { id: 'systemconfig', label: 'System Config', icon: 'settings' }
    ]
  }
];

export default function Sidebar({ activeView, onViewChange, onLogout }) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside 
      className={`fixed left-0 top-0 h-screen hidden lg:flex flex-col bg-primary-container text-on-primary border-r border-white/10 transition-all duration-300 z-50 shadow-2xl ${
        isCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Brand Header */}
      <div className="p-5 flex items-center justify-between border-b border-white/10">
        {!isCollapsed ? (
          <div>
            <h1 className="text-xl font-headline font-black text-on-primary tracking-tight">JLF Delivery</h1>
            <p className="text-[10px] text-on-primary-container uppercase tracking-wider font-semibold">Osogbo Logistics Hub</p>
          </div>
        ) : (
          <span className="material-symbols-outlined text-secondary-container text-3xl font-extrabold mx-auto">local_shipping</span>
        )}
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="text-on-primary-container hover:text-on-primary hover:bg-white/10 p-1.5 rounded-lg transition-colors cursor-pointer"
          title={isCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
        >
          <span className="material-symbols-outlined text-sm">
            {isCollapsed ? 'first_page' : 'last_page'}
          </span>
        </button>
      </div>

      {/* Navigation Scroll Area */}
      <div className="flex-1 overflow-y-auto py-4 no-scrollbar px-3 space-y-4">
        {MENU_GROUPS.map((group, gIdx) => (
          <div key={gIdx} className="space-y-1">
            {!isCollapsed && (
              <h2 className="px-3 text-[10px] font-bold text-on-primary-container opacity-60 uppercase tracking-widest mb-1.5">
                {group.title}
              </h2>
            )}
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const isActive = activeView === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => onViewChange(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left font-medium text-sm transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-secondary-container text-on-secondary-container font-bold shadow-lg scale-95'
                        : 'text-on-primary-container hover:bg-white/5 hover:text-on-primary'
                    }`}
                    title={isCollapsed ? item.label : undefined}
                  >
                    <span className={`material-symbols-outlined ${isActive ? '!text-on-secondary-container' : 'text-on-primary-container'}`}>
                      {item.icon}
                    </span>
                    {!isCollapsed && <span>{item.label}</span>}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Footer Area */}
      <div className="p-4 border-t border-white/10 space-y-1">
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-sm text-error-container hover:bg-error/10 hover:text-error transition-all duration-150 cursor-pointer"
        >
          <span className="material-symbols-outlined">logout</span>
          {!isCollapsed && <span className="font-bold">Logout Gateway</span>}
        </button>
      </div>
    </aside>
  );
}

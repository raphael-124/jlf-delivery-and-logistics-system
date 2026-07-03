import React from 'react';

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

export default function MobileMenu({ activeView, onViewChange, onClose, isOpen, onLogout }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden flex">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="fixed inset-0 bg-primary/40 backdrop-blur-sm transition-opacity duration-300"
      ></div>

      {/* Drawer Panel */}
      <div className="relative flex flex-col w-72 max-w-xs bg-primary-container text-on-primary h-full shadow-2xl p-5 border-r border-white/10 z-10 animate-toast-in">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
          <div>
            <h1 className="text-lg font-headline font-black text-on-primary">JLF Delivery</h1>
            <p className="text-[10px] text-on-primary-container uppercase tracking-wider font-semibold">Osogbo Sector Hub</p>
          </div>
          <button 
            onClick={onClose}
            className="text-on-primary-container hover:text-on-primary p-1.5 rounded-lg bg-white/5 cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm">close</span>
          </button>
        </div>

        {/* Scrollable list */}
        <div className="flex-1 overflow-y-auto no-scrollbar space-y-4 pr-1">
          {MENU_GROUPS.map((group, gIdx) => (
            <div key={gIdx} className="space-y-1">
              <h2 className="text-[9px] font-extrabold text-on-primary-container opacity-60 uppercase tracking-widest px-2 mb-1">
                {group.title}
              </h2>
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const isActive = activeView === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        onViewChange(item.id);
                        onClose();
                      }}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-left font-semibold text-xs transition-all cursor-pointer ${
                        isActive
                          ? 'bg-secondary-container text-on-secondary-container font-bold shadow-md'
                          : 'text-on-primary-container hover:bg-white/5 hover:text-on-primary'
                      }`}
                    >
                      <span className={`material-symbols-outlined text-sm ${isActive ? '!text-on-secondary-container' : 'text-on-primary-container'}`}>
                        {item.icon}
                      </span>
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-white/10 mt-auto">
          <button
            onClick={() => {
              onLogout();
              onClose();
            }}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-xs font-bold text-error-container hover:bg-error/10 hover:text-error transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined">logout</span>
            <span>Logout Portal</span>
          </button>
        </div>

      </div>
    </div>
  );
}

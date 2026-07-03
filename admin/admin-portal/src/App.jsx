import React, { useState, useEffect } from 'react';
import { ToastProvider } from './components/Toast';

// Layout shells
import Sidebar from './components/Sidebar';
import TopHeader from './components/TopHeader';
import BottomNav from './components/BottomNav';
import MobileMenu from './components/MobileMenu';

// Page Views
import Login from './views/Login';
import Overview from './views/Overview';
import Analytics from './views/Analytics';
import OrderManagement from './views/OrderManagement';
import DispatchCenter from './views/DispatchCenter';
import FleetTracking from './views/FleetTracking';
import IssueResolution from './views/IssueResolution';
import DriversManagement from './views/DriversManagement';
import ApproveDrivers from './views/ApproveDrivers';
import RidersManagement from './views/RidersManagement';
import Financials from './views/Financials';
import Refunds from './views/Refunds';
import PricingZones from './views/PricingZones';
import ServiceAreas from './views/ServiceAreas';
import PromoCodes from './views/PromoCodes';
import Broadcast from './views/Broadcast';
import RoleAccess from './views/RoleAccess';
import SystemConfig from './views/SystemConfig';
import ProfileSettings from './views/ProfileSettings';
import PrivacyControl from './views/PrivacyControl';
import Notifications from './views/Notifications';
import Catalog from './views/Catalog';

function AdminShell() {
  const [adminUser, setAdminUser] = useState(() => {
    const savedUser = localStorage.getItem('jlf-admin-session');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [activeView, setActiveView] = useState('overview');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // ── Theme State (Dark / Light) ──────────────────────────────────
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('jlf-admin-theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    const html = document.documentElement;
    isDark ? html.classList.add('dark') : html.classList.remove('dark');
    localStorage.setItem('jlf-admin-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const handleToggleTheme = () => setIsDark((prev) => !prev);
  // ────────────────────────────────────────────────────────────

  const handleLogin = (user) => {
    setAdminUser(user);
    localStorage.setItem('jlf-admin-session', JSON.stringify(user));
  };

  const handleLogout = () => {
    setAdminUser(null);
    localStorage.removeItem('jlf-admin-session');
  };

  const handleUpdateProfile = (updatedUser) => {
    setAdminUser(updatedUser);
    localStorage.setItem('jlf-admin-session', JSON.stringify(updatedUser));
  };

  // Maps view ID to display title in header
  const getViewTitle = (view) => {
    const titleMap = {
      overview: 'Dashboard Overview',
      analytics: 'Operations Analytics',
      orders: 'Shipments Ledger',
      dispatch: 'Manual Dispatch Hub',
      fleet: 'Live Fleet Tracking',
      issues: 'Issue Resolution',
      drivers: 'Drivers Directory',
      approvals: 'Approve Drivers',
      riders: 'Riders Directory',
      payouts: 'Payouts & Finances',
      refunds: 'Refund Claims',
      pricing: 'Tariffs Config',
      promos: 'Promo Coupons',
      broadcasts: 'Global Broadcasts',
      roleaccess: 'Role Accounts',
      systemconfig: 'System Configuration',
      profilesettings: 'Admin Profile Settings',
      privacycontrol: 'Privacy & Sessions',
      notifications: 'System Alert Logs',
      catalog: 'Merchant Catalog Manager'
    };
    return titleMap[view] || 'JLF Logistics';
  };

  if (!adminUser) {
    return <Login onLoginSuccess={handleLogin} />;
  }

  return (
    <div className="min-h-screen text-on-background">
      {/* Collapsible Sidebar (Desktop) */}
      <Sidebar 
        activeView={activeView} 
        onViewChange={setActiveView} 
        onLogout={handleLogout} 
      />

      {/* Slide-over Menu (Mobile) */}
      <MobileMenu 
        isOpen={isMobileMenuOpen} 
        onClose={() => setIsMobileMenuOpen(false)} 
        activeView={activeView} 
        onViewChange={setActiveView}
        onLogout={handleLogout}
      />

      {/* Master Layout Wrapper */}
      <div className="lg:pl-64 transition-all duration-300">
        
        {/* Navigation Top Header */}
        <TopHeader 
          title={getViewTitle(activeView)} 
          isDark={isDark} 
          onToggleTheme={handleToggleTheme} 
          onToggleMobileMenu={() => setIsMobileMenuOpen(true)} 
          adminUser={adminUser}
          onViewChange={setActiveView}
        />

        {/* Dynamic Content Canvas */}
        <main className="pt-24 pb-24 lg:pb-10 px-4 md:px-6 max-w-[1440px] mx-auto">
          {activeView === 'overview' && <Overview onViewChange={setActiveView} />}
          {activeView === 'analytics' && <Analytics />}
          {activeView === 'orders' && <OrderManagement />}
          {activeView === 'dispatch' && <DispatchCenter />}
          {activeView === 'fleet' && <FleetTracking />}
          {activeView === 'issues' && <IssueResolution />}
          {activeView === 'drivers' && <DriversManagement />}
          {activeView === 'approvals' && <ApproveDrivers />}
          {activeView === 'riders' && <RidersManagement />}
          {activeView === 'payouts' && <Financials />}
          {activeView === 'refunds' && <Refunds />}
          {activeView === 'pricing' && (
            <div className="space-y-10">
              <PricingZones />
              <ServiceAreas />
            </div>
          )}
          {activeView === 'promos' && <PromoCodes />}
          {activeView === 'broadcasts' && <Broadcast />}
          {activeView === 'roleaccess' && <RoleAccess />}
          {activeView === 'systemconfig' && <SystemConfig />}
          {activeView === 'profilesettings' && (
            <ProfileSettings 
              adminUser={adminUser} 
              onUpdateProfile={handleUpdateProfile} 
            />
          )}
          {activeView === 'privacycontrol' && <PrivacyControl />}
          {activeView === 'notifications' && <Notifications />}
          {activeView === 'catalog' && <Catalog />}
        </main>

        {/* Mobile floating Bottom Nav */}
        <BottomNav 
          activeView={activeView} 
          onViewChange={setActiveView} 
          onToggleMobileMenu={() => setIsMobileMenuOpen(true)}
        />

      </div>
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <AdminShell />
    </ToastProvider>
  );
}

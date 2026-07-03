import React, { useState } from 'react';

function Settings({ onNavigate }) {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [biometrics, setBiometrics] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    const html = document.documentElement;
    if (!darkMode) {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  };

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to log out?')) {
      onNavigate('auth');
    }
  };

  return (
    <div className="bg-background text-on-surface font-body w-full relative min-h-screen flex flex-col">
      {/* TopAppBar */}
      <header className="w-full top-0 sticky bg-primary-container z-40 flex justify-between items-center px-4 h-16 shadow-md text-on-primary">
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('profile')}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-on-primary hover:opacity-85 active:scale-95 cursor-pointer"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="font-headline font-bold text-xl select-none">Settings</h1>
        </div>
      </header>

      <main className="max-w-2xl mx-auto w-full px-4 py-8 flex-grow space-y-6">
        <h2 className="font-headline font-bold text-xl text-primary mb-2">Preferences</h2>

        {/* Toggles (Bento Layout) */}
        <section className="bg-surface-container-lowest rounded-2xl border border-outline-variant/10 shadow-sm p-4 space-y-4">
          {/* Dark Mode */}
          <div className="flex justify-between items-center py-2 px-2">
            <div className="space-y-0.5">
              <p className="font-headline font-bold text-primary text-sm">Dark Mode</p>
              <p className="text-xs text-on-surface-variant leading-relaxed">Toggle the night theme stylesheet.</p>
            </div>
            <button
              onClick={toggleDarkMode}
              className={`w-12 h-6 rounded-full transition-colors cursor-pointer relative ${
                darkMode ? 'bg-secondary-container' : 'bg-outline-variant/50'
              }`}
            >
              <div
                className={`w-5 h-5 bg-white rounded-full absolute top-0.5 shadow transition-all ${
                  darkMode ? 'left-6.5' : 'left-0.5'
                }`}
              ></div>
            </button>
          </div>

          {/* Notifications */}
          <div className="flex justify-between items-center py-2 px-2 border-t border-outline-variant/10">
            <div className="space-y-0.5">
              <p className="font-headline font-bold text-primary text-sm">Push Notifications</p>
              <p className="text-xs text-on-surface-variant leading-relaxed">Receive live tracking milestones messages.</p>
            </div>
            <button
              onClick={() => setNotifications(!notifications)}
              className={`w-12 h-6 rounded-full transition-colors cursor-pointer relative ${
                notifications ? 'bg-secondary-container' : 'bg-outline-variant/50'
              }`}
            >
              <div
                className={`w-5 h-5 bg-white rounded-full absolute top-0.5 shadow transition-all ${
                  notifications ? 'left-6.5' : 'left-0.5'
                }`}
              ></div>
            </button>
          </div>

          {/* Biometrics */}
          <div className="flex justify-between items-center py-2 px-2 border-t border-outline-variant/10">
            <div className="space-y-0.5">
              <p className="font-headline font-bold text-primary text-sm">Fingerprint / Face ID</p>
              <p className="text-xs text-on-surface-variant leading-relaxed">Lock transactions with secure biometrics.</p>
            </div>
            <button
              onClick={() => setBiometrics(!biometrics)}
              className={`w-12 h-6 rounded-full transition-colors cursor-pointer relative ${
                biometrics ? 'bg-secondary-container' : 'bg-outline-variant/50'
              }`}
            >
              <div
                className={`w-5 h-5 bg-white rounded-full absolute top-0.5 shadow transition-all ${
                  biometrics ? 'left-6.5' : 'left-0.5'
                }`}
              ></div>
            </button>
          </div>
        </section>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="w-full h-16 bg-[#ba1a1a]/10 hover:bg-[#ba1a1a]/20 text-[#ba1a1a] font-headline font-bold text-base rounded-xl active:scale-95 transition-all cursor-pointer border border-[#ba1a1a]/20 text-center"
        >
          Logout Account
        </button>
      </main>
    </div>
  );
}

export default Settings;

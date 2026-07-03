import React from 'react';

function DriverPendingApproval({ role, onApproveBypass, onBack }) {
  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col w-full relative">
      {/* TopAppBar Integration */}
      <nav className="flex justify-between items-center w-full px-6 py-4 z-50 bg-primary-container shadow-md top-0 sticky">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="transition-transform active:scale-95 text-on-primary-container flex items-center justify-center cursor-pointer">
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="font-headline text-headline-md font-bold tracking-tight text-on-primary-container">JIT Delivery</h1>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-secondary-container/10 rounded-full">
          <span className="w-2 h-2 rounded-full bg-secondary-container animate-pulse"></span>
          <span className="text-secondary-container font-label text-xs font-medium tracking-wider">ONLINE STATE</span>
        </div>
      </nav>

      {/* Developer Instant Approve Bar */}
      <div className="bg-amber-100 border-b border-amber-200 px-6 py-2.5 flex justify-between items-center text-amber-900 text-xs font-semibold">
        <span>⚠️ Developer Sandbox: Test approval flow</span>
        <button
          onClick={onApproveBypass}
          className="bg-amber-800 text-white px-3 py-1 rounded hover:bg-amber-900 active:scale-95 transition-all cursor-pointer"
        >
          Instant Approve
        </button>
      </div>

      <main className="flex-grow flex flex-col relative overflow-hidden">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-[#1A3C6B] to-[#002651] relative pt-12 pb-24 px-6 overflow-hidden flex flex-col items-center text-center">
          <div className="absolute -right-20 top-0 w-80 h-80 bg-secondary-container opacity-10 rounded-full blur-3xl"></div>
          <div className="absolute -left-10 bottom-0 w-64 h-64 bg-primary-fixed-dim opacity-5 rounded-full blur-2xl"></div>

          <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
            {/* Clock Indicator */}
            <div className="relative mb-8 w-56 h-56 group">
              <div className="absolute inset-0 bg-white/5 rounded-full transform rotate-3 scale-105 group-hover:rotate-6 transition-transform duration-500"></div>
              <div className="absolute inset-0 bg-white/10 rounded-full transform -rotate-3 group-hover:-rotate-12 transition-transform duration-500"></div>
              <div className="relative w-full h-full rounded-full bg-surface-container-lowest p-2 shadow-2xl overflow-hidden flex items-center justify-center">
                <span className="material-symbols-outlined text-primary text-8xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                  schedule
                </span>
              </div>
            </div>
            <h2 className="font-headline text-3xl font-extrabold text-white mb-3 leading-tight tracking-tighter">
              Application Under Review
            </h2>
            <p className="font-body text-base text-on-primary/80 font-medium max-w-xs leading-relaxed">
              Our safety compliance team will review and verify your documents within 24–48 hours.
            </p>
          </div>
        </section>

        {/* Info Card Section */}
        <section className="px-6 -mt-12 relative z-20 pb-12 flex-grow w-full max-w-md mx-auto">
          <div className="bg-surface-container-lowest rounded-xl shadow-[0_12px_24px_rgba(26,60,107,0.08)] p-6 border-t-4 border-secondary-container">
            <div className="flex flex-col gap-6">
              <div className="flex items-start gap-4 p-4 bg-surface-container-low rounded-lg">
                <span className="material-symbols-outlined text-secondary-container mt-1">info</span>
                <div>
                  <h4 className="font-headline text-primary font-bold text-base mb-1">What's next?</h4>
                  <p className="text-on-surface-variant text-xs leading-relaxed">
                    We are validating your {role === 'rider' ? 'rider' : 'driver'} credentials and {role === 'rider' ? 'motorcycle' : 'vehicle'} plate verification against Osun State transportation regulations.
                  </p>
                </div>
              </div>

              {/* Support Buttons */}
              <button className="w-full h-14 flex items-center justify-center gap-3 bg-secondary-container text-on-secondary-container font-headline font-extrabold text-lg rounded-xl hover:opacity-90 transition-all active:scale-95 shadow-lg shadow-secondary-container/20 cursor-pointer">
                <span className="material-symbols-outlined">support_agent</span>
                Support Hub
              </button>

              <div className="flex flex-col items-center gap-2">
                <p className="text-on-surface-variant font-label text-xs opacity-60">Need help immediately?</p>
                <a className="text-primary font-bold hover:underline decoration-secondary-container decoration-2 underline-offset-4 text-sm" href="#">
                  Read Safety Checklist
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default DriverPendingApproval;

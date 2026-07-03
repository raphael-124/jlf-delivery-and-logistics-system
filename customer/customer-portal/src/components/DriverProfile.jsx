import React, { useState } from 'react';

function DriverProfile({ role, onNavigate, onLogout }) {
  const [showReviews, setShowReviews] = useState(false);
  const reviews = [
    { id: 1, name: 'Tunde Alabi', rating: 5, date: 'Today', text: 'Very fast courier. Package arrived hot and intact!' },
    { id: 2, name: 'Folake O.', rating: 5, date: 'Yesterday', text: 'Polite rider, verified items before leaving.' },
    { id: 3, name: 'Kunle A.', rating: 4, date: '2 days ago', text: 'Good delivery speed, found my address easily.' }
  ];

  return (
    <div className="bg-background text-on-surface min-h-screen flex flex-col w-full relative pb-32">
      {/* Header */}
      <header className="bg-primary-container shadow-md flex justify-between items-center px-6 py-4 w-full z-50 fixed top-0 left-0">
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('driver_home')}
            className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white active:scale-95 transition-transform cursor-pointer"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="font-headline font-bold text-xl text-on-primary tracking-tighter">Profile</h1>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-tertiary-fixed-dim rounded-full animate-pulse"></div>
          <span className="text-on-primary-container font-label text-xs font-bold tracking-widest">ONLINE</span>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-md mx-auto px-6 pt-24 w-full flex-grow">
        {showReviews ? (
          /* RATINGS & REVIEWS SUB-VIEW */
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowReviews(false)}
                className="w-10 h-10 rounded-xl bg-surface-container-low flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
              >
                <span className="material-symbols-outlined text-primary">arrow_back</span>
              </button>
              <h2 className="font-headline font-extrabold text-2xl text-primary tracking-tight">Customer Reviews</h2>
            </div>

            {/* Ratings Summary Card */}
            <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border border-outline-variant/10 flex items-center justify-between">
              <div>
                <p className="font-headline font-black text-4xl text-primary">4.9</p>
                <p className="text-xs text-on-surface-variant font-medium mt-1">Average rating</p>
              </div>
              <div className="text-right">
                <div className="flex gap-0.5 text-secondary-container">
                  {[1, 2, 3, 4, 5].map(star => (
                    <span key={star} className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  ))}
                </div>
                <p className="text-xs text-outline font-semibold mt-1">248 ratings</p>
              </div>
            </div>

            {/* Feed */}
            <div className="space-y-4">
              {reviews.map(rev => (
                <div key={rev.id} className="bg-surface-container-lowest p-4 rounded-xl shadow-sm border border-outline-variant/10 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-headline font-bold text-primary text-sm">{rev.name}</span>
                    <span className="text-[10px] text-outline">{rev.date}</span>
                  </div>
                  <div className="flex text-secondary-container gap-0.5">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <span key={i} className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    ))}
                  </div>
                  <p className="text-xs text-on-surface-variant leading-relaxed font-body">{rev.text}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* PROFILE DASHBOARD */
          <div className="space-y-6">
            {/* Identity Card */}
            <section className="flex flex-col items-center py-4">
              <div className="relative mb-4">
                <div className="absolute inset-0 bg-secondary-container rounded-full translate-x-1.5 translate-y-1.5 opacity-25"></div>
                <div className="relative w-28 h-28 rounded-full overflow-hidden border-4 border-surface-container-lowest shadow-lg flex items-center justify-center bg-surface-container">
                  <span className="material-symbols-outlined text-5xl text-outline">person</span>
                </div>
                <div className="absolute -bottom-1 -right-1 bg-tertiary-container text-tertiary-fixed px-3 py-1 rounded-full flex items-center gap-1 shadow-md">
                  <span className="material-symbols-outlined text-[12px]" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                  <span className="text-[9px] font-bold">Approved</span>
                </div>
              </div>

              <div className="text-center">
                <h2 className="text-2xl font-black text-primary leading-tight">Aremu Babatunde</h2>
                <p className="text-on-surface-variant text-xs mt-1 font-medium">+234 802 123 4567</p>
                <div className="flex items-center justify-center gap-2 mt-3">
                  <button
                    onClick={() => setShowReviews(true)}
                    className="flex items-center bg-surface-container-lowest px-3.5 py-1 rounded-full shadow-sm hover:bg-surface-container-low transition-colors cursor-pointer text-xs"
                  >
                    <span className="material-symbols-outlined text-secondary-container text-sm mr-1" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="font-bold text-primary">4.9</span>
                    <span className="text-on-surface-variant ml-1">(248)</span>
                  </button>
                  <div className="bg-primary/5 px-3 py-1 rounded-full text-[10px] font-bold text-primary">
                    ID: #OS-99281
                  </div>
                </div>
              </div>
            </section>

            {/* Stats */}
            <section className="grid grid-cols-2 gap-4">
              <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm border border-outline-variant/10">
                <p className="text-outline text-[10px] font-bold uppercase tracking-wider mb-0.5">Total Runs</p>
                <p className="text-xl font-black text-primary">1,284</p>
              </div>
              <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm border border-outline-variant/10">
                <p className="text-outline text-[10px] font-bold uppercase tracking-wider mb-0.5">Today Pay</p>
                <p className="text-xl font-black text-secondary-container">₦4,200</p>
              </div>
            </section>

            {/* Menu List */}
            <section className="space-y-3">
              <div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden border border-outline-variant/10">
                {/* Vehicle details */}
                <button
                  onClick={() => onNavigate('driver_settings')}
                  className="w-full flex items-center justify-between p-4 hover:bg-surface-container-low transition-colors group cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-9 h-9 bg-primary/5 rounded-lg flex items-center justify-center text-primary group-hover:scale-105 transition-transform">
                      <span className="material-symbols-outlined text-lg">
                        {role === 'rider' ? 'motorcycle' : 'directions_car'}
                      </span>
                    </div>
                    <span className="font-bold text-primary text-sm">Vehicle Information</span>
                  </div>
                  <span className="material-symbols-outlined text-outline-variant text-sm">chevron_right</span>
                </button>

                {/* Reviews trigger */}
                <button
                  onClick={() => setShowReviews(true)}
                  className="w-full flex items-center justify-between p-4 hover:bg-surface-container-low transition-colors group cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-9 h-9 bg-primary/5 rounded-lg flex items-center justify-center text-primary group-hover:scale-105 transition-transform">
                      <span className="material-symbols-outlined text-lg">reviews</span>
                    </div>
                    <span className="font-bold text-primary text-sm">Ratings & Reviews</span>
                  </div>
                  <span className="material-symbols-outlined text-outline-variant text-sm">chevron_right</span>
                </button>

                {/* Earnings view shortcut */}
                <button
                  onClick={() => onNavigate('driver_earnings')}
                  className="w-full flex items-center justify-between p-4 hover:bg-surface-container-low transition-colors group cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-9 h-9 bg-primary/5 rounded-lg flex items-center justify-center text-primary group-hover:scale-105 transition-transform">
                      <span className="material-symbols-outlined text-lg">payments</span>
                    </div>
                    <span className="font-bold text-primary text-sm">Earnings Ledger</span>
                  </div>
                  <span className="material-symbols-outlined text-outline-variant text-sm">chevron_right</span>
                </button>
              </div>

              {/* Logout Action */}
              <button
                onClick={onLogout}
                className="w-full flex items-center gap-4 p-4 bg-error-container/20 rounded-xl transition-all active:scale-[0.98] group cursor-pointer"
              >
                <div className="w-9 h-9 bg-error/10 rounded-lg flex items-center justify-center text-error group-hover:bg-error group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined text-lg">logout</span>
                </div>
                <span className="font-black text-error text-sm">Sign Out Portal</span>
              </button>
            </section>
          </div>
        )}
      </main>

      {/* Navigation Footer */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-primary-container/95 backdrop-blur-md rounded-t-xl shadow-lg">
        <button
          onClick={() => onNavigate('driver_home')}
          className="flex flex-col items-center justify-center text-on-primary/60 px-6 py-2 hover:text-on-primary transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined mb-0.5">home</span>
          <span className="font-label text-xs font-semibold">Home</span>
        </button>
        <button
          onClick={() => onNavigate('driver_earnings')}
          className="flex flex-col items-center justify-center text-on-primary/60 px-6 py-2 hover:text-on-primary transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined mb-0.5">payments</span>
          <span className="font-label text-xs font-semibold">Earnings</span>
        </button>
        <button
          onClick={() => onNavigate('driver_profile')}
          className="flex flex-col items-center justify-center bg-secondary-container text-on-secondary-container rounded-xl px-6 py-2 transition-all cursor-pointer"
        >
          <span className="material-symbols-outlined mb-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>person</span>
          <span className="font-label text-xs font-semibold">Profile</span>
        </button>
      </nav>
    </div>
  );
}

export default DriverProfile;

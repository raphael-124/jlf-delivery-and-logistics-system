import React from 'react';

function CourierRoleSelection({ onSelectRole, onBack }) {
  return (
    <div className="bg-background text-on-surface min-h-screen flex flex-col items-center justify-between overflow-hidden w-full px-6 py-12 relative">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="absolute top-6 left-6 w-12 h-12 flex items-center justify-center rounded-xl bg-surface-container-low text-primary hover:bg-surface-container-high transition-colors active:scale-95 duration-200 cursor-pointer z-10"
      >
        <span className="material-symbols-outlined">arrow_back</span>
      </button>

      {/* Background Decorative Blobs */}
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-primary-container/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-20 -left-20 w-64 h-64 bg-secondary-container/5 rounded-full blur-2xl pointer-events-none"></div>

      {/* Header Branding */}
      <header className="w-full text-center max-w-md mt-6">
        <div className="inline-flex items-center justify-center p-4 rounded-2xl bg-primary-container text-on-primary mb-4 shadow-lg">
          <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>
            local_shipping
          </span>
        </div>
        <h1 className="font-display font-extrabold text-4xl tracking-tight text-primary leading-none">
          JIT Courier
        </h1>
        <p className="text-on-surface-variant font-medium mt-2">
          Choose your mode of movement to start earning in Osun State
        </p>
      </header>

      {/* Role Cards (Asymmetrical layout and micro-animations) */}
      <main className="w-full max-w-md my-auto flex flex-col gap-6">
        {/* Rider Option */}
        <button
          onClick={() => onSelectRole('rider')}
          className="w-full text-left bg-surface-container-lowest border-2 border-transparent hover:border-secondary-container rounded-[2rem] p-6 shadow-[0_12px_24px_rgba(26,60,107,0.08)] active:scale-[0.98] hover:scale-[1.01] transition-all duration-300 group flex items-center gap-6 cursor-pointer"
        >
          <div className="w-16 h-16 bg-secondary-container/10 rounded-2xl flex items-center justify-center text-secondary-container group-hover:bg-secondary-container group-hover:text-on-secondary-container transition-colors duration-300">
            <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              motorcycle
            </span>
          </div>
          <div className="flex-1">
            <h2 className="font-headline font-extrabold text-xl text-primary mb-1">
              Rider Portal
            </h2>
            <p className="text-on-surface-variant text-sm font-medium leading-relaxed">
              Deliver food, groceries & small parcels fast using a moped or motorcycle.
            </p>
          </div>
          <span className="material-symbols-outlined text-outline group-hover:text-secondary-container group-hover:translate-x-1 transition-all">
            chevron_right
          </span>
        </button>

        {/* Driver Option */}
        <button
          onClick={() => onSelectRole('driver')}
          className="w-full text-left bg-surface-container-lowest border-2 border-transparent hover:border-secondary-container rounded-[2rem] p-6 shadow-[0_12px_24px_rgba(26,60,107,0.08)] active:scale-[0.98] hover:scale-[1.01] transition-all duration-300 group flex items-center gap-6 cursor-pointer"
        >
          <div className="w-16 h-16 bg-primary-container/10 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary-container group-hover:text-on-primary transition-colors duration-300">
            <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              directions_car
            </span>
          </div>
          <div className="flex-1">
            <h2 className="font-headline font-extrabold text-xl text-primary mb-1">
              Driver Portal
            </h2>
            <p className="text-on-surface-variant text-sm font-medium leading-relaxed">
              Handle bulk items, large parcels & long-distance orders with a car or van.
            </p>
          </div>
          <span className="material-symbols-outlined text-outline group-hover:text-primary group-hover:translate-x-1 transition-all">
            chevron_right
          </span>
        </button>
      </main>

      {/* Footer Branding Notice */}
      <footer className="w-full text-center text-outline text-[11px] leading-relaxed max-w-[280px] mt-6">
        Deliver reliably with the JIT Courier app. By choosing a mode, you access the customized portal.
      </footer>
    </div>
  );
}

export default CourierRoleSelection;

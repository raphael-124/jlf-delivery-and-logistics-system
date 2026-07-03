import React from 'react';

function SplashScreen() {
  return (
    <main className="relative h-screen w-full flex flex-col items-center justify-center bg-primary-container overflow-hidden">
      {/* Animated Background Pulse (Subtle depth Layering) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary rounded-full opacity-20 blur-3xl animate-pulse"></div>
      </div>

      {/* Branding Container */}
      <div className="relative z-10 flex flex-col items-center justify-center space-y-8 px-8 text-center">
        {/* Logo Section */}
        <div className="relative group">
          {/* Decorative Glow */}
          <div className="absolute inset-0 bg-secondary-container/20 blur-2xl rounded-full scale-125 group-hover:scale-150 transition-transform duration-700"></div>
          {/* Main Branding Asset */}
          <div className="relative bg-surface-container-lowest p-6 rounded-full shadow-2xl transition-transform hover:scale-105 duration-500">
            <img
              alt="JLF Delivery Logo"
              className="h-24 w-auto object-contain brightness-0 contrast-200"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDA1TKeT8yFbeZcfOdYyb1c4-7-pHjnepciRpQZRLok6rDf0TL2gwcxUxJ_cyGOSMF5UZFcanmIPf-vdJjkVEOY2nBLycN5-oBwTOq33bKecm7LPSym0vVj3v9ByEXpQ3hk9IKTP2m6cRKfzsB3aGuyy_hHRgABW3VqEAvBiHbdAc8fEkZP91R2LPdN-DMRnoK8LLOzfDvJZgVGDZXWWaE6GdqhjvJOPnJ5GpmYELdhDDWrX2s0fODvuCO2yKUTAr4p5Ltte0SdXPqx"
            />
          </div>
        </div>

        {/* Typography Cluster */}
        <div className="space-y-3">
          <h1 className="font-headline font-extrabold text-4xl md:text-5xl tracking-tight text-on-primary">
            JLF Delivery
          </h1>
          {/* Tagline using Secondary Container (Orange) as requested */}
          <p className="font-body font-bold text-lg md:text-xl text-secondary-container tracking-[0.2em] uppercase">
            Just In Time
          </p>
        </div>
      </div>

      {/* Loader Component (Digital Pulse aesthetic) */}
      <div className="absolute bottom-16 flex flex-col items-center gap-4">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-secondary-container animate-[bounce_1s_infinite_100ms]"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-secondary-container animate-[bounce_1s_infinite_200ms]"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-secondary-container animate-[bounce_1s_infinite_300ms]"></div>
        </div>
        <span className="font-label text-on-primary-container/60 text-[10px] tracking-widest uppercase font-semibold">
          Connecting to Osun Pulse
        </span>
      </div>

      {/* Decorative Nigerian Graphic Element (Asymmetric Localism) */}
      <div className="absolute -bottom-10 -right-10 w-64 h-64 opacity-5 pointer-events-none">
        <svg className="w-full h-full fill-white" viewBox="0 0 100 100">
          <path d="M0,0 L100,0 L100,100 L0,100 Z M50,10 L90,50 L50,90 L10,50 Z"></path>
        </svg>
      </div>
    </main>
  );
}

export default SplashScreen;

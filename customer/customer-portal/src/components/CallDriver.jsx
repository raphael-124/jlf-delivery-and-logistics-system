import React, { useEffect, useState } from 'react';

function CallDriver({ onNavigate }) {
  const [callSecs, setCallSecs] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCallSecs((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatCallDuration = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleEndCall = () => {
    onNavigate('live_tracking');
  };

  return (
    <div className="bg-primary-container text-on-primary min-h-screen flex flex-col items-center justify-between p-8 w-full text-center relative overflow-hidden">
      {/* Decorative Blur Layers */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-secondary-container/10 rounded-full blur-2xl"></div>
      </div>

      {/* Header Info */}
      <header className="pt-12 space-y-2 relative z-10">
        <span className="font-label text-xs font-bold uppercase tracking-widest text-[#a9c7ff] opacity-80">Secure In-App Call</span>
        <h2 className="font-headline font-extrabold text-3xl tracking-tight">Osun Rider</h2>
        <p className="font-body text-sm opacity-60">Connected • {formatCallDuration(callSecs)}</p>
      </header>

      {/* Mid Avatar Graphic */}
      <main className="flex flex-col items-center justify-center relative z-10">
        <div className="relative w-40 h-40 rounded-full overflow-hidden border-4 border-white/20 shadow-2xl scale-100 hover:scale-105 transition-all duration-300">
          {/* Animated pulse halo */}
          <div className="absolute inset-0 bg-[#fc820c]/10 rounded-full animate-ping scale-110"></div>
          <img
            className="w-full h-full object-cover relative z-10"
            alt="driver profile"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCR9WFJaJkYLBhBPQcDoAeCgUIVC0inI0xbXol-7LXVxuaisewV4jWItqz3UiI_IKI5aggCeLTleTrmFA2Ce-p20drraYOsLDueS6xygEcq7DM45Si8t6aTS2GxiR4zgKvr6GJNkn4Y37YJT2g2vTBvJERHKGlcVCHnCmakO5sTPOM__1_BtxZ4JyFYuoWuw7mKJk-Z4jnPd2k4aEjXciLrlr3MKqRwK_-x5MDfs7BBXODUlOdPhkxIdGHsrhg4oAbn0JkzYwMf4tD4"
          />
        </div>
      </main>

      {/* Keypad Shortcuts & Dial Button */}
      <footer className="pb-16 w-full max-w-sm flex flex-col items-center gap-10 relative z-10">
        {/* Toggle options */}
        <div className="flex justify-around w-full px-6">
          <button className="flex flex-col items-center gap-2 text-white/70 hover:text-white cursor-pointer active:scale-95">
            <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
              <span className="material-symbols-outlined text-xl">volume_up</span>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider">Speaker</span>
          </button>
          <button className="flex flex-col items-center gap-2 text-white/70 hover:text-white cursor-pointer active:scale-95">
            <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
              <span className="material-symbols-outlined text-xl">mic_off</span>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider">Mute</span>
          </button>
          <button className="flex flex-col items-center gap-2 text-white/70 hover:text-white cursor-pointer active:scale-95">
            <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
              <span className="material-symbols-outlined text-xl">dialpad</span>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider">Keypad</span>
          </button>
        </div>

        {/* End Call Button */}
        <button
          onClick={handleEndCall}
          className="w-16 h-16 bg-[#ba1a1a] hover:bg-[#ba1a1a]/90 text-white rounded-full flex items-center justify-center active:scale-90 transition-all cursor-pointer shadow-lg shadow-black/20"
        >
          <span className="material-symbols-outlined text-2xl font-bold">call_end</span>
        </button>
      </footer>
    </div>
  );
}

export default CallDriver;

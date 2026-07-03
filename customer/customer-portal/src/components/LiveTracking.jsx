import React from 'react';
import InteractiveMap from './InteractiveMap';

function LiveTracking({ onNavigate }) {
  const steps = [
    { label: 'Order Placed', desc: 'The merchant has confirmed your order.', status: 'done', icon: 'check_circle' },
    { label: 'Preparing Food', desc: 'Chef is preparing your signature meals.', status: 'done', icon: 'restaurant' },
    { label: 'Out for Delivery', desc: 'Rider is on the way to Alekuwodo.', status: 'active', icon: 'moped' },
    { label: 'Arrived', desc: 'Rider is waiting at your gate.', status: 'pending', icon: 'sports_motorsports' }
  ];

  return (
    <div className="bg-background text-on-surface font-body w-full relative min-h-screen flex flex-col">
      {/* TopAppBar */}
      <header className="w-full top-0 sticky bg-primary-container z-40 flex justify-between items-center px-4 h-16 shadow-md">
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('home')}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-on-primary hover:opacity-80 transition-opacity active:scale-95 cursor-pointer"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="font-headline font-bold text-xl text-on-primary select-none">Live Tracking</h1>
        </div>
      </header>

      <main className="max-w-2xl mx-auto w-full px-4 py-8 pb-32 flex-grow flex flex-col space-y-6">
        {/* Live Map Track - Interactive Leaflet Container */}
        <section className="relative h-64 w-full rounded-2xl overflow-hidden shadow-sm border border-outline-variant/10">
          <InteractiveMap
            center={[7.7826, 4.5473]}
            zoom={15}
            markers={[
              { position: [7.7826, 4.5473], icon: 'home', color: '#002651' }, // User Address
              { position: [7.7850, 4.5420], icon: 'moped', color: '#fc820c' }  // Rider
            ]}
          />
        </section>

        {/* Driver Details Card (Bento Grouping) */}
        <section className="bg-surface-container-lowest p-5 rounded-2xl shadow-[0_12px_24px_rgba(26,60,107,0.06)] border border-outline-variant/10 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full overflow-hidden bg-surface-container-high border-2 border-primary-container/10">
              <img
                className="w-full h-full object-cover"
                alt="driver profile"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCR9WFJaJkYLBhBPQcDoAeCgUIVC0inI0xbXol-7LXVxuaisewV4jWItqz3UiI_IKI5aggCeLTleTrmFA2Ce-p20drraYOsLDueS6xygEcq7DM45Si8t6aTS2GxiR4zgKvr6GJNkn4Y37YJT2g2vTBvJERHKGlcVCHnCmakO5sTPOM__1_BtxZ4JyFYuoWuw7mKJk-Z4jnPd2k4aEjXciLrlr3MKqRwK_-x5MDfs7BBXODUlOdPhkxIdGHsrhg4oAbn0JkzYwMf4tD4"
              />
            </div>
            <div>
              <h3 className="font-headline font-extrabold text-primary text-base">Osun Rider</h3>
              <p className="text-xs text-on-surface-variant font-semibold">Verified Partner • 4.9 ★</p>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => onNavigate('chat_with_driver')}
              className="w-12 h-12 flex items-center justify-center rounded-xl bg-surface-container-low text-primary hover:bg-surface-container-high active:scale-90 transition-all cursor-pointer border border-outline-variant/10"
            >
              <span className="material-symbols-outlined text-xl">chat</span>
            </button>
            <button
              onClick={() => onNavigate('call_driver')}
              className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#fc820c]/10 text-secondary-container hover:bg-[#fc820c]/20 active:scale-90 transition-all cursor-pointer border border-[#fc820c]/10"
            >
              <span className="material-symbols-outlined text-xl font-bold">call</span>
            </button>
          </div>
        </section>

        {/* Tracking Milestones */}
        <section className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/5 space-y-6">
          <h2 className="font-headline font-bold text-lg text-primary">Delivery Progress</h2>
          <div className="space-y-6 relative pl-4 before:absolute before:left-6 before:top-3 before:bottom-3 before:w-0.5 before:bg-outline-variant/30">
            {steps.map((st, idx) => (
              <div key={idx} className="flex gap-4 relative items-start">
                {/* Milestone Node */}
                <div
                  className={`w-5 h-5 rounded-full flex items-center justify-center border-2 z-10 -ml-2.5 transition-all ${
                    st.status === 'done'
                      ? 'border-[#005312] bg-[#a3f69c]'
                      : st.status === 'active'
                      ? 'border-secondary-container bg-surface-container-lowest shadow-[0_0_0_4px_rgba(252,130,12,0.2)]'
                      : 'border-outline-variant bg-surface'
                  }`}
                >
                  {st.status === 'done' && (
                    <span className="material-symbols-outlined text-[10px] text-[#005312] font-black">check</span>
                  )}
                  {st.status === 'active' && (
                    <span className="w-1.5 h-1.5 bg-secondary-container rounded-full animate-ping"></span>
                  )}
                </div>
                <div className="space-y-0.5">
                  <p className={`font-headline font-bold text-sm ${st.status === 'done' ? 'text-primary' : st.status === 'active' ? 'text-secondary-container font-extrabold' : 'text-on-surface-variant/60'}`}>
                    {st.label}
                  </p>
                  <p className="text-xs text-on-surface-variant font-medium leading-relaxed">{st.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Confirm Received Button */}
        <button
          onClick={() => onNavigate('receipt')}
          className="w-full h-16 bg-primary text-on-primary font-headline font-extrabold text-base rounded-xl active:scale-95 transition-all cursor-pointer shadow-md hover:bg-primary-container mt-4"
        >
          Mark as Received
        </button>
      </main>
    </div>
  );
}

export default LiveTracking;

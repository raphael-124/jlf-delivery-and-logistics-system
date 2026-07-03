import React from 'react';

function Notifications({ onNavigate }) {
  const notificationsList = [
    {
      id: 1,
      title: 'Discount Code Applied!',
      desc: 'Use promo code "JULY20" on checkout to get ₦1,500 off your next premium meal.',
      time: '10 mins ago',
      icon: 'loyalty',
      color: 'bg-secondary-container/10 text-secondary-container'
    },
    {
      id: 2,
      title: 'Security PIN Set Successfully',
      desc: 'Your 4-digit Secure transaction PIN has been established. You can edit this anytime in Settings.',
      time: '1 hour ago',
      icon: 'security',
      color: 'bg-primary-container/10 text-primary'
    },
    {
      id: 3,
      title: 'Delivery Partner Assigned',
      desc: 'Osun Rider #8432 has been assigned to your order and is heading to pick up.',
      time: 'Yesterday',
      icon: 'local_shipping',
      color: 'bg-tertiary-fixed/20 text-[#005312]'
    }
  ];

  return (
    <div className="bg-background text-on-surface font-body w-full relative min-h-screen flex flex-col">
      {/* TopAppBar */}
      <header className="w-full top-0 sticky bg-primary-container z-40 flex justify-between items-center px-4 h-16 shadow-md text-on-primary">
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('home')}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-on-primary hover:opacity-85 active:scale-95 cursor-pointer"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="font-headline font-bold text-xl select-none">Notifications</h1>
        </div>
      </header>

      <main className="max-w-2xl mx-auto w-full px-4 py-8 flex-grow space-y-4">
        {notificationsList.map((item) => (
          <div
            key={item.id}
            className="bg-surface-container-lowest p-5 rounded-2xl shadow-[0_12px_24px_rgba(26,60,107,0.04)] border border-outline-variant/10 flex gap-4 items-start hover:bg-surface-bright transition-colors"
          >
            <div className={`p-3 rounded-xl ${item.color} shrink-0`}>
              <span className="material-symbols-outlined">{item.icon}</span>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between items-baseline gap-4">
                <h3 className="font-headline font-bold text-primary text-base">{item.title}</h3>
                <span className="text-[10px] text-on-surface-variant/50 font-bold whitespace-nowrap">{item.time}</span>
              </div>
              <p className="text-xs text-on-surface-variant leading-relaxed font-medium">{item.desc}</p>
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}

export default Notifications;

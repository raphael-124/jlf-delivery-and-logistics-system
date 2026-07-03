import React from 'react';

function ProfilePage({ onNavigate, cartCount = 0 }) {
  const user = {
    name: 'Adedeji Olawale',
    email: 'adedeji.olawale@gmail.com',
    deliveries: '32 Completed Deliveries',
    memberSince: 'Member since May 2026',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDEjJEtpZ_XG-HKZia7drdwhPZ56bS__uus58KAXHCagHFP0Jj4GM8FsrZXzCnbX63FAcw310gsWN4a4nAHx680cOG9pQL4j9nq7Xl-ktLh6aS_dkS5Yq8pBDjH0B9HfonmiFhUPZq4QXe0OhJYsTSToAzP0XaV010nmE5l19S5euV5MXl1r-_J0ReTJf8ukl1S3cNt-QYlHcJoNwUnqoQAf0qc309L53TsgsQEeUQwUJfsRJR3esDw1T0pZmxFqPD_IhdL-XZ-Q8NK'
  };

  const menuLinks = [
    { label: 'Book a Ride', desc: 'Request a passenger transport ride immediately', icon: 'local_taxi', route: 'book_ride' },
    { label: 'Book Delivery', desc: 'Request a dispatch courier to supply package logistics', icon: 'moped', route: 'book_delivery' },
    { label: 'Become a Driver', desc: 'Register vehicle credentials to earn commissions', icon: 'local_shipping', route: 'role_selection' },
    { label: 'Address Book', desc: 'Manage your saved delivery address templates', icon: 'location_on', route: 'address_management' },
    { label: 'Payment Hub', desc: 'Secure payment profiles & Paystack cards', icon: 'credit_card', route: 'payment_methods' },
    { label: 'Order History', desc: 'Check records of completed invoices', icon: 'receipt_long', route: 'order_history' },
    { label: 'Account Settings', desc: 'Layout preferences & credentials setup', icon: 'settings', route: 'settings' }
  ];

  return (
    <div className="bg-background text-on-surface font-body w-full relative min-h-screen flex flex-col">
      {/* TopAppBar */}
      <header className="w-full top-0 sticky bg-primary-container z-45 flex justify-between items-center px-4 h-16 shadow-md text-on-primary">
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('home')}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-on-primary hover:opacity-85 active:scale-95 cursor-pointer"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="font-headline font-bold text-xl select-none">Profile Hub</h1>
        </div>
      </header>

      <main className="max-w-2xl mx-auto w-full px-4 py-8 pb-24 flex-grow space-y-8">
        {/* User Card (Premium Bento Styling) */}
        <section className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/10 shadow-sm flex items-center gap-6">
          <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-primary-container/20">
            <img className="w-full h-full object-cover" alt="User avatar" src={user.avatar} />
          </div>
          <div className="space-y-1">
            <h2 className="font-headline font-extrabold text-xl text-primary">{user.name}</h2>
            <p className="text-xs text-on-surface-variant font-medium">{user.email}</p>
            <div className="flex gap-2 items-center pt-2">
              <span className="bg-[#fc820c]/10 text-secondary-container text-[10px] font-bold px-2 py-0.5 rounded-full">
                {user.deliveries}
              </span>
              <span className="text-[10px] text-on-surface-variant/50 font-bold">
                {user.memberSince}
              </span>
            </div>
          </div>
        </section>

        {/* Links Grid */}
        <section className="space-y-3">
          {menuLinks.map((link) => (
            <div
              key={link.label}
              onClick={() => {
                if (link.route === 'role_selection') {
                  window.location.href = 'http://localhost:5175/';
                } else {
                  onNavigate(link.route);
                }
              }}
              className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/10 cursor-pointer hover:bg-surface-bright transition-colors group"
            >
              <div className="flex items-center gap-4">
                <div className="bg-primary-container/10 p-3 rounded-xl text-primary">
                  <span className="material-symbols-outlined">{link.icon}</span>
                </div>
                <div>
                  <h3 className="font-headline font-bold text-primary text-sm">{link.label}</h3>
                  <p className="text-xs text-on-surface-variant font-medium mt-0.5 leading-normal">{link.desc}</p>
                </div>
              </div>
              <span className="material-symbols-outlined text-outline-variant group-hover:text-secondary transition-colors">
                chevron_right
              </span>
            </div>
          ))}
        </section>
      </main>

      {/* BottomNavBar */}
      <nav className="fixed bottom-0 left-0 w-full z-50 backdrop-blur-md bg-primary-container/95 dark:bg-primary/95 shadow-[0_-12px_24px_rgba(26,60,107,0.08)] flex justify-around items-center px-6 py-3 pb-safe">
        <button
          onClick={() => onNavigate('home')}
          className="flex flex-col items-center justify-center text-on-primary/60 hover:text-secondary-container transition-colors active:scale-90 duration-200 cursor-pointer"
        >
          <span className="material-symbols-outlined">home</span>
          <span className="font-label text-[10px]">Home</span>
        </button>

        <button
          onClick={() => onNavigate('order_history')}
          className="flex flex-col items-center justify-center text-on-primary/60 hover:text-secondary-container transition-colors active:scale-90 duration-200 cursor-pointer relative"
        >
          <span className="material-symbols-outlined">package_2</span>
          <span className="font-label text-[10px]">Orders</span>
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-2 bg-secondary-container text-on-secondary-container font-headline font-extrabold text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center border border-primary-container">
              {cartCount}
            </span>
          )}
        </button>

        <button
          onClick={() => onNavigate('profile')}
          className="flex flex-col items-center justify-center bg-secondary-container text-on-secondary-container rounded-xl px-4 py-1.5 active:scale-90 transition-all duration-200 cursor-pointer"
        >
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>person</span>
          <span className="font-label text-[10px] font-bold">Profile</span>
        </button>
      </nav>
    </div>
  );
}

export default ProfilePage;

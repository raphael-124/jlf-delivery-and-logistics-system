import React from 'react';
import InteractiveMap from './InteractiveMap';

function HomeScreen({ onNavigate, cartCount = 0 }) {
  const categories = [
    { id: 'food', label: 'Food', icon: 'restaurant', color: 'text-secondary-container' },
    { id: 'ride', label: 'Book Ride', icon: 'local_taxi', color: 'text-secondary-container' },
    { id: 'packages', label: 'Book Delivery', icon: 'inventory_2', color: 'text-secondary-container' },
    { id: 'groceries', label: 'Groceries', icon: 'shopping_basket', color: 'text-secondary-container' },
    { id: 'drive', label: 'Become Driver', icon: 'local_shipping', color: 'text-secondary-container' },
    { id: 'pharmacy', label: 'Pharmacy', icon: 'medical_services', color: 'text-secondary-container' },
  ];

  const recentStores = [
    {
      id: 'mama_cass',
      name: 'Mama Cass Kitchen',
      rating: '4.8',
      type: 'Nigerian • 20-30 mins',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCU-ElGMBxTELM7EYxFWJH1SZlKcX4_xPd3ly6cQ-C74_PfAXrP1tpT4B-QGk3Hdeozbv3ict0mOyzqYYYkozbvrS5b48LHeJjyCx4iSS_CxBxGJtG9WZTXKyrqFbUC9KVAWc3akGvONWZPWN6i_6e0jcsoRTk21O1EC9m4n85uX-XeGmbikAmb7cp5hjKfTONhInBv8lJdLP45-ZdoBZeMe0ZTdEmiYPZ3WOrcOIDm9zU8a_PzYUY4FtfQjlvzGY45zf8G7fE_LIa-'
    },
    {
      id: 'shoprite',
      name: 'Shoprite Osogbo',
      rating: '4.5',
      type: 'Groceries • 45-55 mins',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDMFpBaZL_Ovxs9su9TNOIrQOmTT6ejeYr6zyjP5YPZP6UnUGI9PPrMrCc04SAtiqyfdgu51RiUI6zbpTrFquX2Jg5NXZAbO7fQvDhbSPWGML-aiiDp1q7xEFP9KLfKFwhlo2IiW-tusAkMvHUR3D-y_6-qK0kI4yxZwpTxFrNmB5EswH3r-xxF8KzHnRrlznhDD2Zzu0rz9WKHhTB5BM2kEy6KoKV0AfwOJVVn4T58GNpWdoMpyfbOysVAujZouh_tgtQC5FCzYssG'
    },
    {
      id: 'pizza_house',
      name: 'Pizza House',
      rating: '4.9',
      type: 'Italian • 15-25 mins',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQNEdWP_-6MmdnTUtt4NwarCaOdF7JZ2sYZMTOncJ8DsWG_YlLQzuMJOQn4Zneafd1ZQ5UhwtWZ7xF76yvbI31RLCCtJ2DiYNugk8ZJVq23zR4n9ldZRDH5wChrerAvMkk0LfCpFTlJ83rL6enOicGcwpP1HP9qI2B1UjZjEEnCCRGLBbqwWfpOSPuVuV0I7kU-vhx5plF7F6j9H8qEWertMI84Z49X10FcTy_bpvDfosr29VtfW3kRh8442Bs3OkZMz8FjYhNix4Q'
    }
  ];

  return (
    <div className="bg-background text-on-surface font-body min-h-screen flex flex-col w-full relative">
      {/* TopAppBar */}
      <header className="w-full sticky top-0 bg-primary-container z-40 flex justify-between items-center px-4 h-16 shadow-md">
        <div className="flex items-center gap-3">
          <div 
            onClick={() => onNavigate('profile')}
            className="w-10 h-10 rounded-full overflow-hidden border-2 border-on-primary/20 cursor-pointer hover:scale-105 transition-transform"
          >
            <img
              alt="user profile"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEjJEtpZ_XG-HKZia7drdwhPZ56bS__uus58KAXHCagHFP0Jj4GM8FsrZXzCnbX63FAcw310gsWN4a4nAHx680cOG9pQL4j9nq7Xl-ktLh6aS_dkS5Yq8pBDjH0B9HfonmiFhUPZq4QXe0OhJYsTSToAzP0XaV010nmE5l19S5euV5MXl1r-_J0ReTJf8ukl1S3cNt-QYlHcJoNwUnqoQAf0qc309L53TsgsQEeUQwUJfsRJR3esDw1T0pZmxFqPD_IhdL-XZ-Q8NK"
            />
          </div>
          <h1 className="font-headline font-bold text-xl text-on-primary select-none">JLF Delivery</h1>
        </div>
        <button
          onClick={() => onNavigate('notifications')}
          className="text-on-primary hover:opacity-80 transition-opacity active:scale-95 transition-transform w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/10 cursor-pointer"
        >
          <span className="material-symbols-outlined">notifications</span>
        </button>
      </header>
 
      <main className="flex-1 relative flex flex-col pb-24 overflow-y-auto">
        {/* Map Canvas - Live Movable Leaflet Container */}
        <div className="relative h-64 w-full overflow-hidden shadow-inner">
          <InteractiveMap
            center={[7.7826, 4.5473]}
            zoom={14}
            markers={[
              { position: [7.7850, 4.5420], icon: 'delivery_dining', color: '#002651' },
              { position: [7.7810, 4.5510], icon: 'moped', color: '#002651' },
              { position: [7.7780, 4.5450], icon: 'delivery_dining', color: '#002651' }
            ]}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-transparent pointer-events-none"></div>
        </div>
 
        {/* Floating UI Over Map/Lower Screen */}
        <div className="px-4 -mt-8 relative z-10 space-y-6">
          {/* Search Bar Section */}
          <div className="w-full max-w-2xl mx-auto space-y-3">
            <div 
              onClick={() => onNavigate('search_results')}
              className="bg-surface-container-lowest rounded-xl shadow-[0_12px_24px_rgba(26,60,107,0.08)] flex items-center px-4 py-3 gap-3 border border-outline-variant/20 cursor-pointer hover:bg-surface-container-low transition-colors"
            >
              <span className="material-symbols-outlined text-primary">location_on</span>
              <input
                readOnly
                className="flex-1 bg-transparent border-none focus:ring-0 text-lg placeholder:text-on-surface-variant font-medium cursor-pointer"
                placeholder="Where should we deliver to?"
                type="text"
              />
              <span className="material-symbols-outlined text-on-surface-variant">tune</span>
            </div>
 
            {/* Category Chips */}
            <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar scroll-smooth">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    if (cat.id === 'ride') onNavigate('book_ride');
                    else if (cat.id === 'packages') onNavigate('book_delivery');
                    else if (cat.id === 'drive') onNavigate('role_selection');
                    else onNavigate('search_results');
                  }}
                  className="flex items-center gap-2 bg-surface-container-lowest border border-outline-variant/10 px-5 py-2.5 rounded-full shadow-sm hover:bg-surface-container-high transition-colors whitespace-nowrap active:scale-95 cursor-pointer"
                >
                  <span
                    className={`material-symbols-outlined ${cat.color}`}
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    {cat.icon}
                  </span>
                  <span className="font-label text-sm font-bold text-primary">{cat.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Recent Stores */}
          <div className="w-full max-w-4xl mx-auto">
            <div className="flex justify-between items-end mb-3 px-2">
              <h2 className="font-headline font-extrabold text-primary text-xl tracking-tight">Recent Stores</h2>
              <button 
                onClick={() => onNavigate('search_results')}
                className="text-secondary font-bold text-sm cursor-pointer hover:underline"
              >
                View All
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pb-4">
              {recentStores.map((store) => (
                <div
                  key={store.id}
                  onClick={() => onNavigate(store.id === 'mama_cass' ? 'store_details' : 'search_results')}
                  className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0_12px_24px_rgba(26,60,107,0.08)] flex flex-col active:scale-[0.98] transition-transform cursor-pointer hover:shadow-xl"
                >
                  <div className="h-32 w-full relative">
                    <img className="w-full h-full object-cover" alt={store.name} src={store.image} />
                    <div className="absolute top-2 right-2 bg-secondary-container text-on-secondary-container px-2 py-1 rounded-lg font-bold text-xs shadow-md">
                      {store.rating} ★
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-headline font-bold text-primary hover:text-secondary transition-colors">{store.name}</h3>
                    <p className="text-on-surface-variant text-sm font-medium">{store.type}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* BottomNavBar */}
      <nav className="fixed bottom-0 left-0 w-full z-50 backdrop-blur-md bg-primary-container/95 dark:bg-primary/95 shadow-[0_-12px_24px_rgba(26,60,107,0.08)] flex justify-around items-center px-6 py-3 pb-safe">
        {/* Home (Active) */}
        <button
          onClick={() => onNavigate('home')}
          className="flex flex-col items-center justify-center bg-secondary-container text-on-secondary-container rounded-xl px-4 py-1.5 active:scale-90 transition-all duration-200 cursor-pointer"
        >
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>home</span>
          <span className="font-label text-[10px] font-bold">Home</span>
        </button>

        {/* Orders (Inactive) */}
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

        {/* Profile (Inactive) */}
        <button
          onClick={() => onNavigate('profile')}
          className="flex flex-col items-center justify-center text-on-primary/60 hover:text-secondary-container transition-colors active:scale-90 duration-200 cursor-pointer"
        >
          <span className="material-symbols-outlined">person</span>
          <span className="font-label text-[10px]">Profile</span>
        </button>
      </nav>
    </div>
  );
}

export default HomeScreen;

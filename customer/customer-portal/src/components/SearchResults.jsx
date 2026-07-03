import React, { useState, useMemo } from 'react';
import InteractiveMap from './InteractiveMap';
import { INITIAL_STORES } from '../data/catalog';

function SearchResults({ onNavigate, cartCount = 0 }) {
  const [isMapView, setIsMapView] = useState(false);
  const [searchQuery, setSearchQuery] = useState('Premium Jollof');

  // Load stores from dynamic database catalog
  const results = useMemo(() => {
    const saved = localStorage.getItem('jlf_catalog_stores');
    return saved ? JSON.parse(saved) : INITIAL_STORES;
  }, []);

  return (
    <div className="bg-surface font-body text-on-surface min-h-screen flex flex-col w-full relative">
      {/* Top Navigation Anchor */}
      <nav className="bg-primary-container w-full top-0 sticky z-50 flex justify-between items-center px-4 h-16 shadow-lg">
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('home')}
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/10 text-on-primary hover:bg-white/20 transition-colors active:scale-95 duration-200 cursor-pointer"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <span className="font-headline font-bold text-xl text-on-primary select-none">JLF Delivery</span>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => onNavigate('notifications')}
            className="text-on-primary hover:opacity-80 transition-opacity active:scale-95 w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/10 cursor-pointer"
          >
            <span className="material-symbols-outlined">notifications</span>
          </button>
        </div>
      </nav>

      <main className="pb-24 max-w-5xl mx-auto w-full flex-1">
        {/* Search & View Toggle Section */}
        <header className="p-4 space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex-1 bg-surface-container-high rounded-xl h-12 flex items-center px-4 gap-3">
              <span className="material-symbols-outlined text-outline">search</span>
              <input
                className="bg-transparent border-none focus:ring-0 text-lg font-medium w-full p-0 text-primary outline-none"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex bg-surface-container-high rounded-xl p-1">
              <button
                onClick={() => setIsMapView(false)}
                className={`px-4 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                  !isMapView ? 'bg-surface-container-lowest shadow-sm text-primary' : 'text-outline hover:text-primary'
                }`}
              >
                <span className="material-symbols-outlined align-middle">list</span>
              </button>
              <button
                onClick={() => setIsMapView(true)}
                className={`px-4 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                  isMapView ? 'bg-surface-container-lowest shadow-sm text-primary' : 'text-outline hover:text-primary'
                }`}
              >
                <span className="material-symbols-outlined align-middle">map</span>
              </button>
            </div>
          </div>

          {/* Filter Chips */}
          <div className="flex gap-2 overflow-x-auto hide-scrollbar py-2">
            <button className="flex items-center gap-1.5 px-4 py-2 bg-secondary-container text-on-secondary-container rounded-full font-label text-sm whitespace-nowrap shadow-sm cursor-pointer hover:opacity-90">
              <span className="material-symbols-outlined text-sm">distance</span> Distance
            </button>
            <button className="flex items-center gap-1.5 px-4 py-2 bg-surface-container-lowest text-on-surface-variant rounded-full font-label text-sm whitespace-nowrap border border-outline-variant/20 cursor-pointer hover:bg-surface-container-high">
              <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span> Rating
            </button>
            <button className="flex items-center gap-1.5 px-4 py-2 bg-surface-container-lowest text-on-surface-variant rounded-full font-label text-sm whitespace-nowrap border border-outline-variant/20 cursor-pointer hover:bg-surface-container-high">
              <span className="material-symbols-outlined text-sm">schedule</span> Time
            </button>
            <button className="flex items-center gap-1.5 px-4 py-2 bg-surface-container-lowest text-on-surface-variant rounded-full font-label text-sm whitespace-nowrap border border-outline-variant/20 cursor-pointer hover:bg-surface-container-high">
              <span className="material-symbols-outlined text-sm">payments</span> Price
            </button>
          </div>
        </header>

        {isMapView ? (
          /* Map View Mode - Interactive Live Map */
          <section className="px-4 relative h-[50vh] rounded-2xl overflow-hidden shadow-lg border border-outline-variant/20">
            <InteractiveMap
              center={[7.7850, 4.5420]}
              zoom={15}
              markers={[
                { position: [7.7850, 4.5420], icon: 'restaurant', color: '#fc820c' }
              ]}
            />
          </section>
        ) : (
          /* Results Canvas List (Bento-style list) */
          <section className="px-4 grid grid-cols-1 md:grid-cols-2 gap-6">
            {results.map((item) => (
              <div
                key={item.id}
                onClick={() => onNavigate('store_details', item.id)}
                className={`group relative bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0_12px_24px_rgba(26,60,107,0.08)] transition-all hover:-translate-y-1 cursor-pointer hover:shadow-xl ${
                  item.shifted ? 'md:mt-8' : ''
                }`}
              >
                <div className="relative h-48 w-full overflow-hidden">
                  <img
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    src={item.image}
                  />
                  <div className="absolute top-4 left-4 bg-primary-container text-on-primary px-3 py-1 rounded-full text-xs font-bold">
                    {item.distance}
                  </div>
                  {item.discount && (
                    <div className="absolute bottom-4 right-4 bg-secondary-container text-on-secondary-container px-3 py-1 rounded-lg text-xs font-black shadow-lg">
                      {item.discount}
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-headline font-bold text-lg text-primary group-hover:text-secondary transition-colors">
                        {item.name}
                      </h3>
                      <p className="text-on-surface-variant text-sm">{item.type}</p>
                    </div>
                    <div className="flex items-center bg-tertiary-fixed text-on-tertiary-fixed px-2 py-1 rounded-lg">
                      <span className="material-symbols-outlined text-sm mr-1" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                      <span className="font-bold text-xs">{item.rating}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 mt-4 pt-4 border-t border-surface-container-high">
                    <div className="flex items-center gap-1.5 text-on-surface-variant text-xs font-medium">
                      <span className="material-symbols-outlined text-sm">timer</span>
                      <span>{item.time}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-secondary font-bold text-xs">
                      <span>{item.fee}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </section>
        )}
      </main>

      {/* Floating Navigation Shell */}
      <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-6 py-3 pb-safe bg-primary-container/95 dark:bg-primary/95 shadow-[0_-12px_24px_rgba(26,60,107,0.08)]">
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
          className="flex flex-col items-center justify-center text-on-primary/60 hover:text-secondary-container transition-colors active:scale-90 duration-200 cursor-pointer"
        >
          <span className="material-symbols-outlined">person</span>
          <span className="font-label text-[10px]">Profile</span>
        </button>
      </nav>
    </div>
  );
}

export default SearchResults;

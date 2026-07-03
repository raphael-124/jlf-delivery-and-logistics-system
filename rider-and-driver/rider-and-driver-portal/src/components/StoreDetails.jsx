import React from 'react';

const MENU_ITEMS = [
  {
    id: 'jollof',
    name: 'Signature Jollof Rice',
    description: 'Authentic firewood smoked jollof rice served with spicy grilled chicken and plantain.',
    price: 4500,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDequoRLhjG0njs67HCrZffFuwFon6pr5LxuCzEdVJeoHYVez8QtNer-WQpCqzmAUWc7ou1AJZxKO-eXSTVZZ_YsJEsbIQr8iizs730RkMEZzJXORqWIUNTknRfX0OEjQ4NZPNa-zERDxI2J8hZU-bJnePIv0J33Wfs-v3MuiCGYFuzyFJK3lKQsEE9FDdrpoWVn4v9q6lBd48_c80vGc5-TGN9sahG4Sfg4zIK8NOu06flqWnqSLcfq2-FRzJL_1f1qLjyJXSiQ9ta'
  },
  {
    id: 'egusi',
    name: 'Special Egusi Soup',
    description: 'Rich melon seed soup with choice of goat meat or stockfish. Served with soft pounded yam.',
    price: 5200,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDYxPjDmh4iiyxg_yJQyYaIntClrhwycN8CIsXY4zjr_qPeAclyCvTcef-2fTarM_IKs6k2tuU9XwY9DuQU2kNdDmITmy9S6xWgzRUvjVaJ-DWt904fb7I69xYFWySkDbEqy2N6UpZofRBVJDbV7Pfj_XOj3A2j-aDr0tD6rsimgrDYdsMgwwtHW7PQeD7mPQOWV0M1eH0-9qFLNsQ0PkCUJsqTVXY-RoARyOgS9__R5tn5RSgbqUD6WATWFB7eeSCzAHbJB55o3bYn'
  },
  {
    id: 'snails',
    name: 'Peppered Snails',
    description: 'Large forest snails slow-cooked in a spicy habanero and onion sauce.',
    price: 6800,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQCrpZQyUz4XM-JudPZ68bXidi0UL1aZl5J0KUtku408pXFmLQGXIL-nV6I1_0NP-soZGaIkhM8Xw5qIvxLOi6bHEu5xYEYwy-K3oIbnPfAGER-KEUErHknxsMh7kGtR_rIcGgnIVWVWfMGYZc7cvr7mDVgAB-JXmZqZe2B2nKCedDxZJdVJdXZV8QdPolVlXuKJRk47JVUrchQ3mObV3V2mkzaqy8aYqWj267k8RnaTpGzrbmWoFqqQKhmKFt9kudoyW6A-9Xlkl8'
  },
  {
    id: 'zobo',
    name: 'Artisanal Zobo',
    description: 'Chilled hibiscus tea infused with ginger, cloves, and natural honey.',
    price: 1200,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA6-JlBlU3zFGXP5BYN1C_gY4HdOTZL5esKvT5h-tjtpKQ9y2Wpgsy44Mz_Kx7QXyVPrOwJTia-UhV-Yt_3iHmDXa5izgAKopuNRM9RCbVeq4W1CWvOJPMMiZAAuNJQBI8qU-wIaKP9zsXudbSwvY7ZUwuJewONm9jd2UMg-RvGhzLIarE-gYzeyuKZcy07QOc5sPtTeAfbhpYt_SStLPKnFrm4_1ONiZjAWTXaroda96CT4AXhtFWy_EeQ64VefHpQDhLn3X7qqp0i'
  }
];

function StoreDetails({ onNavigate, cart, onUpdateCart }) {
  const getQty = (itemId) => cart[itemId]?.qty || 0;

  const handleIncrement = (item) => {
    const currentQty = getQty(item.id);
    onUpdateCart(item.id, {
      name: item.name,
      price: item.price,
      image: item.image,
      qty: currentQty + 1
    });
  };

  const handleDecrement = (itemId) => {
    const currentQty = getQty(itemId);
    if (currentQty <= 1) {
      // Remove item
      const newCart = { ...cart };
      delete newCart[itemId];
      onUpdateCart(itemId, null);
    } else {
      onUpdateCart(itemId, {
        ...cart[itemId],
        qty: currentQty - 1
      });
    }
  };

  // Calculate totals
  const totalItems = Object.values(cart).reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = Object.values(cart).reduce((sum, item) => sum + item.qty * item.price, 0);

  return (
    <div className="bg-background text-on-surface font-body w-full relative min-h-screen flex flex-col">
      {/* Top Navigation Shell */}
      <nav className="sticky top-0 w-full z-50 bg-primary-container h-16 flex justify-between items-center px-4 shadow-md">
        <div className="flex items-center gap-4">
          <button
            onClick={() => onNavigate('home')}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-on-primary hover:opacity-80 transition-opacity active:scale-95 cursor-pointer"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <span className="font-headline font-bold text-xl text-on-primary select-none">JLF Delivery</span>
        </div>
        <div className="flex items-center gap-2">
          <button className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-on-primary hover:opacity-80 transition-opacity active:scale-95 cursor-pointer">
            <span className="material-symbols-outlined">favorite</span>
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-on-primary hover:opacity-80 transition-opacity active:scale-95 cursor-pointer">
            <span className="material-symbols-outlined">share</span>
          </button>
        </div>
      </nav>

      <main className="pb-32 flex-1">
        {/* Hero Section */}
        <section className="relative h-64 w-full">
          <img
            className="w-full h-full object-cover animate-fade-in"
            alt="Osun Kitchen & Grill kitchen environment"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAqzTlzrHqmvEyjRap20E7OaMhTb1vcNrcfRQE9NXjCmVORJ8bK3HVtaAOYMm8U7NYotTUsUaTvFcrn91gwuwPTahPNb-gcKNPAmxd8dOZh9OscQi4AbIrrEXSjJYAUHoZSkwh8eQuJ6uvNqexLaY9tKCLmOY5ULRjX6gqpwCs7JPFanCKHcjS6jspnB5WpYDkNeiEJXFZhdfae1H0zo9wNrEOLmOMho_LNQIs2EojtrwFwjJKsC9kiG76-w30qR3RGVuC7Cj_e1Y-b"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-6 w-full">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary-container text-on-secondary-container font-bold mb-3 shadow-lg rounded-full">
              <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>stars</span>
              <span className="text-[10px] font-label uppercase tracking-wider font-extrabold">Top Rated</span>
            </div>
            <h1 className="font-display font-extrabold text-3xl text-primary tracking-tight">Osun Kitchen &amp; Grill</h1>
          </div>
        </section>

        {/* Store Meta Badges */}
        <section className="px-6 flex flex-wrap gap-3 mb-8 mt-4">
          <div className="flex items-center gap-2 bg-surface-container-low px-4 py-2 rounded-xl">
            <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            <span className="font-label font-bold text-primary">4.8 (500+)</span>
          </div>
          <div className="flex items-center gap-2 bg-surface-container-low px-4 py-2 rounded-xl">
            <span className="material-symbols-outlined text-secondary">schedule</span>
            <span className="font-label font-bold text-primary">25-35 min</span>
          </div>
          <div className="flex items-center gap-2 bg-surface-container-low px-4 py-2 rounded-xl">
            <span className="material-symbols-outlined text-secondary">delivery_dining</span>
            <span className="font-label font-bold text-primary">₦850.00</span>
          </div>
        </section>

        {/* Menu Tabs */}
        <nav className="sticky top-16 bg-background z-40 px-6 overflow-x-auto no-scrollbar py-2 border-b border-outline-variant/10">
          <ul className="flex gap-4">
            <li><button className="px-6 py-2.5 bg-primary text-on-primary rounded-full font-bold text-sm">Popular</button></li>
            <li><button className="px-6 py-2.5 bg-surface-container text-on-surface-variant rounded-full font-bold text-sm hover:bg-surface-container-high transition-colors">Swallow Items</button></li>
            <li><button className="px-6 py-2.5 bg-surface-container text-on-surface-variant rounded-full font-bold text-sm hover:bg-surface-container-high transition-colors">Rice Dishes</button></li>
            <li><button className="px-6 py-2.5 bg-surface-container text-on-surface-variant rounded-full font-bold text-sm hover:bg-surface-container-high transition-colors">Chilled Drinks</button></li>
          </ul>
        </nav>

        {/* Item List */}
        <section className="px-6 mt-8 space-y-6">
          <h2 className="font-headline font-bold text-xl text-primary flex items-center gap-2">
            <span className="w-2 h-8 bg-secondary-container rounded-full"></span>
            Popular Items
          </h2>

          {MENU_ITEMS.map((item) => {
            const qty = getQty(item.id);
            return (
              <div
                key={item.id}
                className="group bg-surface-container-lowest rounded-xl p-4 flex gap-4 transition-all hover:shadow-[0_12px_24px_rgba(26,60,107,0.08)]"
              >
                <div className="w-24 h-24 rounded-xl overflow-hidden shrink-0 shadow-sm border border-outline-variant/10">
                  <img className="w-full h-full object-cover" alt={item.name} src={item.image} />
                </div>
                <div className="flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="font-headline font-bold text-primary text-base leading-tight">{item.name}</h3>
                    <p className="text-on-surface-variant text-xs line-clamp-2 mt-1 leading-normal font-medium">
                      {item.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="font-headline font-extrabold text-primary text-lg">
                      ₦{item.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </span>
                    {qty === 0 ? (
                      <button
                        onClick={() => handleIncrement(item)}
                        className="w-10 h-10 bg-secondary-container text-on-secondary-container rounded-xl flex items-center justify-center active:scale-90 transition-all cursor-pointer shadow-sm hover:opacity-90"
                      >
                        <span className="material-symbols-outlined font-bold">add</span>
                      </button>
                    ) : (
                      <div className="flex items-center gap-3 bg-surface-container px-2 py-1 rounded-xl shadow-sm border border-outline-variant/10">
                        <button
                          onClick={() => handleDecrement(item.id)}
                          className="text-primary font-bold w-6 h-6 flex items-center justify-center hover:bg-surface-container-high rounded-lg cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-sm font-bold">remove</span>
                        </button>
                        <span className="font-bold text-primary text-sm select-none">{qty}</span>
                        <button
                          onClick={() => handleIncrement(item)}
                          className="text-primary font-bold w-6 h-6 flex items-center justify-center hover:bg-surface-container-high rounded-lg cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-sm font-bold">add</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </section>
      </main>

      {/* Sticky Cart Bar */}
      {totalItems > 0 && (
        <div className="fixed bottom-0 w-full z-50 p-6 pointer-events-none animate-fade-in">
          <div className="max-w-md mx-auto pointer-events-auto">
            <button
              onClick={() => onNavigate('cart')}
              className="w-full bg-primary-container/95 backdrop-blur-md rounded-2xl h-16 px-6 flex items-center justify-between shadow-[0_12px_24px_rgba(26,60,107,0.3)] active:scale-[0.98] transition-transform cursor-pointer hover:bg-primary-container"
            >
              <div className="flex items-center gap-4">
                <div className="relative">
                  <span className="material-symbols-outlined text-on-primary text-2xl">shopping_cart</span>
                  <span className="absolute -top-2 -right-2 bg-secondary-container text-on-secondary-container text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border border-primary-container shadow-md">
                    {totalItems}
                  </span>
                </div>
                <div className="text-left">
                  <p className="text-on-primary-container/80 text-[10px] font-label font-bold uppercase tracking-widest leading-none">View Cart</p>
                  <p className="text-on-primary font-headline font-extrabold text-lg">
                    ₦{totalPrice.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-on-primary font-bold text-sm">
                <span>Checkout</span>
                <span className="material-symbols-outlined text-sm font-bold">chevron_right</span>
              </div>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default StoreDetails;

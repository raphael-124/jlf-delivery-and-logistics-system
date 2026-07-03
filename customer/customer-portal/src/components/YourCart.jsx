import React, { useState } from 'react';
import { useToast } from './ToastProvider';

function YourCart({ onNavigate, cart, onUpdateCart }) {
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const showToast = useToast();

  const cartItems = Object.entries(cart).map(([id, item]) => ({
    id,
    ...item
  }));

  const handleIncrement = (item) => {
    onUpdateCart(item.id, {
      ...item,
      qty: item.qty + 1
    });
  };

  const handleDecrement = (item) => {
    if (item.qty <= 1) {
      handleRemove(item.id);
    } else {
      onUpdateCart(item.id, {
        ...item,
        qty: item.qty - 1
      });
    }
  };

  const handleRemove = (itemId) => {
    onUpdateCart(itemId, null);
  };

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'JULY20') {
      setAppliedPromo({ code: 'JULY20', discount: 1500 });
      showToast('Promo code JULY20 applied! You saved ₦1,500.', 'success');
    } else {
      showToast('Invalid promo code. Try "JULY20" for ₦1,500 off.', 'error');
    }
  };

  // Pricing Calculations
  const subtotal = cartItems.reduce((sum, item) => sum + item.qty * item.price, 0);
  const deliveryFee = subtotal > 0 ? 850 : 0;
  const discount = appliedPromo ? appliedPromo.discount : 0;
  const total = Math.max(0, subtotal + deliveryFee - discount);

  if (cartItems.length === 0) {
    return (
      <div className="bg-background text-on-surface font-body min-h-screen flex flex-col items-center justify-center p-6 w-full text-center">
        <span className="material-symbols-outlined text-primary/30 text-8xl mb-6">shopping_cart_off</span>
        <h2 className="font-headline font-bold text-2xl text-primary mb-2">Your cart is empty</h2>
        <p className="text-on-surface-variant max-w-sm mb-8 leading-relaxed">
          Looks like you haven't added anything to your cart yet. Explore local stores to get started.
        </p>
        <button
          onClick={() => onNavigate('home')}
          className="px-8 h-14 bg-secondary-container text-on-secondary-container font-headline font-bold text-lg rounded-xl active:scale-95 transition-all shadow-md cursor-pointer hover:opacity-90"
        >
          Browse Stores
        </button>
      </div>
    );
  }

  return (
    <div className="bg-background text-on-surface font-body w-full relative min-h-screen flex flex-col">
      {/* TopAppBar */}
      <header className="w-full sticky top-0 bg-primary-container z-40 flex justify-between items-center px-4 h-16 shadow-md">
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('store_details')}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-on-primary hover:opacity-80 transition-opacity active:scale-95 cursor-pointer"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="font-headline font-bold text-xl text-on-primary select-none">Your Cart</h1>
        </div>
        <button
          onClick={() => onNavigate('notifications')}
          className="text-on-primary hover:opacity-80 transition-opacity active:scale-95 transition-transform w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/10 cursor-pointer"
        >
          <span className="material-symbols-outlined">notifications</span>
        </button>
      </header>

      <main className="max-w-2xl mx-auto w-full px-4 py-8 pb-48 flex-1">
        {/* Title Intro */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-primary">Your Cart</h1>
          <p className="text-on-surface-variant font-medium mt-1">Check your items before processing payment</p>
        </div>

        {/* Cart Items List */}
        <section className="space-y-4">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="bg-surface-container-lowest p-5 rounded-xl flex gap-4 shadow-[0_12px_24px_rgba(26,60,107,0.04)] items-center"
            >
              <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 bg-surface-container border border-outline-variant/10">
                <img className="w-full h-full object-cover" alt={item.name} src={item.image} />
              </div>
              <div className="flex-grow">
                <div className="flex justify-between items-start">
                  <h3 className="font-bold text-lg text-primary leading-tight hover:text-secondary transition-colors">
                    {item.name}
                  </h3>
                  <button
                    onClick={() => handleRemove(item.id)}
                    className="text-error hover:opacity-75 transition-opacity cursor-pointer w-8 h-8 flex items-center justify-center rounded-lg hover:bg-error-container/20"
                  >
                    <span className="material-symbols-outlined text-xl">delete</span>
                  </button>
                </div>
                <p className="text-xs text-on-surface-variant mb-3 font-medium">Spicy & Hot Portion</p>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-extrabold text-primary">
                    ₦{(item.price * item.qty).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </span>
                  <div className="flex items-center gap-3 bg-surface-container-low px-2 py-1 rounded-xl shadow-sm border border-outline-variant/10">
                    <button
                      onClick={() => handleDecrement(item)}
                      className="w-6 h-6 flex items-center justify-center bg-surface-container-highest rounded-lg text-primary hover:bg-surface-dim transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-sm font-bold">remove</span>
                    </button>
                    <span className="font-bold text-primary text-sm select-none">{item.qty}</span>
                    <button
                      onClick={() => handleIncrement(item)}
                      className="w-6 h-6 flex items-center justify-center bg-primary text-on-primary rounded-lg hover:opacity-90 transition-opacity cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-sm font-bold">add</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* Financial Breakdown */}
        <section className="mt-12 bg-surface-container-low p-6 rounded-xl space-y-4 shadow-sm border border-outline-variant/5">
          <div className="flex justify-between items-center text-sm font-medium">
            <span className="text-on-surface-variant">Subtotal</span>
            <span className="font-bold text-primary">
              ₦{subtotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </span>
          </div>
          <div className="flex justify-between items-center text-sm font-medium">
            <span className="text-on-surface-variant">Delivery Fee</span>
            <span className="font-bold text-primary">
              ₦{deliveryFee.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </span>
          </div>
          {appliedPromo && (
            <div className="flex justify-between items-center text-sm font-bold text-[#005312] bg-[#a3f69c]/20 p-2 rounded-lg">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">loyalty</span>
                <span>Promo Discount ({appliedPromo.code})</span>
              </div>
              <span>-₦{discount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
            </div>
          )}
          <div className="h-[2px] bg-outline-variant/20 my-2"></div>
          <div className="flex justify-between items-center">
            <span className="text-xl font-extrabold text-primary">Total Amount</span>
            <span className="text-2xl font-black text-primary">
              ₦{total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </span>
          </div>
        </section>

        {/* Promo Code Input */}
        <div className="mt-6 flex gap-3">
          <input
            className="flex-grow bg-surface-container-highest border-none rounded-xl h-14 px-5 text-on-surface placeholder:text-on-surface-variant focus:ring-2 focus:ring-secondary transition-all font-semibold outline-none"
            placeholder="Promo code (e.g. JULY20)"
            type="text"
            value={promoCode}
            onChange={(e) => setPromoCode(e.target.value)}
          />
          <button
            onClick={handleApplyPromo}
            className="px-6 h-14 bg-primary text-on-primary font-bold rounded-xl hover:bg-primary-container transition-colors active:scale-95 cursor-pointer shadow-sm"
          >
            Apply
          </button>
        </div>
      </main>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-surface-container-lowest/80 backdrop-blur-xl z-40 shadow-[0_-12px_24px_rgba(26,60,107,0.08)]">
        <div className="max-w-2xl mx-auto flex flex-col gap-4">
          <div className="flex items-center gap-2 justify-center text-[#723600]">
            <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>shield</span>
            <span className="text-[10px] font-bold uppercase tracking-widest">Secure Checkout via Paystack</span>
          </div>
          <button
            onClick={() => onNavigate('checkout')}
            className="w-full h-16 bg-secondary-container text-on-secondary-container font-extrabold text-lg rounded-xl flex items-center justify-center gap-3 active:scale-95 transition-all duration-200 cursor-pointer shadow-lg shadow-secondary-container/10"
          >
            Proceed to Checkout
            <span className="material-symbols-outlined font-bold">arrow_forward</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default YourCart;

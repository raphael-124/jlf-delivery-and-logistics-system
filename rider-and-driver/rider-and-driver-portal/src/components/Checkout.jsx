import React, { useState } from 'react';
import InteractiveMap from './InteractiveMap';

function Checkout({ onNavigate, cart, selectedAddress, selectedPayment }) {
  const [isAsap, setIsAsap] = useState(true);
  const [activeAddress, setActiveAddress] = useState(selectedAddress || 'home');
  const [activePayment, setActivePayment] = useState(selectedPayment || 'visa');

  const cartItems = Object.entries(cart).map(([id, item]) => ({
    id,
    ...item
  }));

  // Address templates
  const addresses = {
    home: '12 Alekuwodo Street, Osogbo, Osun State',
    office: 'Heritage Tower, Suite 402, CBD, Osogbo'
  };

  // Pricing calculations
  const subtotal = cartItems.reduce((sum, item) => sum + item.qty * item.price, 0);
  const deliveryFee = subtotal > 0 ? 850 : 0;
  const serviceFee = subtotal > 0 ? 150 : 0;
  const total = subtotal + deliveryFee + serviceFee;

  const handlePlaceOrder = () => {
    onNavigate('payment_confirmation');
  };

  return (
    <div className="bg-background text-on-surface font-body w-full relative min-h-screen flex flex-col">
      {/* TopAppBar */}
      <header className="w-full top-0 sticky bg-primary-container z-40 flex justify-between items-center px-4 h-16 shadow-md">
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('cart')}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-on-primary hover:opacity-80 transition-opacity active:scale-95 cursor-pointer"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="font-headline font-bold text-xl text-on-primary select-none">Checkout</h1>
        </div>
        <div className="flex items-center gap-4">
          <div 
            onClick={() => onNavigate('profile')}
            className="w-8 h-8 rounded-full overflow-hidden border border-on-primary/20 cursor-pointer"
          >
            <img
              alt="user profile"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEjJEtpZ_XG-HKZia7drdwhPZ56bS__uus58KAXHCagHFP0Jj4GM8FsrZXzCnbX63FAcw310gsWN4a4nAHx680cOG9pQL4j9nq7Xl-ktLh6aS_dkS5Yq8pBDjH0B9HfonmiFhUPZq4QXe0OhJYsTSToAzP0XaV010nmE5l19S5euV5MXl1r-_J0ReTJf8ukl1S3cNt-QYlHcJoNwUnqoQAf0qc309L53TsgsQEeUQwUJfsRJR3esDw1T0pZmxFqPD_IhdL-XZ-Q8NK"
            />
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-4 md:p-8 pb-36 w-full flex-grow">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Delivery & Logistics */}
          <div className="lg:col-span-7 space-y-8">
            {/* Delivery Location Section */}
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-headline font-bold text-xl text-primary">Delivery Address</h2>
                <button
                  onClick={() => onNavigate('address_management')}
                  className="text-secondary font-bold text-sm hover:opacity-85 transition-opacity cursor-pointer"
                >
                  Manage Address
                </button>
              </div>
              
              {/* Map Snippet */}
              <div className="relative h-48 w-full rounded-xl overflow-hidden shadow-sm border border-outline-variant/10">
                <InteractiveMap
                  center={activeAddress === 'office' ? [7.7880, 4.5580] : [7.7826, 4.5473]}
                  zoom={15}
                  markers={[
                    { position: activeAddress === 'office' ? [7.7880, 4.5580] : [7.7826, 4.5473], icon: activeAddress === 'office' ? 'work' : 'home', color: '#fc820c' }
                  ]}
                />
              </div>

              {/* Address Selection Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div
                  onClick={() => setActiveAddress('home')}
                  className={`p-4 rounded-xl cursor-pointer border-2 transition-all shadow-sm ${
                    activeAddress === 'home'
                      ? 'bg-surface-container-lowest border-secondary-container shadow-[0_12px_24px_rgba(26,60,107,0.08)]'
                      : 'bg-surface-container-low border-transparent hover:border-outline-variant/30'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div className={`p-2 rounded-lg ${activeAddress === 'home' ? 'bg-primary-container/10 text-primary' : 'bg-surface-container-high text-on-surface-variant'}`}>
                      <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>home</span>
                    </div>
                    {activeAddress === 'home' && (
                      <span className="material-symbols-outlined text-secondary-container">check_circle</span>
                    )}
                  </div>
                  <p className={`font-headline font-bold ${activeAddress === 'home' ? 'text-primary' : 'text-on-surface'}`}>Home</p>
                  <p className="text-on-surface-variant text-xs mt-1 leading-normal font-medium">{addresses.home}</p>
                </div>

                <div
                  onClick={() => setActiveAddress('office')}
                  className={`p-4 rounded-xl cursor-pointer border-2 transition-all shadow-sm ${
                    activeAddress === 'office'
                      ? 'bg-surface-container-lowest border-secondary-container shadow-[0_12px_24px_rgba(26,60,107,0.08)]'
                      : 'bg-surface-container-low border-transparent hover:border-outline-variant/30'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div className={`p-2 rounded-lg ${activeAddress === 'office' ? 'bg-primary-container/10 text-primary' : 'bg-surface-container-high text-on-surface-variant'}`}>
                      <span className="material-symbols-outlined">work</span>
                    </div>
                    {activeAddress === 'office' && (
                      <span className="material-symbols-outlined text-secondary-container">check_circle</span>
                    )}
                  </div>
                  <p className={`font-headline font-bold ${activeAddress === 'office' ? 'text-primary' : 'text-on-surface'}`}>Office</p>
                  <p className="text-on-surface-variant text-xs mt-1 leading-normal font-medium">{addresses.office}</p>
                </div>
              </div>
            </section>

            {/* Delivery Time Selector */}
            <section className="space-y-4">
              <h2 className="font-headline font-bold text-xl text-primary">Delivery Time</h2>
              <div className="bg-surface-container-low rounded-xl p-1.5 flex gap-1 shadow-inner border border-outline-variant/5">
                <button
                  onClick={() => setIsAsap(true)}
                  className={`flex-grow flex items-center justify-center gap-2 py-3 font-bold rounded-lg transition-all cursor-pointer ${
                    isAsap ? 'bg-surface-container-lowest text-primary shadow-sm' : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  <span className="material-symbols-outlined text-sm">bolt</span>
                  ASAP (25-35 min)
                </button>
                <button
                  onClick={() => setIsAsap(false)}
                  className={`flex-grow flex items-center justify-center gap-2 py-3 font-bold rounded-lg transition-all cursor-pointer ${
                    !isAsap ? 'bg-surface-container-lowest text-primary shadow-sm' : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  <span className="material-symbols-outlined text-sm">schedule</span>
                  Schedule Time
                </button>
              </div>
            </section>

            {/* Payment Method Selector */}
            <section className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="font-headline font-bold text-xl text-primary">Payment Method</h2>
                <button
                  onClick={() => onNavigate('payment_methods')}
                  className="text-secondary font-bold text-sm hover:opacity-85 cursor-pointer"
                >
                  Manage Payment
                </button>
              </div>
              <div className="space-y-3">
                <div
                  onClick={() => setActivePayment('visa')}
                  className={`flex items-center justify-between p-4 rounded-xl cursor-pointer border transition-colors shadow-sm ${
                    activePayment === 'visa'
                      ? 'bg-surface-container-lowest border-secondary-container/30 hover:bg-surface-bright'
                      : 'bg-surface-container-low border-transparent hover:bg-surface-container-high'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-8 bg-primary rounded flex items-center justify-center overflow-hidden">
                      <span className="text-[10px] text-white font-black tracking-tighter">VISA</span>
                    </div>
                    <div>
                      <p className="font-bold text-primary text-sm">Visa ending in 4242</p>
                      <p className="text-xs text-on-surface-variant font-medium">Expires 12/26</p>
                    </div>
                  </div>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${activePayment === 'visa' ? 'border-secondary-container' : 'border-outline-variant'}`}>
                    {activePayment === 'visa' && <div className="w-3 h-3 bg-secondary-container rounded-full" />}
                  </div>
                </div>

                <div
                  onClick={() => setActivePayment('cod')}
                  className={`flex items-center justify-between p-4 rounded-xl cursor-pointer border transition-colors shadow-sm ${
                    activePayment === 'cod'
                      ? 'bg-surface-container-lowest border-secondary-container/30 hover:bg-surface-bright'
                      : 'bg-surface-container-low border-transparent hover:bg-surface-container-high'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-8 bg-surface-container-high rounded flex items-center justify-center border border-outline-variant/10">
                      <span className="material-symbols-outlined text-primary text-lg">payments</span>
                    </div>
                    <p className="font-bold text-primary text-sm">Cash on Delivery</p>
                  </div>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${activePayment === 'cod' ? 'border-secondary-container' : 'border-outline-variant'}`}>
                    {activePayment === 'cod' && <div className="w-3 h-3 bg-secondary-container rounded-full" />}
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Right Column: Order Summary */}
          <aside className="lg:col-span-5">
            <div className="sticky top-24 space-y-6">
              <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-[0_12px_24px_rgba(26,60,107,0.08)] border border-outline-variant/5">
                <h2 className="font-headline font-bold text-xl text-primary mb-6">Order Summary</h2>
                {/* Order Items */}
                <div className="space-y-4 mb-8">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex justify-between items-start">
                      <div className="flex gap-4">
                        <div className="w-16 h-16 rounded-xl overflow-hidden bg-surface-container border border-outline-variant/10">
                          <img alt={item.name} className="w-full h-full object-cover" src={item.image} />
                        </div>
                        <div>
                          <p className="font-bold text-primary text-sm line-clamp-1">{item.name}</p>
                          <p className="text-xs text-on-surface-variant font-medium mt-0.5">{item.qty}x Portion</p>
                        </div>
                      </div>
                      <p className="font-bold text-primary text-sm">
                        ₦{(item.price * item.qty).toLocaleString('en-US')}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Price Breakdown */}
                <div className="space-y-3 pt-6 border-t border-outline-variant/10 text-sm font-medium">
                  <div className="flex justify-between text-on-surface-variant">
                    <span>Subtotal</span>
                    <span>₦{subtotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex justify-between text-on-surface-variant">
                    <span>Delivery Fee</span>
                    <span className="text-secondary font-bold">₦{deliveryFee.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex justify-between text-on-surface-variant">
                    <span>Service Fee</span>
                    <span>₦{serviceFee.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex justify-between items-center pt-4 mt-2">
                    <span className="font-headline font-extrabold text-lg text-primary">Total Amount</span>
                    <span className="font-headline font-extrabold text-2xl text-primary">
                      ₦{total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                </div>

                {/* Checkout CTA */}
                <button
                  onClick={handlePlaceOrder}
                  className="w-full mt-8 bg-secondary-container text-on-secondary-container h-14 rounded-xl font-headline font-extrabold text-lg flex items-center justify-center gap-3 shadow-lg shadow-secondary-container/10 active:scale-[0.98] transition-all cursor-pointer"
                >
                  Place Order — ₦{total.toLocaleString('en-US')}
                  <span className="material-symbols-outlined font-bold">arrow_forward</span>
                </button>
              </div>

              {/* Safety Note */}
              <div className="bg-primary-container/5 rounded-xl p-4 flex gap-4 items-center border border-outline-variant/10">
                <div className="w-10 h-10 rounded-full bg-secondary-container/20 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-secondary-container" style={{ fontVariationSettings: "'FILL' 1" }}>shield_with_heart</span>
                </div>
                <p className="text-[11px] text-on-primary-fixed-variant font-medium leading-relaxed">
                  Your payment is secured with bank-grade encryption. We never share your card details with riders.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

export default Checkout;

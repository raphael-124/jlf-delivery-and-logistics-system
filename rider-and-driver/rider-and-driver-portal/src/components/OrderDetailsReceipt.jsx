import React, { useState } from 'react';

function OrderDetailsReceipt({ onNavigate, cart, onClearCart }) {
  const [rating, setRating] = useState(0);
  const [selectedTip, setSelectedTip] = useState(0);

  const cartItems = Object.entries(cart).map(([id, item]) => ({
    id,
    ...item
  }));

  // Pricing calculations
  const subtotal = cartItems.reduce((sum, item) => sum + item.qty * item.price, 0);
  const deliveryFee = subtotal > 0 ? 850 : 0;
  const serviceFee = subtotal > 0 ? 150 : 0;
  const total = subtotal + deliveryFee + serviceFee;

  const handleFinish = () => {
    onClearCart();
    onNavigate('home');
  };

  return (
    <div className="bg-background text-on-surface font-body w-full relative min-h-screen flex flex-col">
      {/* TopAppBar */}
      <header className="w-full top-0 bg-primary-container z-40 flex justify-between items-center px-4 h-16 shadow-md shrink-0 text-on-primary">
        <h1 className="font-headline font-bold text-xl select-none">Order Receipt</h1>
      </header>

      <main className="max-w-2xl mx-auto w-full px-6 py-8 pb-32 flex-grow space-y-8">
        {/* Receipt Header */}
        <section className="text-center space-y-2">
          <div className="w-16 h-16 rounded-full bg-secondary-container/20 flex items-center justify-center mx-auto text-secondary-container">
            <span className="material-symbols-outlined text-3xl font-bold">receipt_long</span>
          </div>
          <h2 className="font-headline font-extrabold text-2xl text-primary">Thanks for ordering!</h2>
          <p className="text-sm text-on-surface-variant font-medium">Your delivery is completed. Here is your receipt summary.</p>
        </section>

        {/* Invoice Items */}
        <section className="bg-surface-container-lowest p-6 rounded-2xl shadow-[0_12px_24px_rgba(26,60,107,0.04)] border border-outline-variant/10 space-y-4">
          <h3 className="font-headline font-bold text-primary text-base">Items Ordered</h3>
          <div className="space-y-3">
            {cartItems.map((item) => (
              <div key={item.id} className="flex justify-between items-center text-sm font-medium">
                <span className="text-on-surface">{item.qty}x {item.name}</span>
                <span className="font-bold text-primary">₦{(item.price * item.qty).toLocaleString()}</span>
              </div>
            ))}
          </div>

          <div className="h-[2px] bg-outline-variant/10 my-2"></div>

          {/* Pricing breakdown */}
          <div className="space-y-2 text-xs font-semibold text-on-surface-variant">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₦{subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery Fee</span>
              <span>₦{deliveryFee.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span>Service Fee</span>
              <span>₦{serviceFee.toLocaleString()}</span>
            </div>
          </div>

          <div className="h-[2px] bg-outline-variant/10 my-2"></div>

          <div className="flex justify-between items-center">
            <span className="font-headline font-extrabold text-base text-primary">Grand Total</span>
            <span className="font-headline font-black text-xl text-primary">₦{(total + selectedTip).toLocaleString()}</span>
          </div>
        </section>

        {/* Interactive Rating & Tip */}
        <section className="space-y-6">
          <div className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/5 text-center space-y-4">
            <h3 className="font-headline font-bold text-primary">Rate your experience</h3>
            <div className="flex justify-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setRating(star)}
                  className="cursor-pointer active:scale-95 transition-transform"
                >
                  <span
                    className={`material-symbols-outlined text-3xl ${
                      star <= rating ? 'text-secondary-container' : 'text-outline-variant'
                    }`}
                    style={{ fontVariationSettings: star <= rating ? "'FILL' 1" : "'FILL' 0" }}
                  >
                    star
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Driver Tip */}
          <div className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/5 text-center space-y-4">
            <h3 className="font-headline font-bold text-primary">Support Osun Rider with a tip</h3>
            <div className="flex justify-center gap-2">
              {[200, 500, 1000].map((amt) => (
                <button
                  key={amt}
                  onClick={() => setSelectedTip((prev) => (prev === amt ? 0 : amt))}
                  className={`px-4 py-3.5 rounded-xl font-headline font-bold text-sm cursor-pointer active:scale-95 transition-all ${
                    selectedTip === amt
                      ? 'bg-secondary-container text-on-secondary-container shadow-md shadow-secondary-container/10'
                      : 'bg-surface-container-lowest text-primary border border-outline-variant/20 hover:bg-surface-bright'
                  }`}
                >
                  ₦{amt}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Done Action */}
        <button
          onClick={handleFinish}
          className="w-full h-16 bg-secondary-container text-on-secondary-container font-headline font-extrabold text-base rounded-xl active:scale-95 transition-all cursor-pointer shadow-lg shadow-secondary-container/10"
        >
          Return to Dashboard
        </button>
      </main>
    </div>
  );
}

export default OrderDetailsReceipt;

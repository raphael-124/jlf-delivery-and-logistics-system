import React from 'react';

function OrderConfirmation({ onNavigate }) {
  const mockOrderNumber = 'JLF-' + Math.floor(100000 + Math.random() * 900000);

  return (
    <div className="bg-background text-on-surface font-body min-h-screen flex flex-col items-center justify-center p-6 w-full text-center relative overflow-hidden">
      {/* Decorative layout highlights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-container/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>

      <div className="max-w-md mx-auto space-y-8 flex flex-col items-center w-full">
        {/* Animated Check Container */}
        <div className="w-28 h-28 rounded-full bg-[#a3f69c]/20 border-2 border-[#005312]/20 flex items-center justify-center shadow-lg relative group">
          <div className="absolute inset-0 bg-[#a3f69c]/10 rounded-full scale-110 animate-pulse"></div>
          <span className="material-symbols-outlined text-[#005312] text-6xl font-bold">check_circle</span>
        </div>

        <div className="space-y-3">
          <h1 className="font-headline font-extrabold text-4xl text-primary tracking-tight leading-none">Order Confirmed!</h1>
          <p className="text-on-surface-variant text-base max-w-xs mx-auto leading-relaxed">
            Your payment was successful and Osun Kitchen has received your order.
          </p>
        </div>

        {/* Info Card (Bento Style) */}
        <div className="w-full bg-surface-container-low rounded-2xl p-6 space-y-4 border border-outline-variant/10 text-left">
          <div className="flex justify-between items-center text-sm font-medium">
            <span className="text-on-surface-variant">Order Number</span>
            <span className="font-headline font-bold text-primary">{mockOrderNumber}</span>
          </div>
          <div className="flex justify-between items-center text-sm font-medium">
            <span className="text-on-surface-variant">Estimated Arrival</span>
            <span className="font-headline font-extrabold text-secondary">25 - 35 mins</span>
          </div>
          <div className="flex justify-between items-center text-sm font-medium">
            <span className="text-on-surface-variant">Payment Provider</span>
            <span className="font-headline font-bold text-primary">Paystack SECURE</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="w-full space-y-3">
          <button
            onClick={() => onNavigate('live_tracking')}
            className="w-full h-16 bg-secondary-container text-on-secondary-container font-headline font-extrabold text-lg rounded-xl shadow-[0_12px_24px_rgba(252,130,12,0.15)] flex items-center justify-center gap-3 active:scale-95 transition-all cursor-pointer hover:opacity-95"
          >
            Track Delivery
            <span className="material-symbols-outlined font-bold">local_shipping</span>
          </button>
          <button
            onClick={() => onNavigate('home')}
            className="w-full h-16 bg-surface-container-highest text-primary font-headline font-bold text-lg rounded-xl hover:bg-surface-dim active:scale-95 transition-all cursor-pointer"
          >
            Return to Home
          </button>
        </div>
      </div>
    </div>
  );
}

export default OrderConfirmation;

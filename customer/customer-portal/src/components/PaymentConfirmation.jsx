import React, { useEffect } from 'react';

function PaymentConfirmation({ onComplete }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 2500); // 2.5 seconds mock processing
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="bg-primary-container text-on-primary min-h-screen flex flex-col items-center justify-center p-6 w-full text-center relative overflow-hidden">
      {/* Background Pulse Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary rounded-full opacity-30 blur-3xl animate-pulse"></div>
      </div>

      <div className="relative z-10 space-y-8 max-w-sm flex flex-col items-center">
        {/* Animated Processing Icon */}
        <div className="w-24 h-24 rounded-full border-4 border-white/20 border-t-secondary-container animate-spin flex items-center justify-center shadow-xl">
          <span className="material-symbols-outlined text-white text-3xl font-bold">lock</span>
        </div>

        <div className="space-y-3">
          <h2 className="font-headline font-extrabold text-3xl tracking-tight">Verifying Payment</h2>
          <p className="text-on-primary-container/85 text-base leading-relaxed">
            Securing your connection and authorizing the transaction via Paystack. Please do not close or reload.
          </p>
        </div>

        {/* Pulse Bar Loader */}
        <div className="w-48 h-1.5 bg-white/20 rounded-full overflow-hidden relative">
          <div className="absolute left-0 top-0 h-full bg-secondary-container w-2/3 rounded-full animate-[pulse_1.5s_infinite_ease-in-out]"></div>
        </div>
      </div>
    </div>
  );
}

export default PaymentConfirmation;

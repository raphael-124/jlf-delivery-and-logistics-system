import React, { useState } from 'react';

function ResetPassword({ onSave, onBack }) {
  const [pin, setPin] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const handleKeyPress = (digit) => {
    if (pin.length < 4) {
      setPin((prev) => prev + digit);
    }
  };

  const handleBackspace = () => {
    if (pin.length > 0) {
      setPin((prev) => prev.slice(0, -1));
    }
  };

  const handleSave = () => {
    if (pin.length === 4) {
      setShowSuccess(true);
    }
  };

  return (
    <div className="bg-background text-on-background font-body min-h-screen flex flex-col w-full relative">
      {/* Progress Header Section */}
      <header className="sticky top-0 z-50 bg-background pt-8 pb-4 px-6">
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-between mb-8">
            <button
              onClick={onBack}
              className="w-12 h-12 flex items-center justify-center rounded-xl bg-surface-container-low text-primary active:scale-95 transition-transform cursor-pointer"
            >
              <span className="material-symbols-outlined">arrow_back_ios_new</span>
            </button>
            <div className="font-headline font-extrabold text-xl tracking-tighter text-primary">JLF Delivery</div>
            <div className="w-12"></div>
          </div>
          
          {/* 3-Step Progress Indicator */}
          <div className="flex items-center gap-3">
            <div className="flex-1 h-1.5 rounded-full bg-primary-container"></div>
            <div className="flex-1 h-1.5 rounded-full bg-primary-container"></div>
            <div className="flex-1 h-1.5 rounded-full bg-secondary-container"></div>
          </div>
          <div className="flex justify-between mt-2">
            <span className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant opacity-50">Step 01</span>
            <span className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant opacity-50">Step 02</span>
            <span className="font-label text-[10px] uppercase tracking-widest text-secondary font-bold">Step 03</span>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-md mx-auto w-full px-6 flex flex-col">
        {/* Content Intro */}
        <div className="mt-8 mb-12">
          <h1 className="font-headline text-3xl font-bold text-primary tracking-tight leading-tight">Create Secure PIN</h1>
          <p className="font-body text-body-lg text-on-surface-variant mt-2">Enter a new 4-digit security code to protect your account and confirm transactions.</p>
        </div>

        {/* Step 3: PIN Input Visualization */}
        <div className="flex justify-center gap-6 mb-16">
          {[0, 1, 2, 3].map((index) => {
            const isFilled = index < pin.length;
            const isActive = index === pin.length;
            return (
              <div
                key={index}
                className={`w-5 h-5 rounded-full border-2 transition-all duration-200 ${
                  isFilled
                    ? 'border-secondary-container bg-secondary-container shadow-[0_0_0_4px_rgba(252,130,12,0.2)]'
                    : isActive
                    ? 'border-secondary-container bg-transparent shadow-[0_0_0_4px_rgba(252,130,12,0.1)]'
                    : 'border-outline-variant bg-transparent'
                }`}
              />
            );
          })}
        </div>

        {/* Keypad Grid */}
        <div className="grid grid-cols-3 gap-y-8 gap-x-4 mb-12">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((digit) => (
            <button
              key={digit}
              onClick={() => handleKeyPress(digit.toString())}
              className="h-20 flex items-center justify-center rounded-2xl font-headline text-2xl font-bold text-primary hover:bg-surface-container-high active:scale-90 transition-all cursor-pointer"
            >
              {digit}
            </button>
          ))}
          <div className="h-20"></div>
          <button
            onClick={() => handleKeyPress('0')}
            className="h-20 flex items-center justify-center rounded-2xl font-headline text-2xl font-bold text-primary hover:bg-surface-container-high active:scale-90 transition-all cursor-pointer"
          >
            0
          </button>
          <button
            onClick={handleBackspace}
            className="h-20 flex items-center justify-center rounded-2xl text-error hover:bg-error-container/30 active:scale-90 transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-3xl">backspace</span>
          </button>
        </div>

        {/* Primary Action */}
        <div className="mt-auto pb-10">
          <button
            disabled={pin.length < 4}
            onClick={handleSave}
            className={`w-full h-16 rounded-2xl font-headline font-bold text-lg transition-all shadow-[0_12px_24px_rgba(252,130,12,0.15)] flex items-center justify-center cursor-pointer ${
              pin.length === 4
                ? 'bg-secondary-container text-on-secondary-container hover:opacity-90 active:scale-[0.98]'
                : 'bg-surface-container-highest text-on-surface-variant/40 cursor-not-allowed shadow-none'
            }`}
          >
            Save PIN
          </button>
        </div>
      </main>

      {/* Success Overlay State */}
      <div
        className={`fixed inset-0 z-[100] bg-primary flex items-center justify-center p-8 transition-opacity duration-300 ${
          showSuccess ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none hidden'
        }`}
      >
        <div className="flex flex-col items-center text-center max-w-sm">
          <div className="w-32 h-32 rounded-full bg-on-tertiary-container flex items-center justify-center mb-8 shadow-2xl animate-bounce">
            <span className="material-symbols-outlined text-on-tertiary text-6xl font-bold">check</span>
          </div>
          <h2 className="font-headline text-3xl font-extrabold text-on-primary mb-4 tracking-tight">PIN Updated!</h2>
          <p className="font-body text-body-lg text-on-primary-container opacity-90 mb-12">
            Your security settings have been updated successfully. You can now use your new PIN for all transactions.
          </p>
          <button
            onClick={() => onSave(pin)}
            className="w-full h-16 bg-white text-primary rounded-2xl font-headline font-bold text-lg active:scale-95 transition-all cursor-pointer shadow-lg hover:bg-surface-container-lowest"
          >
            Return to Dashboard
          </button>
        </div>
      </div>

      {/* Visual Layering Element (Editorial Asymmetry) */}
      <div className="fixed top-0 right-0 w-1/3 h-screen bg-primary-container/5 -z-10 skew-x-[-15deg] translate-x-20 pointer-events-none"></div>

      {/* Background Images for branding feel */}
      <div className="fixed bottom-0 left-0 w-full opacity-5 pointer-events-none -z-10">
        <img
          className="w-full h-64 object-cover"
          alt="Abstract visual pattern"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmHhOXAjub0i6PbcxShck19bKBbsCt1cNRojBTH3TAjlHoNaTol5TtPYsbCrmitFNNgnYFRZ_EaPbFdq7CCjGxZvj3Nd5p2QNvXDvRPvmzB2zl2LiTPM7xl8xPeQ2TxtWZEIA_2gNVE2jfCDZtFU1WTrhDtZa4MZepm7PZ9FwhVBihYywbHvKs_IYqnL53efre_wbBkwm3uyQER-Cl1bo1S_HWCucJHxzBzwZpUurdMThXplDvEAARtbN6leF8nCAqJyM5ppHL6Xs_"
        />
      </div>
    </div>
  );
}

export default ResetPassword;

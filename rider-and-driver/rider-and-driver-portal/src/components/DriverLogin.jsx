import React, { useState } from 'react';

function DriverLogin({ role, onLoginSuccess, onRegister, onBack }) {
  const [phone, setPhone] = useState('');
  const [pin, setPin] = useState('');

  const handleKeyPress = (num) => {
    if (pin.length < 4) {
      setPin(prev => prev + num);
    }
  };

  const handleBackspace = () => {
    setPin(prev => prev.slice(0, -1));
  };

  const handleFingerprint = () => {
    setPin('1234');
    setTimeout(() => {
      onLoginSuccess(phone || '8012345678');
    }, 400);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (pin.length === 4) {
      onLoginSuccess(phone || '8012345678');
    }
  };

  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col items-center justify-center p-4 w-full relative">
      {/* Back button */}
      <header className="w-full max-w-md flex justify-start mb-4 z-20">
        <button
          onClick={onBack}
          className="w-12 h-12 flex items-center justify-center rounded-xl bg-surface-container-low text-primary hover:bg-surface-container-high transition-colors active:scale-95 duration-200 cursor-pointer"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
      </header>

      {/* Top Branding Section */}
      <div className="w-full max-w-md bg-primary-container pt-8 pb-6 px-6 rounded-t-[2rem] shadow-[0_12px_24px_rgba(26,60,107,0.08)] flex flex-col items-center relative overflow-hidden">
        <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-secondary-container/10 rounded-full blur-3xl"></div>
        <div className="z-10 flex flex-col items-center">
          <div className="w-14 h-14 bg-secondary-container rounded-xl flex items-center justify-center mb-3 shadow-lg">
            <span className="material-symbols-outlined text-on-secondary-container text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              {role === 'rider' ? 'motorcycle' : 'directions_car'}
            </span>
          </div>
          <h1 className="font-display font-extrabold text-2xl text-on-primary tracking-tighter">
            JIT Courier
          </h1>
          <p className="font-body text-on-primary/70 text-xs mt-1 uppercase tracking-widest font-bold">
            {role === 'rider' ? 'Rider Portal' : 'Driver Portal'}
          </p>
        </div>
      </div>

      {/* Login Canvas */}
      <main className="w-full max-w-md bg-surface-container-lowest rounded-b-[2rem] p-6 shadow-[0_12px_24px_rgba(26,60,107,0.08)] z-20">
        <form onSubmit={handleLogin} className="space-y-6">
          {/* Phone Number Input */}
          <div>
            <label className="block font-label text-label-md text-on-surface-variant mb-2 ml-1">
              Phone Number
            </label>
            <div className="relative flex items-center bg-surface-container-low rounded-xl px-4 h-14 border border-outline-variant/20 focus-within:border-primary transition-all">
              <span className="font-body font-bold text-primary mr-2">+234</span>
              <input
                className="bg-transparent border-none focus:ring-0 w-full font-body text-lg text-on-surface placeholder:text-outline-variant outline-none"
                placeholder="801 234 5678"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>
          </div>

          {/* PIN Display */}
          <div className="flex flex-col items-center my-4">
            <h2 className="font-headline font-bold text-on-surface text-sm mb-4">
              Enter Security PIN
            </h2>
            <div className="flex gap-4">
              {[0, 1, 2, 3].map((index) => (
                <div
                  key={index}
                  className={`w-4 h-4 rounded-full transition-all duration-200 ${
                    index < pin.length ? 'bg-secondary-container scale-110' : 'bg-surface-container-high'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Keypad */}
          <div className="grid grid-cols-3 gap-y-3 gap-x-6 justify-items-center mb-6">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => handleKeyPress(num.toString())}
                className="w-14 h-14 rounded-full flex items-center justify-center font-headline text-xl font-bold text-primary bg-surface-container-low hover:bg-surface-container-high active:scale-95 transition-all cursor-pointer"
              >
                {num}
              </button>
            ))}
            <div className="w-14 h-14"></div>
            <button
              type="button"
              onClick={() => handleKeyPress('0')}
              className="w-14 h-14 rounded-full flex items-center justify-center font-headline text-xl font-bold text-primary bg-surface-container-low hover:bg-surface-container-high active:scale-95 transition-all cursor-pointer"
            >
              0
            </button>
            <button
              type="button"
              onClick={handleBackspace}
              className="w-14 h-14 rounded-full flex items-center justify-center text-primary bg-transparent active:scale-90 transition-all cursor-pointer"
            >
              <span className="material-symbols-outlined text-2xl">backspace</span>
            </button>
          </div>

          {/* Biometrics & Forget PIN */}
          <div className="flex flex-col items-center gap-4 mb-2">
            <button
              type="button"
              onClick={handleFingerprint}
              className="group flex flex-col items-center gap-1 cursor-pointer"
            >
              <div className="w-12 h-12 rounded-full border border-primary/20 flex items-center justify-center group-active:bg-primary/5 transition-colors">
                <span className="material-symbols-outlined text-primary text-2xl">fingerprint</span>
              </div>
              <span className="font-label text-[10px] text-on-surface-variant font-medium">Quick Sign-In</span>
            </button>
          </div>

          {/* Action Trigger */}
          <button
            type="submit"
            disabled={pin.length !== 4}
            className="w-full h-14 bg-secondary-container text-on-secondary-container font-headline font-bold text-lg rounded-xl shadow-lg hover:brightness-105 active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            Log In
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>

          {/* Registration Hint */}
          <p className="text-center font-body text-xs text-on-surface-variant mt-4">
            New partner?{' '}
            <button
              type="button"
              onClick={onRegister}
              className="text-primary font-bold hover:underline cursor-pointer"
            >
              Sign Up Here
            </button>
          </p>
        </form>
      </main>

      <p className="text-center text-on-surface-variant/60 text-[10px] mt-6 max-w-xs leading-relaxed font-body">
        By logging in, you agree to our Terms and Privacy Policy. Keep your PIN secure.
      </p>
    </div>
  );
}

export default DriverLogin;

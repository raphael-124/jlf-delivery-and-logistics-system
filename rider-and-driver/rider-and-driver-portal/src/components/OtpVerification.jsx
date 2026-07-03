import React, { useState, useEffect, useRef } from 'react';
import { useToast } from './ToastProvider';

function OtpVerification({ phoneNumber, onVerify, onBack }) {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timeLeft, setTimeLeft] = useState(300);
  const inputRefs = useRef([]);
  const showToast = useToast();

  // Countdown timer logic
  useEffect(() => {
    if (timeLeft <= 0) return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timeLeft]);

  // Focus shifting logic
  const handleChange = (value, index) => {
    // Only accept numeric digits
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    // Take the last character entered (in case user types another digit in a prefilled box)
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    // Auto-focus next input if a number is typed
    if (value !== '' && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace') {
      const newOtp = [...otp];
      if (otp[index] === '' && index > 0) {
        // Clear previous input and move focus there
        newOtp[index - 1] = '';
        setOtp(newOtp);
        inputRefs.current[index - 1]?.focus();
      } else {
        // Clear current input
        newOtp[index] = '';
        setOtp(newOtp);
      }
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6);
    if (!/^\d+$/.test(pastedData)) return;

    const newOtp = [...otp];
    for (let i = 0; i < pastedData.length; i++) {
      newOtp[i] = pastedData[i];
      if (inputRefs.current[i]) {
        inputRefs.current[i].value = pastedData[i];
      }
    }
    setOtp(newOtp);
    // Focus last or next unfilled input
    const focusIndex = Math.min(pastedData.length, 5);
    inputRefs.current[focusIndex]?.focus();
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleVerify = () => {
    const otpCode = otp.join('');
    if (otpCode.length === 6) {
      onVerify(otpCode);
    } else {
      showToast('Please enter the complete 6-digit code.', 'warning');
    }
  };

  const handleResend = () => {
    setTimeLeft(300);
    showToast('A new verification code has been sent to your device.', 'info');
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-start max-w-md mx-auto relative overflow-hidden w-full">
      {/* Top Visual Accent (Sophisticated Localism) */}
      <div className="absolute top-0 left-0 w-full h-64 bg-primary-container -z-10 opacity-5" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 85%, 0% 100%)' }}></div>

      {/* Header Navigation */}
      <header className="w-full px-6 pt-12 pb-8 flex items-center">
        <button
          onClick={onBack}
          className="w-12 h-12 flex items-center justify-center rounded-xl bg-surface-container-low text-primary hover:bg-surface-container-high transition-colors active:scale-95 duration-200 cursor-pointer"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
      </header>

      {/* Content Area */}
      <section className="w-full px-8 flex flex-col">
        <div className="mb-10">
          <h1 className="font-headline font-extrabold text-4xl text-primary tracking-tight leading-tight">
            Verify your number
          </h1>
          <p className="mt-4 text-on-surface-variant text-body-lg">
            We've sent a 6-digit verification code to <span className="font-bold text-primary">{phoneNumber || '+234 800 000 0000'}</span>. Please enter it below to proceed.
          </p>
        </div>

        {/* OTP Input Grid */}
        <div className="grid grid-cols-6 gap-3 mb-10">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => (inputRefs.current[index] = el)}
              value={digit}
              onChange={(e) => handleChange(e.target.value, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              onPaste={handlePaste}
              className="w-full aspect-square text-center font-headline text-2xl font-bold rounded-xl border-2 border-primary-container text-primary bg-surface transition-all duration-200 focus:outline-none focus:border-secondary-container focus:ring-2 focus:ring-secondary-container/10"
              maxLength={1}
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
            />
          ))}
        </div>

        {/* Timer & Actions */}
        <div className="flex flex-col items-center gap-6">
          <div className="flex items-center gap-3 py-2 px-4 rounded-full bg-surface-container-high border border-outline-variant/10">
            <span className="material-symbols-outlined text-secondary-container text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>
              timer
            </span>
            <span className="font-label font-bold text-on-surface tracking-widest">
              {formatTime(timeLeft)}
            </span>
          </div>

          <div className="flex flex-col items-center gap-2">
            <p className="text-on-surface-variant text-sm">Didn't receive the code?</p>
            <button
              onClick={handleResend}
              disabled={timeLeft > 0}
              className={`font-bold text-lg transition-colors active:scale-95 cursor-pointer ${
                timeLeft > 0 ? 'text-outline/40 cursor-not-allowed' : 'text-secondary hover:text-secondary-container'
              }`}
            >
              Resend OTP
            </button>
          </div>
        </div>

        {/* Primary Action */}
        <div className="mt-12 w-full">
          <button
            onClick={handleVerify}
            className="w-full h-16 bg-secondary-container text-on-secondary-container font-headline font-bold text-lg rounded-xl shadow-[0_12px_24px_rgba(252,130,12,0.15)] flex items-center justify-center gap-3 active:scale-[0.98] transition-all cursor-pointer"
          >
            Verify Code
            <span className="material-symbols-outlined font-bold">arrow_forward</span>
          </button>
        </div>
      </section>

      {/* Contextual Illustration/Visual Anchor */}
      <section className="mt-auto w-full p-8">
        <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden grayscale opacity-40 mix-blend-multiply">
          <img
            alt="Abstract secure digital pattern"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBLDVR2A_SOAEma_Wf9OqBMbwvYFooRAmO7eMgYU43smPMD4IgSrXI4tk11W9bScaphWfikvXjaTBvl4F_zPAgNbCiTO6mrqzCuu7S64k5DB89BLr3b-efsGKgPlNwfmn-ZWm7J-0se0shzTc0kT3LeTwXECw9gNiTFRBKgLvE6UxfBc5jcfhgOxh5egjbBOE8yVVBecKn7Ucv4NyLGQ1XwXHEz0y9rsXnEQ2rhnRNGmXXLieHdc67MKKuB8sF6vCPWkWVRYa7btsoq"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-transparent to-transparent"></div>
        </div>
      </section>
    </main>
  );
}

export default OtpVerification;

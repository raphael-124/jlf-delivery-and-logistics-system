import React, { useState } from 'react';

function SignUpLogin({ onSendOtp, onBack }) {
  const [isSignUp, setIsSignUp] = useState(true);
  const [phoneNumber, setPhoneNumber] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (phoneNumber.trim() !== '') {
      onSendOtp(phoneNumber);
    }
  };

  return (
    <div className="bg-background font-body text-on-surface antialiased min-h-screen flex flex-col items-center justify-center p-4 w-full relative">
      {/* Back Button Header */}
      <header className="w-full max-w-md flex justify-start mb-4 z-20">
        <button
          onClick={onBack}
          className="w-12 h-12 flex items-center justify-center rounded-xl bg-surface-container-low text-primary hover:bg-surface-container-high transition-colors active:scale-95 duration-200 cursor-pointer"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
      </header>
      {/* Hero Background Visual (Asymmetric Editorial Style) */}
      <div className="fixed inset-0 overflow-hidden -z-10 opacity-20 pointer-events-none">
        <img
          className="absolute -top-20 -right-20 w-[60%] h-auto rounded-bl-[120px] object-cover"
          alt="Premium delivery scooter scene in Osogbo, Nigeria"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBLG9-OrvYHTO59cUmpNOftV9k7V3DS0BmczTT9OL8eEyP-4r_mFWuiDMSf5Jw7m61HVn1njzHPkKDeKy7cChLShK_twi73OIXvQqi3E-GcDQjATgqtVD7-D5Ex0hbT2nsfi2NxWnX22eHoetT03WF7Y0aoHt5YIPm54lrxDfqTBCjvw3cFOGE3_hpWo0cMkP6qWdZDn828Pnrbd4qkS-6s-JfY8ncLfIWLVaghkOFnJRVviYaVmC4kaSgZWZDg5YNQvrynbtqq28U5"
        />
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-background to-transparent"></div>
      </div>

      {/* Main Branding */}
      <header className="mb-12 text-center">
        <div className="inline-flex items-center justify-center p-3 rounded-xl bg-primary-container mb-4">
          <span className="material-symbols-outlined text-on-primary text-4xl">local_shipping</span>
        </div>
        <h1 className="font-display font-extrabold text-3xl tracking-tight text-primary">JLF Delivery</h1>
        <p className="text-on-surface-variant font-medium mt-1">Movement for the pulse of Nigeria</p>
      </header>

      {/* Auth Card */}
      <main className="w-full max-w-md bg-surface-container-lowest rounded-[2rem] shadow-[0_12px_24px_rgba(26,60,107,0.08)] p-8 relative overflow-hidden">
        {/* Tab Toggle: Sign Up | Login */}
        <div className="flex p-1.5 bg-surface-container-high rounded-2xl mb-8">
          <button
            onClick={() => setIsSignUp(true)}
            className={`flex-1 py-3 text-center rounded-xl font-headline font-bold text-sm transition-all duration-300 cursor-pointer ${
              isSignUp
                ? 'bg-surface-container-lowest text-primary shadow-sm'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            Sign Up
          </button>
          <button
            onClick={() => setIsSignUp(false)}
            className={`flex-1 py-3 text-center rounded-xl font-headline font-bold text-sm transition-all duration-300 cursor-pointer ${
              !isSignUp
                ? 'bg-surface-container-lowest text-primary shadow-sm'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            Login
          </button>
        </div>

        {/* Form Content */}
        <div className="space-y-8">
          <div className="space-y-2">
            <h2 className="font-headline font-bold text-xl text-primary">
              {isSignUp ? 'Welcome to JLF' : 'Welcome Back'}
            </h2>
            <p className="text-on-surface-variant text-sm">
              {isSignUp
                ? 'Enter your phone number to start delivering or ordering across Osun State.'
                : 'Enter your phone number to access your JLF Delivery account.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Phone Input Field */}
            <div className="space-y-2">
              <label className="font-label text-label-md text-on-surface-variant font-semibold px-1">Phone Number</label>
              <div className="relative flex items-center group">
                <div className="absolute left-4 flex items-center gap-2 pr-3 border-r-2 border-surface-container-high">
                  <img
                    alt="Nigeria Flag"
                    className="w-6 h-4 rounded-sm object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBweXw28-O-f3NloJSMa0jkCo3LCtMb818_i19MTHh3fnyAu6Oa1O3Yuxe6x4me8iY2weC_fd5pGfHJYIJ5kfxr5oZIruhiUJL0qmg7HkRlBfJusC1TtRJ1gOhsrXzOxKX2ubU7SbmWVexnEl0eJQNF5RTFQDGUehkEykco516ziUquAjOR5ttRQ0iTp1ZjJMIBCJSNLYr3UzupON7ISjX3De7bzS_CxGLyt3LqOu59JQ7tW2ZrGh7l5KLQR2dpMcidXz0YOszDsEIS"
                  />
                  <span className="font-headline font-bold text-primary">+234</span>
                </div>
                <input
                  required
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full pl-28 pr-4 py-4 bg-surface-container-low rounded-xl font-headline font-semibold text-primary outline-none ring-2 ring-transparent focus:ring-secondary-container/20 focus:bg-surface-container-lowest transition-all duration-300 placeholder:text-outline-variant"
                  placeholder="800 000 0000"
                  type="tel"
                />
              </div>
            </div>

            {/* Primary Action Button */}
            <button
              type="submit"
              className="w-full bg-secondary-container text-on-secondary-container h-[56px] rounded-xl font-headline font-extrabold text-lg flex items-center justify-center gap-2 hover:opacity-90 active:scale-95 transition-all shadow-lg shadow-secondary-container/20 cursor-pointer"
            >
              Send OTP
              <span className="material-symbols-outlined font-bold">arrow_forward</span>
            </button>
          </form>

          {/* Social/Alternative Auth Logic */}
          <div className="relative flex items-center py-2">
            <div className="flex-grow border-t border-surface-container-high"></div>
            <span className="flex-shrink mx-4 text-outline text-xs font-bold uppercase tracking-widest">or continue with</span>
            <div className="flex-grow border-t border-surface-container-high"></div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => onSendOtp('Google User')}
              className="flex items-center justify-center gap-3 py-3 rounded-xl bg-surface-container-low font-headline font-bold text-sm text-on-surface-variant hover:bg-surface-container-high active:scale-95 transition-all duration-200 cursor-pointer border border-outline-variant/10"
            >
              <img
                alt="Google"
                className="w-5 h-5 object-contain"
                src="/icons8-google-48.png"
              />
              Google
            </button>
            <button
              onClick={() => onSendOtp('Facebook User')}
              className="flex items-center justify-center gap-3 py-3 rounded-xl bg-surface-container-low font-headline font-bold text-sm text-on-surface-variant hover:bg-surface-container-high active:scale-95 transition-all duration-200 cursor-pointer border border-outline-variant/10"
            >
              <img
                alt="Facebook"
                className="w-5 h-5 object-contain"
                src="/icons8-facebook-48.png"
              />
              Facebook
            </button>
          </div>
        </div>

        {/* Terms Notice */}
        <footer className="mt-10 text-center">
          <p className="text-outline text-[11px] leading-relaxed max-w-[280px] mx-auto">
            By signing up, you agree to our{' '}
            <a className="text-primary font-bold hover:underline" href="#">Terms of Service</a>{' '}
            and{' '}
            <a className="text-primary font-bold hover:underline" href="#">Privacy Policy</a>.
          </p>
        </footer>
      </main>

      {/* Footer Decorative Element */}
      <div className="mt-12 flex items-center gap-6 opacity-40">
        <div className="h-[2px] w-12 bg-primary"></div>
        <span className="material-symbols-outlined text-primary">bolt</span>
        <div className="h-[2px] w-12 bg-primary"></div>
      </div>
    </div>
  );
}

export default SignUpLogin;

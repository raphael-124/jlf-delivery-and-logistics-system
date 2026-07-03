import React, { useState } from 'react';
import { useToast } from '../components/Toast';

export default function Login({ onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { addToast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate authentication
    setTimeout(() => {
      setIsLoading(false);
      if (email === 'admin@jlfdelivery.com' && password === 'admin123') {
        addToast('Login Successful! Welcome to JLF Admin Gateway.');
        onLoginSuccess({
          name: 'Adegoke O.',
          role: 'Super Admin',
          email: 'admin@jlfdelivery.com',
          avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBPqDGnnQjhd1FKf1USC9NOHgEsQKHem6yRTobhBR4Kw7eURfzdrcQowVY6n2YMomkP1iWaeFI2DdjViSQf0LrpRvrnmzx4JK6j9j6AUp3S4s2K5rVDghwRv_o2KGbjNMmFNLSPXy3EiQBrDALdwfeqXAXwP10u4UkZ5Qkd6CfsMGUxGGI0d5DDWT3CFXce9fbXZeMR2hHh9XbRPKm6yo5zlfFKdJdaZmkI9DsXFolG7JAIpJE4pNh2PcsxilbpMs5sgKPXXRvz0upp'
        });
      } else {
        addToast('Invalid credentials! Try admin@jlfdelivery.com / admin123', 'error');
      }
    }, 1200);
  };

  return (
    <div className="macbook-canvas px-6 min-h-screen relative flex items-center justify-center overflow-hidden">
      {/* Background blobs for floating aesthetics */}
      <div className="absolute top-20 left-20 w-72 h-72 rounded-full bg-secondary-container/10 filter blur-3xl animate-blob-1 pointer-events-none"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 rounded-full bg-primary-fixed-dim/20 filter blur-3xl animate-blob-2 pointer-events-none"></div>

      {/* Admin Login Card */}
      <div className="w-full max-w-[420px] bg-surface-container-lowest rounded-2xl p-8 md:p-10 shadow-[0_12px_40px_rgba(26,60,107,0.25)] border border-outline-variant/10 flex flex-col items-center z-10">
        
        {/* Logo Section */}
        <div className="mb-8 flex flex-col items-center gap-2">
          <div className="h-16 w-16 bg-primary-container rounded-2xl flex items-center justify-center text-secondary-container shadow-md">
            <span className="material-symbols-outlined !text-4xl text-secondary-container">local_shipping</span>
          </div>
          <div className="text-center mt-4">
            <h1 className="text-primary text-2xl font-headline font-black tracking-tight uppercase">JLF DELIVERY</h1>
            <p className="text-on-surface-variant text-xs font-semibold tracking-wider uppercase opacity-80 mt-1">Administrative Gateway</p>
          </div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-5">
          {/* Email Field */}
          <div className="flex flex-col gap-2">
            <label className="text-primary text-xs font-bold tracking-wider flex items-center gap-2">
              <span className="material-symbols-outlined text-lg">mail</span>
              EMAIL ADDRESS
            </label>
            <input 
              className="w-full h-14 bg-surface-container-low border border-outline-variant/20 rounded-xl px-4 text-on-surface focus:outline-none focus:border-secondary-container focus:ring-2 focus:ring-secondary-container/20 placeholder:text-outline/60 text-sm font-semibold transition-all" 
              placeholder="admin@jlfdelivery.com" 
              required 
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isLoading}
            />
          </div>

          {/* Password Field */}
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center">
              <label className="text-primary text-xs font-bold tracking-wider flex items-center gap-2">
                <span className="material-symbols-outlined text-lg">lock</span>
                PASSWORD
              </label>
            </div>
            <div className="relative">
              <input 
                className="w-full h-14 bg-surface-container-low border border-outline-variant/20 rounded-xl px-4 pr-12 text-on-surface focus:outline-none focus:border-secondary-container focus:ring-2 focus:ring-secondary-container/20 placeholder:text-outline/60 text-sm font-semibold transition-all" 
                placeholder="••••••••" 
                required 
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
              />
              <button 
                className="absolute right-4 top-1/2 -translate-y-1/2 text-outline hover:text-primary transition-colors cursor-pointer" 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                <span className="material-symbols-outlined text-xl">
                  {showPassword ? 'visibility_off' : 'visibility'}
                </span>
              </button>
            </div>
            <div className="flex justify-end">
              <button 
                type="button"
                onClick={() => addToast('Credential hint: admin@jlfdelivery.com / admin123', 'warning')}
                className="text-secondary-container text-xs font-bold hover:underline decoration-2 underline-offset-4 cursor-pointer"
              >
                Forgot password?
              </button>
            </div>
          </div>

          {/* Action Button */}
          <button 
            className="w-full h-14 bg-secondary-container text-on-primary font-bold text-base rounded-xl hover:bg-secondary transition-all shadow-lg shadow-secondary-container/25 flex items-center justify-center gap-2 mt-2 cursor-pointer disabled:opacity-70" 
            type="submit"
            disabled={isLoading}
          >
            {isLoading ? (
              <span className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></span>
            ) : (
              <>
                LOG IN
                <span className="material-symbols-outlined">arrow_forward</span>
              </>
            )}
          </button>
        </form>

        {/* Footer Info */}
        <div className="mt-8 pt-5 border-t border-outline-variant/10 w-full text-center">
          <p className="text-outline text-[10px] leading-relaxed uppercase tracking-widest font-bold">
            Secure Admin Gateway<br/>
            © 2026 JLF Logistics Ltd.
          </p>
        </div>
      </div>

      {/* Decorative footer image */}
      <div className="fixed bottom-0 left-0 w-1/4 opacity-10 pointer-events-none select-none">
        <img 
          className="w-full h-auto" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDRl3yK4h1BKaVusZ7teun8pblXxnjw0FJNCbA0BdVdOJhXEvyalhrc9cGyG6pGzAuyRG-jLF0lNkIVtDiBX-uLe2weFnsCZJuxuTsHXTDD24HYkokEz4-iOYkAji47VnTNwhjIbX95C8oFSBt0aqxQYRHvQTYsYWnbSb6WG7rfAJC5eo5GyWAy2JCW34HPFkTRip3i251TchIrEUmHzxDfeWM_3KbUvVrk3_FKdgA-d5NPT-Ho373wXDmWIUyPcmLyPYkYJFuZaOlh" 
          alt="decoration"
        />
      </div>
    </div>
  );
}

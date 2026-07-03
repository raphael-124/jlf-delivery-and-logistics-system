import React, { useState } from 'react';
import { useToast } from './ToastProvider';

function PaymentMethods({ onNavigate, onSelectPayment }) {
  const [walletBalance, setWalletBalance] = useState(14250);
  const showToast = useToast();
  const [cards, setCards] = useState([
    { id: 'visa', name: 'Visa ending in 4242', expiry: 'Expires 12/26', brand: 'VISA' },
    { id: 'mastercard', name: 'Mastercard ending in 8842', expiry: 'Expires 08/27', brand: 'MC' }
  ]);

  const handleSelect = (id) => {
    onSelectPayment(id);
    onNavigate('checkout');
  };

  const handleTopUp = (amount) => {
    setWalletBalance((prev) => prev + amount);
    showToast(`₦${amount.toLocaleString()} added to your JLF Wallet!`, 'success');
  };

  return (
    <div className="bg-background text-on-surface font-body w-full relative min-h-screen flex flex-col">
      {/* TopAppBar */}
      <header className="w-full top-0 sticky bg-primary-container z-40 flex justify-between items-center px-4 h-16 shadow-md">
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('checkout')}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-on-primary hover:opacity-80 transition-opacity active:scale-95 cursor-pointer"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="font-headline font-bold text-xl text-on-primary select-none">Payment Methods</h1>
        </div>
      </header>

      <main className="max-w-2xl mx-auto w-full px-4 py-8 space-y-8 flex-grow">
        {/* Wallet Section */}
        <section className="bg-surface-container-low p-6 rounded-xl border border-outline-variant/5">
          <div className="flex justify-between items-end mb-6">
            <div>
              <span className="font-label text-xs font-bold uppercase tracking-widest text-secondary-container">Wallet Balance</span>
              <h3 className="font-headline text-3xl font-extrabold text-primary mt-1">
                ₦{walletBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </h3>
            </div>
            <span className="material-symbols-outlined text-primary text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              account_balance_wallet
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-6">
            {[500, 1000, 2000].map((amt) => (
              <button
                key={amt}
                onClick={() => handleTopUp(amt)}
                className="py-3 rounded-xl border border-outline-variant/30 font-headline font-bold text-primary hover:bg-primary hover:text-on-primary transition-all duration-200 cursor-pointer shadow-sm"
              >
                +₦{amt}
              </button>
            ))}
          </div>
        </section>

        {/* Cards Section */}
        <section className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="font-headline font-bold text-xl text-primary">Saved Cards</h2>
            <button
              onClick={() => onNavigate('add_payment_method')}
              className="text-secondary font-bold text-sm hover:opacity-85 cursor-pointer"
            >
              Add Card
            </button>
          </div>

          <div className="space-y-3">
            {cards.map((card) => (
              <div
                key={card.id}
                onClick={() => handleSelect(card.id)}
                className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/10 cursor-pointer hover:bg-surface-bright transition-colors group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-8 bg-primary rounded flex items-center justify-center overflow-hidden">
                    <span className="text-[10px] text-white font-bold tracking-tighter">{card.brand}</span>
                  </div>
                  <div>
                    <p className="font-headline font-bold text-primary">{card.name}</p>
                    <p className="text-xs text-on-surface-variant font-medium mt-0.5">{card.expiry}</p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-outline-variant group-hover:text-secondary transition-colors">
                  chevron_right
                </span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default PaymentMethods;

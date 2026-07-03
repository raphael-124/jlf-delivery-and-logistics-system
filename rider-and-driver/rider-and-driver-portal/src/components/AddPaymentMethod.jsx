import React, { useState } from 'react';
import { useToast } from './ToastProvider';

function AddPaymentMethod({ onNavigate, onAddCard }) {
  const showToast = useToast();
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [holder, setHolder] = useState('');

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length > 0) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const handleCardNumberChange = (e) => {
    setCardNumber(formatCardNumber(e.target.value));
  };

  const formatExpiry = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return `${v.slice(0, 2)}/${v.slice(2, 4)}`;
    }
    return v;
  };

  const handleExpiryChange = (e) => {
    setExpiry(formatExpiry(e.target.value));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cardNumber.length < 19 || expiry.length < 5 || cvv.length < 3 || holder.trim() === '') {
      showToast('Please fill out all card details correctly.', 'warning');
      return;
    }
    const newCard = {
      id: `visa_${Date.now()}`,
      name: `Visa ending in ${cardNumber.slice(-4)}`,
      expiry: `Expires ${expiry}`,
      brand: 'VISA'
    };
    onAddCard(newCard);
    showToast('Card verified and added successfully!', 'success');
    onNavigate('payment_methods');
  };

  return (
    <div className="bg-background text-on-background font-body w-full relative min-h-screen flex flex-col">
      {/* TopAppBar */}
      <header className="w-full top-0 sticky bg-primary-container z-40 flex justify-between items-center px-4 h-16 shadow-md">
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('payment_methods')}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-on-primary hover:opacity-80 transition-opacity active:scale-95 cursor-pointer"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="font-headline font-bold text-xl text-on-primary select-none">Add Card</h1>
        </div>
      </header>

      <main className="max-w-2xl mx-auto w-full px-6 py-8 pb-24 flex-grow">
        {/* Header Section */}
        <section className="mb-8 text-center md:text-left">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-primary mb-2">Payment Hub</h2>
          <p className="text-on-surface-variant font-medium">Manage your digital wallet and secure payment cards for seamless deliveries.</p>
        </section>

        <div className="space-y-8">
          {/* Glassmorphism Card Preview */}
          <div className="relative w-full aspect-[1.6/1] bg-gradient-to-br from-primary to-primary-container rounded-[2rem] p-8 text-on-primary overflow-hidden shadow-[0_12px_24px_rgba(26,60,107,0.2)]">
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-secondary-container/20 rounded-full blur-3xl"></div>
            <div className="absolute -left-10 bottom-0 w-48 h-48 bg-on-primary-container/10 rounded-full blur-2xl"></div>
            
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <p className="font-label text-xs opacity-60 uppercase tracking-widest">Card Holder</p>
                  <h3 className="font-headline text-base md:text-lg font-bold tracking-tight uppercase select-none">
                    {holder || 'ADEDEJI OLAWALE'}
                  </h3>
                </div>
                <div className="w-12 h-8 bg-white/10 rounded flex items-center justify-center font-bold text-xs tracking-tighter border border-white/20 select-none">
                  VISA
                </div>
              </div>
              
              <div className="space-y-4">
                <p className="font-headline text-xl md:text-2xl tracking-[0.2em] font-semibold select-none">
                  {cardNumber || '•••• •••• •••• 8842'}
                </p>
                <div className="flex gap-10">
                  <div>
                    <p className="font-label text-[10px] opacity-60 uppercase tracking-widest">Expiry</p>
                    <p className="font-headline font-bold text-sm select-none">{expiry || '12/26'}</p>
                  </div>
                  <div>
                    <p className="font-label text-[10px] opacity-60 uppercase tracking-widest">CVV</p>
                    <p className="font-headline font-bold text-sm select-none">***</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form Section */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Card Number */}
              <div className="md:col-span-2 space-y-2">
                <label className="block font-label text-sm font-semibold text-on-surface-variant px-1">Card Number</label>
                <div className="relative flex items-center">
                  <input
                    required
                    maxLength="19"
                    value={cardNumber}
                    onChange={handleCardNumberChange}
                    className="w-full h-14 px-5 rounded-xl bg-surface-container-low border-0 ring-1 ring-outline-variant/20 focus:ring-2 focus:ring-primary transition-all font-headline font-medium tracking-wider outline-none text-primary"
                    placeholder="XXXX XXXX XXXX XXXX"
                    type="text"
                  />
                  <span className="absolute right-4 material-symbols-outlined text-primary/40">credit_card</span>
                </div>
              </div>

              {/* Expiry */}
              <div className="space-y-2">
                <label className="block font-label text-sm font-semibold text-on-surface-variant px-1">Expiry Date (MM/YY)</label>
                <input
                  required
                  maxLength="5"
                  value={expiry}
                  onChange={handleExpiryChange}
                  className="w-full h-14 px-5 rounded-xl bg-surface-container-low border-0 ring-1 ring-outline-variant/20 focus:ring-2 focus:ring-primary transition-all font-headline font-medium outline-none text-primary"
                  placeholder="MM/YY"
                  type="text"
                />
              </div>

              {/* CVV */}
              <div className="space-y-2">
                <label className="block font-label text-sm font-semibold text-on-surface-variant px-1">CVV</label>
                <input
                  required
                  maxLength="3"
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value.replace(/[^0-9]/g, ''))}
                  className="w-full h-14 px-5 rounded-xl bg-surface-container-low border-0 ring-1 ring-outline-variant/20 focus:ring-2 focus:ring-primary transition-all font-headline font-medium outline-none text-primary"
                  placeholder="***"
                  type="password"
                />
              </div>

              {/* Holder Name */}
              <div className="md:col-span-2 space-y-2">
                <label className="block font-label text-sm font-semibold text-on-surface-variant px-1">Cardholder Name</label>
                <input
                  required
                  value={holder}
                  onChange={(e) => setHolder(e.target.value)}
                  className="w-full h-14 px-5 rounded-xl bg-surface-container-low border-0 ring-1 ring-outline-variant/20 focus:ring-2 focus:ring-primary transition-all font-headline font-medium uppercase outline-none text-primary"
                  placeholder="Full Name as on Card"
                  type="text"
                />
              </div>
            </div>

            {/* Action Button */}
            <button
              type="submit"
              className="w-full h-16 bg-secondary-container text-on-secondary-container font-headline font-extrabold text-lg rounded-xl shadow-[0_12px_24px_rgba(252,130,12,0.15)] hover:scale-[1.02] active:scale-95 transition-all duration-200 mt-4 cursor-pointer"
            >
              Add Card
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}

export default AddPaymentMethod;

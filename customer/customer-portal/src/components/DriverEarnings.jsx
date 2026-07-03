import React, { useState } from 'react';

function DriverEarnings({ role, onNavigate }) {
  const [balance, setBalance] = useState(12450);
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [history, setHistory] = useState([
    { id: 1, type: 'Package Delivery', store: 'Shoprite Osogbo', fee: 1400, date: 'Today, 2:40 PM', status: 'Settled' },
    { id: 2, type: 'Food Delivery', store: 'Mama Cass Kitchen', fee: 1850, date: 'Today, 11:55 AM', status: 'Settled' },
    { id: 3, type: 'Food Delivery', store: 'Pizza House Osogbo', fee: 950, date: 'Yesterday, 6:15 PM', status: 'Settled' }
  ]);

  const handleQuickSelect = (amt) => {
    if (amt === 'all') {
      setWithdrawAmount(balance.toString());
    } else {
      setWithdrawAmount(amt.toString());
    }
  };

  const handleWithdrawSubmit = (e) => {
    e.preventDefault();
    const val = parseFloat(withdrawAmount);
    if (isNaN(val) || val <= 0) return;
    if (val > balance) {
      alert('Insufficient funds!');
      return;
    }

    setBalance(prev => prev - val);
    setHistory(prev => [
      {
        id: Math.floor(Math.random() * 10000),
        type: 'Bank Transfer (Withdrawal)',
        store: 'Access Bank ****8921',
        fee: -val,
        date: 'Just Now',
        status: 'Processing'
      },
      ...prev
    ]);
    setWithdrawAmount('');
    setShowSuccessModal(true);
  };

  return (
    <div className="bg-background text-on-surface min-h-screen flex flex-col w-full relative pb-32">
      {/* Header */}
      <header className="bg-primary-container shadow-md flex justify-between items-center px-6 py-4 w-full z-50 fixed top-0 left-0">
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('driver_home')}
            className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white active:scale-95 transition-transform cursor-pointer"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="font-headline font-bold text-xl text-on-primary tracking-tighter">Earnings</h1>
        </div>
        <div className="text-on-primary">
          <span className="material-symbols-outlined">sensors</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="mt-20 px-6 max-w-lg mx-auto flex-grow w-full">
        {/* Balance Hero (Asymmetric layout) */}
        <section className="relative my-6 overflow-hidden rounded-[2rem] bg-[#1A3C6B] p-8 text-on-primary shadow-xl">
          <div className="relative z-10">
            <p className="font-label text-xs font-semibold text-white/70 uppercase tracking-widest mb-1">
              Available Balance
            </p>
            <h2 className="font-display font-extrabold text-5xl mb-4 text-tertiary-fixed tracking-tight">
              ₦{balance.toLocaleString()}
            </h2>
            <div className="flex items-center gap-2 text-white/80">
              <span className="material-symbols-outlined text-sm">verified_user</span>
              <span className="text-xs font-semibold">Secured by JIT Financial</span>
            </div>
          </div>
          <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-secondary-container opacity-20 rounded-full blur-3xl"></div>
        </section>

        {/* Destination Bank Account */}
        <div className="bg-surface-container-lowest rounded-xl p-5 shadow-sm border border-outline-variant/10 mb-6">
          <h3 className="font-headline font-bold text-sm mb-3 text-primary uppercase">Destination Account</h3>
          <div className="flex items-center justify-between p-3 bg-surface-container-low rounded-xl">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm p-1">
                <span className="material-symbols-outlined text-primary">account_balance</span>
              </div>
              <div>
                <p className="font-bold text-primary text-sm">Access Bank PLC</p>
                <p className="font-label text-outline text-xs">**** **** 8921</p>
              </div>
            </div>
            <span className="material-symbols-outlined text-primary text-sm">chevron_right</span>
          </div>
        </div>

        {/* Custom Withdrawal Section */}
        <form onSubmit={handleWithdrawSubmit} className="bg-surface-container-lowest rounded-xl p-5 shadow-sm border border-outline-variant/10 mb-6 space-y-4">
          <h3 className="font-headline font-bold text-sm text-primary uppercase">Withdraw Funds</h3>
          
          {/* Quick Select buttons */}
          <div className="grid grid-cols-4 gap-2">
            {[1000, 5000, 10000].map(amt => (
              <button
                key={amt}
                type="button"
                onClick={() => handleQuickSelect(amt)}
                className="py-2.5 border border-secondary-container/30 text-secondary font-bold rounded-xl active:scale-95 transition-transform bg-white text-xs hover:border-secondary-container cursor-pointer"
              >
                ₦{amt.toLocaleString()}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleQuickSelect('all')}
              className="py-2.5 border border-secondary-container/30 text-secondary font-bold rounded-xl active:scale-95 transition-transform bg-white text-xs hover:border-secondary-container cursor-pointer"
            >
              All
            </button>
          </div>

          {/* Amount input */}
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 font-headline font-bold text-xl text-primary">₦</span>
            <input
              className="w-full pl-10 pr-4 py-4 bg-surface-container-low border-none rounded-xl font-bold text-lg text-primary focus:ring-2 focus:ring-secondary-container transition-all outline-none"
              placeholder="Enter amount to cash out"
              type="number"
              value={withdrawAmount}
              onChange={(e) => setWithdrawAmount(e.target.value)}
              required
            />
          </div>

          <div className="flex items-center justify-between text-outline font-medium text-xs">
            <span>Transfer Fee</span>
            <span>₦50.00</span>
          </div>

          <button
            type="submit"
            className="w-full bg-secondary-container text-on-secondary-container py-4 rounded-xl font-headline font-bold text-base shadow-md active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>lock</span>
            Confirm Cash Out
          </button>
        </form>

        {/* Job History */}
        <section className="space-y-3">
          <h3 className="font-headline font-bold text-sm text-primary uppercase">Recent Deliveries</h3>
          {history.map(item => (
            <div
              key={item.id}
              className="bg-surface-container-lowest p-4 rounded-xl shadow-sm border border-outline-variant/10 flex justify-between items-center"
            >
              <div>
                <p className="font-headline font-bold text-primary text-sm">{item.store}</p>
                <p className="text-[10px] text-on-surface-variant font-medium">{item.type} • {item.date}</p>
              </div>
              <div className="text-right">
                <span className={`font-headline font-bold text-base ${item.fee < 0 ? 'text-error' : 'text-primary'}`}>
                  {item.fee < 0 ? '-' : ''}₦{Math.abs(item.fee).toLocaleString()}
                </span>
                <p className="text-[9px] text-outline font-bold uppercase tracking-wider">{item.status}</p>
              </div>
            </div>
          ))}
        </section>
      </main>

      {/* Navigation Footer */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-primary-container/95 backdrop-blur-md rounded-t-xl shadow-lg">
        <button
          onClick={() => onNavigate('driver_home')}
          className="flex flex-col items-center justify-center text-on-primary/60 px-6 py-2 hover:text-on-primary transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined mb-0.5">home</span>
          <span className="font-label text-xs font-semibold">Home</span>
        </button>
        <button
          onClick={() => onNavigate('driver_earnings')}
          className="flex flex-col items-center justify-center bg-secondary-container text-on-secondary-container rounded-xl px-6 py-2 transition-all cursor-pointer"
        >
          <span className="material-symbols-outlined mb-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>payments</span>
          <span className="font-label text-xs font-semibold">Earnings</span>
        </button>
        <button
          onClick={() => onNavigate('driver_profile')}
          className="flex flex-col items-center justify-center text-on-primary/60 px-6 py-2 hover:text-on-primary transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined mb-0.5">person</span>
          <span className="font-label text-xs font-semibold">Profile</span>
        </button>
      </nav>

      {/* Success Payout Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[200] flex items-center justify-center p-6 animate-fade-in">
          <div className="bg-surface-container-lowest w-full max-w-sm rounded-[2rem] p-6 shadow-2xl text-center flex flex-col items-center gap-4 animate-scale-up">
            <div className="w-16 h-16 rounded-full bg-tertiary-container text-tertiary-fixed flex items-center justify-center mb-2">
              <span className="material-symbols-outlined text-4xl">check_circle</span>
            </div>
            <h3 className="font-headline font-extrabold text-primary text-xl">Payout Confirmed</h3>
            <p className="font-body text-sm text-on-surface-variant leading-relaxed px-4">
              Your withdrawal has been queued. Funds should reflect in your Access Bank account within 5-10 minutes.
            </p>
            <button
              onClick={() => setShowSuccessModal(false)}
              className="mt-2 w-full h-12 bg-secondary-container text-on-secondary-container font-headline font-bold rounded-xl active:scale-95 transition-transform cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default DriverEarnings;

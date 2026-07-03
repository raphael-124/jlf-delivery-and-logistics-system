import React, { useState } from 'react';
import { useToast } from '../components/Toast';

const INITIAL_PROMOS = [
  { code: 'JLFFAST50', discount: '50% Off Delivery', limit: 200, used: 142, expiry: '2026-08-31', status: 'Active' },
  { code: 'OSOGBOFREE', discount: 'Free Delivery', limit: 500, used: 489, expiry: '2026-07-31', status: 'Active' },
  { code: 'WELCOME200', discount: '₦200 Flat Off', limit: 1000, used: 1000, expiry: '2026-06-30', status: 'Expired' }
];

export default function PromoCodes() {
  const [promos, setPromos] = useState(INITIAL_PROMOS);
  const [code, setCode] = useState('');
  const [discount, setDiscount] = useState('');
  const [limit, setLimit] = useState(100);
  const [expiry, setExpiry] = useState('');

  const { addToast } = useToast();

  const handleCreate = (e) => {
    e.preventDefault();
    if (!code.trim() || !discount.trim()) return;

    const newPromo = {
      code: code.toUpperCase().replace(/\s+/g, ''),
      discount,
      limit: Number(limit),
      used: 0,
      expiry: expiry || '2026-12-31',
      status: 'Active'
    };

    setPromos((prev) => [newPromo, ...prev]);
    addToast(`Promo code ${newPromo.code} created and active!`);
    
    // Clear fields
    setCode('');
    setDiscount('');
    setLimit(100);
    setExpiry('');
  };

  const handleToggleStatus = (targetCode, currentStatus) => {
    const nextStatus = currentStatus === 'Active' ? 'Deactivated' : 'Active';
    setPromos((prev) => 
      prev.map((p) => p.code === targetCode ? { ...p, status: nextStatus } : p)
    );
    addToast(`Promo code ${targetCode} has been ${nextStatus}.`);
  };

  return (
    <div className="space-y-6 animate-toast-in">
      {/* Header Panel */}
      <div className="border-b border-outline-variant/10 pb-4">
        <h3 className="text-xl font-headline font-black text-primary uppercase">Promo & Coupon Management</h3>
        <p className="text-xs text-on-surface-variant">Create and deactivate customer discount codes and target delivery fare campaigns</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        
        {/* Left Column: Create Coupon */}
        <div className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/10 shadow-sm h-fit">
          <h4 className="text-sm font-headline font-bold text-primary mb-4">Create Promo Code</h4>
          
          <form onSubmit={handleCreate} className="space-y-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-outline uppercase tracking-wider">Coupon Code String</label>
              <input 
                type="text" 
                placeholder="e.g. WELCOME500"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                required
                className="bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-2.5 text-xs text-on-surface outline-none focus:border-secondary-container uppercase"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-outline uppercase tracking-wider">Discount details description</label>
              <input 
                type="text" 
                placeholder="e.g. 50% Off Delivery or ₦500 Flat Off"
                value={discount}
                onChange={(e) => setDiscount(e.target.value)}
                required
                className="bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-2.5 text-xs text-on-surface outline-none focus:border-secondary-container"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-outline uppercase tracking-wider">Usage Limit</label>
                <input 
                  type="number" 
                  value={limit}
                  onChange={(e) => setLimit(e.target.value)}
                  required
                  className="bg-surface-container-low border border-outline-variant/30 rounded-xl px-3 py-2 text-xs text-on-surface outline-none focus:border-secondary-container"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-outline uppercase tracking-wider">Expiry Date</label>
                <input 
                  type="date" 
                  value={expiry}
                  onChange={(e) => setExpiry(e.target.value)}
                  className="bg-surface-container-low border border-outline-variant/30 rounded-xl px-3 py-2 text-xs text-on-surface outline-none focus:border-secondary-container"
                />
              </div>
            </div>

            <button 
              type="submit"
              className="w-full bg-secondary-container hover:bg-secondary text-on-secondary-container font-bold text-xs py-3 rounded-xl transition-all cursor-pointer shadow-md shadow-secondary-container/20 mt-2"
            >
              Generate Coupon
            </button>
          </form>
        </div>

        {/* Right Column: Existing Promos */}
        <div className="lg:col-span-2 bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/10 shadow-sm flex flex-col justify-between">
          <div className="mb-4">
            <h4 className="text-sm font-headline font-bold text-primary font-bold">Active Campaign Catalog</h4>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-high border-b border-outline-variant/15 text-[10px] font-bold text-outline uppercase tracking-wider">
                  <th className="p-3">Code String</th>
                  <th className="p-3">Discount Rule</th>
                  <th className="p-3">Usage Statistics</th>
                  <th className="p-3">Expiration</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/10 text-xs">
                {promos.map((promo) => (
                  <tr key={promo.code} className="hover:bg-surface-container-low transition-colors">
                    <td className="p-3 font-black text-primary uppercase">{promo.code}</td>
                    <td className="p-3 font-semibold text-on-surface">{promo.discount}</td>
                    <td className="p-3 text-on-surface-variant font-medium">
                      <p>{promo.used} / {promo.limit} used</p>
                      <div className="w-24 h-1.5 bg-surface-container-high rounded-full overflow-hidden mt-1">
                        <div 
                          className="h-full bg-secondary-container rounded-full" 
                          style={{ width: `${(promo.used / promo.limit) * 100}%` }}
                        />
                      </div>
                    </td>
                    <td className="p-3 text-outline font-semibold">{promo.expiry}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                        promo.status === 'Active' 
                          ? 'bg-tertiary-fixed-dim/20 text-on-tertiary-fixed-variant' 
                          : 'bg-error-container/20 text-error'
                      }`}>
                        {promo.status}
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      {promo.status !== 'Expired' && (
                        <button 
                          onClick={() => handleToggleStatus(promo.code, promo.status)}
                          className={`text-[9px] font-bold px-2.5 py-1 rounded-lg cursor-pointer transition-all ${
                            promo.status === 'Active'
                              ? 'bg-error-container/10 text-error hover:bg-error hover:text-white'
                              : 'bg-primary-container/10 text-primary hover:bg-primary hover:text-white'
                          }`}
                        >
                          {promo.status === 'Active' ? 'Deactivate' : 'Activate'}
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </div>
  );
}

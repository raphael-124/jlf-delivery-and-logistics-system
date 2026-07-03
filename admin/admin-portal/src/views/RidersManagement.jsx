import React, { useState } from 'react';
import { useToast } from '../components/Toast';

const INITIAL_RIDERS = [
  { id: 'RID-501', name: 'Bose Fadip', email: 'bose.fad@gmail.com', joined: '2026-05-12', orders: 48, spend: 184500, status: 'Active' },
  { id: 'RID-502', name: 'Dotun Cole', email: 'dotun.cole@yahoo.com', joined: '2026-04-30', orders: 32, spend: 112000, status: 'Active' },
  { id: 'RID-503', name: 'Halima S.', email: 'halima.sani@outlook.com', joined: '2026-06-01', orders: 12, spend: 32800, status: 'Active' },
  { id: 'RID-504', name: 'Samuel K.', email: 'sammy.k@gmail.com', joined: '2026-02-15', orders: 85, spend: 341000, status: 'Blocked' }
];

export default function RidersManagement() {
  const [riders, setRiders] = useState(INITIAL_RIDERS);
  const [searchTerm, setSearchTerm] = useState('');
  const { addToast } = useToast();

  const handleToggleStatus = (id, currentStatus) => {
    const nextStatus = currentStatus === 'Active' ? 'Blocked' : 'Active';
    setRiders((prev) => 
      prev.map((r) => r.id === id ? { ...r, status: nextStatus } : r)
    );
    addToast(`Customer account status updated: ${id} is now ${nextStatus}`, nextStatus === 'Active' ? 'success' : 'warning');
  };

  const filtered = riders.filter((r) => 
    r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-toast-in">
      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-outline-variant/10 pb-4">
        <div>
          <h3 className="text-xl font-headline font-black text-primary uppercase">Riders Directory</h3>
          <p className="text-xs text-on-surface-variant">Manage customer profiles, inspect purchase frequency, and toggle fraud blocks</p>
        </div>
      </div>

      {/* Filters and Controls */}
      <div className="flex bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/10 shadow-sm">
        <div className="flex bg-surface-container-low rounded-xl px-4 py-2.5 items-center gap-2 w-full md:w-80">
          <span className="material-symbols-outlined text-outline">search</span>
          <input 
            className="bg-transparent border-none outline-none text-xs text-on-surface w-full"
            placeholder="Search by ID, name, email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Table grid */}
      <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/10 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-high border-b border-outline-variant/15 text-[10px] font-bold text-outline uppercase tracking-wider">
                <th className="p-4">Rider ID</th>
                <th className="p-4">Name / Contact</th>
                <th className="p-4">Join Date</th>
                <th className="p-4">Completed Orders</th>
                <th className="p-4">Lifetime Spend</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/10 text-xs">
              {filtered.length > 0 ? (
                filtered.map((r) => (
                  <tr key={r.id} className="hover:bg-surface-container-low transition-colors">
                    <td className="p-4 font-black text-primary">{r.id}</td>
                    <td className="p-4 font-semibold text-on-surface">
                      <p>{r.name}</p>
                      <span className="text-[10px] text-outline font-semibold">{r.email}</span>
                    </td>
                    <td className="p-4 text-on-surface-variant font-semibold">{r.joined}</td>
                    <td className="p-4 font-black text-primary">{r.orders} orders</td>
                    <td className="p-4 font-black text-primary">₦{r.spend.toLocaleString()}</td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        r.status === 'Active' 
                          ? 'bg-tertiary-fixed-dim/20 text-on-tertiary-fixed-variant' 
                          : 'bg-error-container/20 text-error'
                      }`}>
                        {r.status}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <button 
                        onClick={() => handleToggleStatus(r.id, r.status)}
                        className={`text-[10px] font-bold px-3 py-1.5 rounded-xl cursor-pointer transition-all ${
                          r.status === 'Active'
                            ? 'bg-error-container/10 text-error hover:bg-error hover:text-white'
                            : 'bg-primary-container/10 text-primary hover:bg-primary hover:text-white'
                        }`}
                      >
                        {r.status === 'Active' ? 'Block Account' : 'Unblock'}
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="p-8 text-center text-outline font-medium">No matching riders found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

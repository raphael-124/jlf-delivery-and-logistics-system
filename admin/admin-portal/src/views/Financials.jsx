import React, { useState } from 'react';
import { useToast } from '../components/Toast';

const INITIAL_REQUESTS = [
  { id: 'PAY-301', driver: 'Kabiru Alabi', amount: 34500, bank: 'Access Bank', account: '0029304910', date: '2026-07-03 10:30', status: 'Pending' },
  { id: 'PAY-302', driver: 'Tunde Bakare', amount: 52000, bank: 'Zenith Bank', account: '1012930495', date: '2026-07-03 08:15', status: 'Pending' }
];

const TRANSACTION_LEDGER = [
  { id: 'TXN-901', orderId: 'JLF-9829', customer: 'Bose Fadip', driver: 'Kabiru Alabi', total: 5200, fee: 780, driverShare: 4420, date: '2026-07-03 13:42' },
  { id: 'TXN-902', orderId: 'JLF-9830', customer: 'Dotun Cole', driver: 'Tunde Bakare', total: 12400, fee: 1860, driverShare: 10540, date: '2026-07-03 13:30' },
  { id: 'TXN-903', orderId: 'JLF-9832', customer: 'Benson John', driver: 'John Oye', total: 2800, fee: 420, driverShare: 2380, date: '2026-07-03 12:15' }
];

export default function Financials() {
  const [activeTab, setActiveTab] = useState('payouts');
  const [requests, setRequests] = useState(INITIAL_REQUESTS);
  const { addToast } = useToast();

  const handleApprovePayout = (id, name, amount) => {
    setRequests((prev) => 
      prev.map((req) => req.id === id ? { ...req, status: 'Completed' } : req)
    );
    addToast(`Payout of ₦${amount.toLocaleString()} approved for ${name}. Funds dispatched to bank.`);
  };

  return (
    <div className="space-y-6 animate-toast-in">
      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-outline-variant/10 pb-4">
        <div>
          <h3 className="text-xl font-headline font-black text-primary uppercase">Financial Ledger</h3>
          <p className="text-xs text-on-surface-variant">Verify driver payout clearances and audit platform commissions</p>
        </div>

        {/* Tab Swapping */}
        <div className="flex bg-surface-container-highest p-1 rounded-xl">
          <button 
            onClick={() => setActiveTab('payouts')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              activeTab === 'payouts' ? 'bg-surface-container-lowest text-primary shadow-sm' : 'text-on-surface-variant hover:bg-surface-container-high'
            }`}
          >
            Payout Requests
          </button>
          <button 
            onClick={() => setActiveTab('ledger')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              activeTab === 'ledger' ? 'bg-surface-container-lowest text-primary shadow-sm' : 'text-on-surface-variant hover:bg-surface-container-high'
            }`}
          >
            Transaction History
          </button>
        </div>
      </div>

      {activeTab === 'payouts' ? (
        /* Payouts Requests Queue */
        <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/10 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-outline-variant/10">
            <h4 className="text-sm font-headline font-bold text-primary">Pending Withdrawals</h4>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-high border-b border-outline-variant/15 text-[10px] font-bold text-outline uppercase tracking-wider">
                  <th className="p-4">Request ID</th>
                  <th className="p-4">Courier Name</th>
                  <th className="p-4">Bank Details</th>
                  <th className="p-4">Requested Date</th>
                  <th className="p-4">Withdrawal Amount</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/10 text-xs">
                {requests.length > 0 ? (
                  requests.map((req) => (
                    <tr key={req.id} className="hover:bg-surface-container-low transition-colors">
                      <td className="p-4 font-black text-primary">{req.id}</td>
                      <td className="p-4 font-semibold text-on-surface">{req.driver}</td>
                      <td className="p-4 text-on-surface-variant font-medium">
                        <p>{req.bank}</p>
                        <span className="text-[10px] text-outline font-semibold">Acct: {req.account}</span>
                      </td>
                      <td className="p-4 text-outline font-semibold">{req.date}</td>
                      <td className="p-4 font-black text-primary">₦{req.amount.toLocaleString()}</td>
                      <td className="p-4">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          req.status === 'Completed' 
                            ? 'bg-tertiary-fixed-dim/20 text-on-tertiary-fixed-variant' 
                            : 'bg-secondary-fixed/50 text-secondary'
                        }`}>
                          {req.status}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        {req.status === 'Pending' && (
                          <button 
                            onClick={() => handleApprovePayout(req.id, req.driver, req.amount)}
                            className="text-[10px] font-bold bg-secondary-container hover:bg-secondary text-on-secondary-container px-3.5 py-1.5 rounded-xl transition-all cursor-pointer shadow-md"
                          >
                            Approve Payout
                          </button>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="p-8 text-center text-outline font-medium">No withdrawal requests found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Master Transaction Ledger */
        <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/10 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-outline-variant/10">
            <h4 className="text-sm font-headline font-bold text-primary">Audit Log Ledger</h4>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-high border-b border-outline-variant/15 text-[10px] font-bold text-outline uppercase tracking-wider">
                  <th className="p-4">Transaction ID</th>
                  <th className="p-4">Order Ref</th>
                  <th className="p-4">Parties Involved</th>
                  <th className="p-4">Platform Fee (15%)</th>
                  <th className="p-4">Driver Earnings (85%)</th>
                  <th className="p-4">Total Settled</th>
                  <th className="p-4">Date Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/10 text-xs">
                {TRANSACTION_LEDGER.map((txn) => (
                  <tr key={txn.id} className="hover:bg-surface-container-low transition-colors">
                    <td className="p-4 font-black text-primary">{txn.id}</td>
                    <td className="p-4 font-semibold text-on-surface-variant">{txn.orderId}</td>
                    <td className="p-4 font-medium text-on-surface">
                      <p>Cust: {txn.customer}</p>
                      <span className="text-[10px] text-outline">Drv: {txn.driver}</span>
                    </td>
                    <td className="p-4 font-semibold text-secondary-container">₦{txn.fee.toLocaleString()}</td>
                    <td className="p-4 font-semibold text-tertiary-fixed-variant">₦{txn.driverShare.toLocaleString()}</td>
                    <td className="p-4 font-black text-primary">₦{txn.total.toLocaleString()}</td>
                    <td className="p-4 text-outline font-semibold">{txn.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
}

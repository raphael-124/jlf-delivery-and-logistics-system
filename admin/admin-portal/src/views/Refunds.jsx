import React, { useState } from 'react';
import { useToast } from '../components/Toast';

const INITIAL_CLAIMS = [
  { id: 'RFD-201', orderId: 'JLF-9833', customer: 'Evelyn A.', amount: 8900, reason: 'Ordered items missing from grocery bag. Shoprite confirmed stock issue.', status: 'Pending' },
  { id: 'RFD-202', orderId: 'JLF-9844', customer: 'Samuel K.', amount: 4500, reason: 'Spilt soup inside delivery bag. Container was broken at handover.', status: 'Pending' },
  { id: 'RFD-203', orderId: 'JLF-9832', customer: 'Benson John', amount: 2800, reason: 'Order delayed by over 2 hours. Resolved via SLA guarantee.', status: 'Approved' }
];

export default function Refunds() {
  const [claims, setClaims] = useState(INITIAL_CLAIMS);
  const [selectedClaim, setSelectedClaim] = useState(null);
  const { addToast } = useToast();

  const handleApprove = (id, amount, customer) => {
    setClaims((prev) => 
      prev.map((c) => c.id === id ? { ...c, status: 'Approved' } : c)
    );
    if (selectedClaim && selectedClaim.id === id) {
      setSelectedClaim((prev) => ({ ...prev, status: 'Approved' }));
    }
    addToast(`Refund of ₦${amount.toLocaleString()} approved for ${customer}. Wallet credited.`);
  };

  const handleDecline = (id, customer) => {
    setClaims((prev) => 
      prev.map((c) => c.id === id ? { ...c, status: 'Declined' } : c)
    );
    if (selectedClaim && selectedClaim.id === id) {
      setSelectedClaim((prev) => ({ ...prev, status: 'Declined' }));
    }
    addToast(`Refund claim ${id} declined for ${customer}.`, 'warning');
  };

  return (
    <div className="space-y-6 animate-toast-in h-full flex flex-col">
      {/* Header Panel */}
      <div className="border-b border-outline-variant/10 pb-4">
        <h3 className="text-xl font-headline font-black text-primary uppercase">Refund & Dispute Claims</h3>
        <p className="text-xs text-on-surface-variant">Review order disputes and approve customer wallet/card chargeback claims</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch flex-1">
        
        {/* Left Column: Claims list */}
        <div className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/10 shadow-sm flex flex-col h-[500px]">
          <div className="mb-4">
            <h4 className="text-sm font-headline font-bold text-primary">Claims Queue</h4>
            <p className="text-[10px] text-on-surface-variant">Select a claim file to inspect and clear</p>
          </div>

          <div className="flex-1 overflow-y-auto no-scrollbar space-y-3">
            {claims.map((claim) => (
              <div 
                key={claim.id}
                onClick={() => setSelectedClaim(claim)}
                className={`p-4 rounded-xl border transition-all cursor-pointer ${
                  selectedClaim?.id === claim.id 
                    ? 'bg-primary-container/10 border-secondary-container shadow-md scale-95' 
                    : 'bg-surface-container-low border-outline-variant/20 hover:border-outline'
                }`}
              >
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-black text-primary">{claim.id}</span>
                  <span className="text-[10px] font-black text-secondary-container">₦{claim.amount.toLocaleString()}</span>
                </div>
                <h5 className="text-xs font-bold text-on-surface leading-tight">Order: {claim.orderId}</h5>
                <p className="text-[10px] text-outline font-semibold mt-1">Claimant: {claim.customer}</p>
                <div className="mt-2.5 pt-2 border-t border-outline-variant/15 flex justify-end text-[9px] font-bold">
                  <span className={`uppercase font-black ${claim.status === 'Approved' ? 'text-tertiary' : claim.status === 'Declined' ? 'text-error' : 'text-outline'}`}>
                    {claim.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Claim Inspector */}
        <div className="lg:col-span-2 bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/10 shadow-sm flex flex-col h-[500px]">
          {selectedClaim ? (
            <div className="flex flex-col h-full justify-between">
              <div>
                <div className="flex justify-between items-start pb-4 border-b border-outline-variant/10">
                  <div>
                    <h4 className="text-sm font-headline font-bold text-primary">Claim File {selectedClaim.id}</h4>
                    <p className="text-[10px] text-on-surface-variant font-medium">Order Reference: {selectedClaim.orderId} • Claimant: {selectedClaim.customer}</p>
                  </div>
                  <div className="flex gap-2">
                    {selectedClaim.status === 'Pending' && (
                      <>
                        <button 
                          onClick={() => handleApprove(selectedClaim.id, selectedClaim.amount, selectedClaim.customer)}
                          className="bg-tertiary text-on-tertiary hover:bg-on-tertiary-fixed-variant text-xs font-bold px-4 py-2 rounded-xl transition-all cursor-pointer shadow-md"
                        >
                          Approve Refund
                        </button>
                        <button 
                          onClick={() => handleDecline(selectedClaim.id, selectedClaim.customer)}
                          className="bg-error-container text-on-error-container hover:bg-error/10 text-xs font-bold px-4 py-2 rounded-xl transition-all cursor-pointer border border-error/20"
                        >
                          Decline Claim
                        </button>
                      </>
                    )}
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="bg-surface-container-low p-4 rounded-xl border border-outline-variant/10">
                    <span className="text-[9px] font-bold text-outline uppercase tracking-wider block mb-1">Dispute Statement</span>
                    <p className="text-xs text-on-surface-variant font-medium leading-relaxed">{selectedClaim.reason}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-surface-container-low rounded-xl border border-outline-variant/10 text-center">
                      <span className="text-[8px] font-bold text-outline uppercase block mb-1">Dispute Value</span>
                      <span className="text-lg font-headline font-black text-primary">₦{selectedClaim.amount.toLocaleString()}</span>
                    </div>
                    <div className="p-3 bg-surface-container-low rounded-xl border border-outline-variant/10 text-center">
                      <span className="text-[8px] font-bold text-outline uppercase block mb-1">Resolution Status</span>
                      <span className={`text-lg font-headline font-black uppercase ${
                        selectedClaim.status === 'Approved' ? 'text-tertiary' : selectedClaim.status === 'Declined' ? 'text-error' : 'text-outline'
                      }`}>{selectedClaim.status}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-surface-container-low p-4 rounded-xl border border-outline-variant/10 text-[10px] text-outline font-semibold">
                Note: Approving a refund automatically issues a wallet credit. Processing takes 2-3 standard banking business days to complete settling to original card payments.
              </div>

            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center text-outline py-20">
              <span className="material-symbols-outlined text-4xl mb-2 text-outline-variant">assignment_return</span>
              <p className="text-xs font-semibold">Select a refund claim file to view case details and settle dispute credits</p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}

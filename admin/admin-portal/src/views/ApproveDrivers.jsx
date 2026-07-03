import React, { useState } from 'react';
import { useToast } from '../components/Toast';

const PENDING_APPLICATIONS = [
  {
    id: 'APP-801',
    name: 'Adebayo Adesina',
    vehicle: 'Motorcycle (Bajaj)',
    phone: '+234 802 888 9999',
    appliedDate: '2026-07-03 09:12',
    docs: {
      license: 'OS-L-98302-39',
      licenseImg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQl3yK4h1BKaVusZ7teun8pblXxnjw0FJNCbA0BdVdOJhXEvyalhrc9cGyG6pGzAuyRG-jLF0lNkIVtDiBX-uLe2weFnsCZJuxuTsHXTDD24HYkokEz4-iOYkAji47VnTNwhjIbX95C8oFSBt0aqxQYRHvQTYsYWnbSb6WG7rfAJC5eo5GyWAy2JCW34HPFkTRip3i251TchIrEUmHzxDfeWM_3KbUvVrk3_FKdgA-d5NPT-Ho373wXDmWIUyPcmLyPYkYJFuZaOlh', // Placeholders that look premium
      insurance: 'OS-INS-48293',
      insuranceImg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQl3yK4h1BKaVusZ7teun8pblXxnjw0FJNCbA0BdVdOJhXEvyalhrc9cGyG6pGzAuyRG-jLF0lNkIVtDiBX-uLe2weFnsCZJuxuTsHXTDD24HYkokEz4-iOYkAji47VnTNwhjIbX95C8oFSBt0aqxQYRHvQTYsYWnbSb6WG7rfAJC5eo5GyWAy2JCW34HPFkTRip3i251TchIrEUmHzxDfeWM_3KbUvVrk3_FKdgA-d5NPT-Ho373wXDmWIUyPcmLyPYkYJFuZaOlh'
    }
  },
  {
    id: 'APP-802',
    name: 'Segun Ojo',
    vehicle: 'Car (Toyota Sienna)',
    phone: '+234 815 444 8888',
    appliedDate: '2026-07-02 17:30',
    docs: {
      license: 'OS-L-23490-48',
      licenseImg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQl3yK4h1BKaVusZ7teun8pblXxnjw0FJNCbA0BdVdOJhXEvyalhrc9cGyG6pGzAuyRG-jLF0lNkIVtDiBX-uLe2weFnsCZJuxuTsHXTDD24HYkokEz4-iOYkAji47VnTNwhjIbX95C8oFSBt0aqxQYRHvQTYsYWnbSb6WG7rfAJC5eo5GyWAy2JCW34HPFkTRip3i251TchIrEUmHzxDfeWM_3KbUvVrk3_FKdgA-d5NPT-Ho373wXDmWIUyPcmLyPYkYJFuZaOlh',
      insurance: 'OS-INS-23940',
      insuranceImg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQl3yK4h1BKaVusZ7teun8pblXxnjw0FJNCbA0BdVdOJhXEvyalhrc9cGyG6pGzAuyRG-jLF0lNkIVtDiBX-uLe2weFnsCZJuxuTsHXTDD24HYkokEz4-iOYkAji47VnTNwhjIbX95C8oFSBt0aqxQYRHvQTYsYWnbSb6WG7rfAJC5eo5GyWAy2JCW34HPFkTRip3i251TchIrEUmHzxDfeWM_3KbUvVrk3_FKdgA-d5NPT-Ho373wXDmWIUyPcmLyPYkYJFuZaOlh'
    }
  }
];

export default function ApproveDrivers() {
  const [apps, setApps] = useState(PENDING_APPLICATIONS);
  const [selectedApp, setSelectedApp] = useState(null);
  const [rejectReason, setRejectReason] = useState('');
  const [showRejectModal, setShowRejectModal] = useState(false);
  const { addToast } = useToast();

  const handleApprove = (id, name) => {
    setApps((prev) => prev.filter((app) => app.id !== id));
    setSelectedApp(null);
    addToast(`Approved ${name}'s application successfully! Courier account activated.`);
  };

  const handleRejectSubmit = (e) => {
    e.preventDefault();
    if (!rejectReason.trim()) return;

    setApps((prev) => prev.filter((app) => app.id !== selectedApp.id));
    addToast(`Application from ${selectedApp.name} rejected: "${rejectReason}"`, 'warning');
    setShowRejectModal(false);
    setSelectedApp(null);
    setRejectReason('');
  };

  return (
    <div className="space-y-6 animate-toast-in h-full flex flex-col">
      {/* Header Panel */}
      <div className="border-b border-outline-variant/10 pb-4">
        <h3 className="text-xl font-headline font-black text-primary uppercase">Driver Credentials Review</h3>
        <p className="text-xs text-on-surface-variant">Review uploaded ID documents, vehicle registration papers, and accept/decline applications</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch flex-1">
        
        {/* Left Column: Applications list */}
        <div className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/10 shadow-sm flex flex-col h-[520px]">
          <div className="mb-4">
            <h4 className="text-sm font-headline font-bold text-primary">Pending Reviews</h4>
            <p className="text-[10px] text-on-surface-variant">Click an application to inspect papers</p>
          </div>

          <div className="flex-1 overflow-y-auto no-scrollbar space-y-3">
            {apps.length > 0 ? (
              apps.map((app) => (
                <div 
                  key={app.id}
                  onClick={() => setSelectedApp(app)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer ${
                    selectedApp?.id === app.id 
                      ? 'bg-primary-container/10 border-secondary-container shadow-md scale-95' 
                      : 'bg-surface-container-low border-outline-variant/20 hover:border-outline'
                  }`}
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-black text-primary">{app.id}</span>
                    <span className="text-[9px] text-outline font-semibold">{app.appliedDate}</span>
                  </div>
                  <h5 className="text-xs font-bold text-on-surface leading-tight">{app.name}</h5>
                  <span className="text-[8px] font-bold text-outline uppercase tracking-wider block mt-1">{app.vehicle}</span>
                </div>
              ))
            ) : (
              <div className="h-full flex items-center justify-center text-center text-outline text-xs font-semibold py-10">
                No pending applications!
              </div>
            )}
          </div>
        </div>

        {/* Center/Right: Document inspection panel */}
        <div className="lg:col-span-2 bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/10 shadow-sm flex flex-col h-[520px]">
          {selectedApp ? (
            <div className="flex flex-col h-full justify-between">
              
              {/* Profile Overview */}
              <div className="flex justify-between items-start pb-4 border-b border-outline-variant/10">
                <div>
                  <h4 className="text-sm font-headline font-bold text-primary">{selectedApp.name}</h4>
                  <p className="text-[10px] text-on-surface-variant font-medium">Applied: {selectedApp.appliedDate} • Phone: {selectedApp.phone}</p>
                  <p className="text-[10px] text-on-surface-variant font-medium">Vehicle target: {selectedApp.vehicle}</p>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => handleApprove(selectedApp.id, selectedApp.name)}
                    className="bg-tertiary text-on-tertiary hover:bg-on-tertiary-fixed-variant text-xs font-bold px-4 py-2 rounded-xl transition-all cursor-pointer shadow-md"
                  >
                    Approve Application
                  </button>
                  <button 
                    onClick={() => setShowRejectModal(true)}
                    className="bg-error-container text-on-error-container hover:bg-error/10 text-xs font-bold px-4 py-2 rounded-xl transition-all cursor-pointer border border-error/20"
                  >
                    Reject
                  </button>
                </div>
              </div>

              {/* Documents grid */}
              <div className="flex-1 grid grid-cols-2 gap-4 py-4 overflow-y-auto no-scrollbar">
                
                {/* Document 1 */}
                <div className="bg-surface-container-low p-4 rounded-xl border border-outline-variant/10 flex flex-col gap-2">
                  <div className="flex justify-between items-center border-b border-outline-variant/15 pb-2">
                    <span className="text-[10px] font-bold text-primary">Driver's License</span>
                    <span className="text-[9px] text-outline font-semibold">OS-L-98302-39</span>
                  </div>
                  <div className="flex-1 bg-surface-container-lowest rounded-lg border border-outline-variant/10 overflow-hidden relative min-h-[160px] group">
                    <img 
                      src={selectedApp.docs.licenseImg} 
                      alt="License ID" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-all"
                    />
                    <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center">
                      <span className="text-white text-[10px] font-bold uppercase tracking-widest bg-black/40 px-3 py-1.5 rounded-lg">Zoom doc</span>
                    </div>
                  </div>
                </div>

                {/* Document 2 */}
                <div className="bg-surface-container-low p-4 rounded-xl border border-outline-variant/10 flex flex-col gap-2">
                  <div className="flex justify-between items-center border-b border-outline-variant/15 pb-2">
                    <span className="text-[10px] font-bold text-primary">Vehicle Insurance</span>
                    <span className="text-[9px] text-outline font-semibold">OS-INS-48293</span>
                  </div>
                  <div className="flex-1 bg-surface-container-lowest rounded-lg border border-outline-variant/10 overflow-hidden relative min-h-[160px] group">
                    <img 
                      src={selectedApp.docs.insuranceImg} 
                      alt="Insurance Certificate" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-all"
                    />
                    <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center">
                      <span className="text-white text-[10px] font-bold uppercase tracking-widest bg-black/40 px-3 py-1.5 rounded-lg">Zoom doc</span>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center text-outline py-20">
              <span className="material-symbols-outlined text-4xl mb-2 text-outline-variant">verified_user</span>
              <p className="text-xs font-semibold">Select a pending applicant to review credentials and verify documents</p>
            </div>
          )}
        </div>

      </div>

      {/* Reject Reason Modal Overlay */}
      {showRejectModal && (
        <div className="fixed inset-0 bg-primary/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-surface-container-lowest rounded-2xl shadow-2xl p-6 border border-outline-variant/10 animate-toast-in">
            <h4 className="text-sm font-headline font-black text-primary uppercase mb-2">Decline Application</h4>
            <p className="text-xs text-on-surface-variant mb-4">Please provide a reason to email to the applicant.</p>
            
            <form onSubmit={handleRejectSubmit} className="space-y-4">
              <textarea 
                className="w-full h-24 bg-surface-container-low border border-outline-variant/30 rounded-xl p-3 text-xs text-on-surface outline-none focus:border-secondary-container"
                placeholder="e.g. ID photo is blurred, please upload high-resolution scans..."
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                required
              />
              <div className="flex justify-end gap-3">
                <button 
                  type="button" 
                  onClick={() => setShowRejectModal(false)}
                  className="border border-outline-variant hover:bg-surface-container-low text-primary font-bold text-xs px-3.5 py-2 rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="bg-error text-on-error hover:bg-on-error-container font-bold text-xs px-4 py-2 rounded-xl cursor-pointer"
                >
                  Decline Roster
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

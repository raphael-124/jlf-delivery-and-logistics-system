import React, { useState } from 'react';
import { useToast } from '../components/Toast';

export default function PrivacyControl() {
  const [twoFactor, setTwoFactor] = useState(false);
  const [maskData, setMaskData] = useState(true);
  const [sessionTimeout, setSessionTimeout] = useState('30m');
  const [sessions, setSessions] = useState([
    { id: 1, device: 'Chrome Browser on Windows 11', ip: '197.210.8.29', location: 'Osogbo, Nigeria (Current)', date: 'Active Now' },
    { id: 2, device: 'Safari Mobile on iPhone 14', ip: '102.91.4.15', location: 'Lagos, Nigeria', date: '3 hours ago' }
  ]);
  const { addToast } = useToast();

  const handleTerminateOthers = () => {
    setSessions((prev) => prev.filter((s) => s.id === 1));
    addToast('All other active admin sessions successfully terminated.');
  };

  const handleSave = (e) => {
    e.preventDefault();
    addToast('Privacy control policies updated and synchronized successfully!');
  };

  return (
    <div className="space-y-6 animate-toast-in">
      {/* Header */}
      <div className="border-b border-outline-variant/10 pb-4">
        <h3 className="text-xl font-headline font-black text-primary uppercase">Privacy & Session Control</h3>
        <p className="text-xs text-on-surface-variant">Update active session timeouts, authorize multi-factor credentials, and configure database privacy filters</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Panel 1: Privacy Policies & 2FA */}
        <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 shadow-sm space-y-5">
          <h4 className="text-sm font-headline font-bold text-primary border-b border-outline-variant/10 pb-2">
            Access Security & Policy Checks
          </h4>
          
          <form onSubmit={handleSave} className="space-y-4">
            {/* Switch 1: 2FA */}
            <div className="flex justify-between items-center">
              <div>
                <span className="text-xs font-bold text-on-surface block">Two-Factor Authentication (2FA)</span>
                <span className="text-[10px] text-outline leading-snug block">Request temporary SMS OTP codes during admin portal gateways</span>
              </div>
              <button 
                type="button"
                onClick={() => {
                  setTwoFactor(!twoFactor);
                  addToast(`Two-factor auth has been ${!twoFactor ? 'ENABLED' : 'DISABLED'}`);
                }}
                className={`w-11 h-6 rounded-full transition-all relative cursor-pointer ${twoFactor ? 'bg-secondary-container' : 'bg-outline-variant'}`}
              >
                <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all ${twoFactor ? 'right-1' : 'left-1'}`} />
              </button>
            </div>

            {/* Switch 2: Data Masking */}
            <div className="flex justify-between items-center">
              <div>
                <span className="text-xs font-bold text-on-surface block">Courier Data Masking Policy</span>
                <span className="text-[10px] text-outline leading-snug block">Mask customer phone numbers and surnames in the driver application logs</span>
              </div>
              <button 
                type="button"
                onClick={() => {
                  setMaskData(!maskData);
                  addToast(`Data masking policy ${!maskData ? 'activated' : 'deactivated'}.`);
                }}
                className={`w-11 h-6 rounded-full transition-all relative cursor-pointer ${maskData ? 'bg-secondary-container' : 'bg-outline-variant'}`}
              >
                <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all ${maskData ? 'right-1' : 'left-1'}`} />
              </button>
            </div>

            {/* Dropdown: Session Timeout */}
            <div className="flex justify-between items-center pt-2 border-t border-outline-variant/10">
              <div>
                <span className="text-xs font-bold text-on-surface block">Auto-Signout Inactivity Timeout</span>
                <span className="text-[10px] text-outline leading-snug block">Sign out the administrator if idle for more than the specified duration</span>
              </div>
              <select 
                value={sessionTimeout}
                onChange={(e) => setSessionTimeout(e.target.value)}
                className="bg-surface-container-low border border-outline-variant/30 text-xs font-semibold text-on-surface rounded-xl px-3 py-2 outline-none w-24 focus:border-secondary-container"
              >
                <option value="15m">15 Mins</option>
                <option value="30m">30 Mins</option>
                <option value="1h">1 Hour</option>
                <option value="never">Never</option>
              </select>
            </div>

            <button 
              type="submit"
              className="bg-primary text-on-primary hover:bg-primary-container font-bold text-xs px-5 py-2.5 rounded-xl cursor-pointer shadow-md mt-4"
            >
              Apply Policies
            </button>
          </form>
        </div>

        {/* Panel 2: Sessions Manager */}
        <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center border-b border-outline-variant/10 pb-2 mb-4">
              <h4 className="text-sm font-headline font-bold text-primary">
                Active Session Logins
              </h4>
              <button 
                onClick={handleTerminateOthers}
                className="text-[10px] font-bold text-error hover:underline cursor-pointer border border-error/20 px-2.5 py-1 rounded-lg"
              >
                Log Out Other Sessions
              </button>
            </div>
            
            <div className="space-y-4">
              {sessions.map((s) => (
                <div key={s.id} className="p-3 bg-surface-container-low border border-outline-variant/10 rounded-xl flex gap-3 items-start">
                  <span className="material-symbols-outlined text-outline mt-0.5">devices</span>
                  <div className="flex-1">
                    <div className="flex justify-between items-center text-xs font-bold text-on-surface">
                      <span>{s.device}</span>
                      <span className="text-[10px] text-outline font-semibold">{s.date}</span>
                    </div>
                    <p className="text-[10px] text-outline font-medium">IP Address: {s.ip} • Region: {s.location}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-surface-container-low p-4 rounded-xl border border-outline-variant/10 text-[9px] text-outline leading-relaxed mt-4 font-semibold uppercase tracking-wider">
            Alert: Terminating other sessions disconnects active dispatch screens logged on with these credentials immediately.
          </div>
        </div>

      </div>

    </div>
  );
}

import React, { useState } from 'react';
import { useToast } from '../components/Toast';

export default function SystemConfig() {
  const [config, setConfig] = useState({
    autoAssign: true,
    cod: true,
    sandbox: false,
    sms: true,
    paystack: true,
    maintenance: false,
    limits: false
  });

  const { addToast } = useToast();

  const handleToggle = (key) => {
    setConfig((prev) => {
      const updated = { ...prev, [key]: !prev[key] };
      addToast(`System setting changed: ${key.toUpperCase()} is now ${updated[key] ? 'ENABLED' : 'DISABLED'}`);
      return updated;
    });
  };

  const handleSaveAll = () => {
    addToast('Global system parameters successfully saved and synchronized across servers.');
  };

  return (
    <div className="space-y-6 animate-toast-in">
      {/* Header Panel */}
      <div className="border-b border-outline-variant/10 pb-4">
        <h3 className="text-xl font-headline font-black text-primary uppercase">Global System Configuration</h3>
        <p className="text-xs text-on-surface-variant">Toggle platform features, payment gateways, sandbox modes, and server states</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Card 1: Operations */}
        <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 shadow-sm space-y-4">
          <h4 className="text-sm font-headline font-bold text-primary border-b border-outline-variant/10 pb-2">
            Operations & Auto-Dispatch
          </h4>
          
          <div className="space-y-4">
            {/* Switch 1 */}
            <div className="flex justify-between items-center">
              <div>
                <span className="text-xs font-bold text-on-surface block">Auto-Assign Courier Matching</span>
                <span className="text-[10px] text-outline leading-snug block">Automatically assign orders to nearest driver using coordinates</span>
              </div>
              <button 
                onClick={() => handleToggle('autoAssign')}
                className={`w-11 h-6 rounded-full transition-all relative cursor-pointer ${config.autoAssign ? 'bg-secondary-container' : 'bg-outline-variant'}`}
              >
                <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all ${config.autoAssign ? 'right-1' : 'left-1'}`} />
              </button>
            </div>

            {/* Switch 2 */}
            <div className="flex justify-between items-center">
              <div>
                <span className="text-xs font-bold text-on-surface block">Enable Cash on Delivery (COD)</span>
                <span className="text-[10px] text-outline leading-snug block">Allow riders to pay in cash upon package delivery</span>
              </div>
              <button 
                onClick={() => handleToggle('cod')}
                className={`w-11 h-6 rounded-full transition-all relative cursor-pointer ${config.cod ? 'bg-secondary-container' : 'bg-outline-variant'}`}
              >
                <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all ${config.cod ? 'right-1' : 'left-1'}`} />
              </button>
            </div>

            {/* Switch 3 */}
            <div className="flex justify-between items-center">
              <div>
                <span className="text-xs font-bold text-on-surface block">Sandbox Testing Mode</span>
                <span className="text-[10px] text-outline leading-snug block">Bypass payment card charges during checkouts</span>
              </div>
              <button 
                onClick={() => handleToggle('sandbox')}
                className={`w-11 h-6 rounded-full transition-all relative cursor-pointer ${config.sandbox ? 'bg-secondary-container' : 'bg-outline-variant'}`}
              >
                <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all ${config.sandbox ? 'right-1' : 'left-1'}`} />
              </button>
            </div>
          </div>
        </div>

        {/* Card 2: Gateways */}
        <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 shadow-sm space-y-4">
          <h4 className="text-sm font-headline font-bold text-primary border-b border-outline-variant/10 pb-2">
            Integrations & API Gateways
          </h4>
          
          <div className="space-y-4">
            {/* Switch 1 */}
            <div className="flex justify-between items-center">
              <div>
                <span className="text-xs font-bold text-on-surface block">Twilio SMS Notification Gateway</span>
                <span className="text-[10px] text-outline leading-snug block">Send automated shipping updates via text messages</span>
              </div>
              <button 
                onClick={() => handleToggle('sms')}
                className={`w-11 h-6 rounded-full transition-all relative cursor-pointer ${config.sms ? 'bg-secondary-container' : 'bg-outline-variant'}`}
              >
                <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all ${config.sms ? 'right-1' : 'left-1'}`} />
              </button>
            </div>

            {/* Switch 2 */}
            <div className="flex justify-between items-center">
              <div>
                <span className="text-xs font-bold text-on-surface block">Paystack Credit Card Gateway</span>
                <span className="text-[10px] text-outline leading-snug block">Activate bank deposits, card payments, and online transfers</span>
              </div>
              <button 
                onClick={() => handleToggle('paystack')}
                className={`w-11 h-6 rounded-full transition-all relative cursor-pointer ${config.paystack ? 'bg-secondary-container' : 'bg-outline-variant'}`}
              >
                <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all ${config.paystack ? 'right-1' : 'left-1'}`} />
              </button>
            </div>

            {/* Switch 3 */}
            <div className="flex justify-between items-center">
              <div>
                <span className="text-xs font-bold text-on-surface block">Platform Guardrail Limits</span>
                <span className="text-[10px] text-outline leading-snug block">Block new customer and driver registration when server load is high</span>
              </div>
              <button 
                onClick={() => handleToggle('limits')}
                className={`w-11 h-6 rounded-full transition-all relative cursor-pointer ${config.limits ? 'bg-secondary-container' : 'bg-outline-variant'}`}
              >
                <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all ${config.limits ? 'right-1' : 'left-1'}`} />
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* Save Button Row */}
      <div className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/10 shadow-sm flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-outline text-2xl">security</span>
          <div>
            <span className="text-xs font-bold text-on-surface block">Global Maintenance Mode</span>
            <span className="text-[10px] text-outline block">Redirect all frontends to a maintenance splash screen</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => handleToggle('maintenance')}
            className={`w-11 h-6 rounded-full transition-all relative cursor-pointer ${config.maintenance ? 'bg-error' : 'bg-outline-variant'}`}
          >
            <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all ${config.maintenance ? 'right-1' : 'left-1'}`} />
          </button>
          <div className="w-[1px] h-8 bg-outline-variant/30"></div>
          <button 
            onClick={handleSaveAll}
            className="bg-primary text-on-primary hover:bg-primary-container text-xs font-bold px-5 py-2.5 rounded-xl cursor-pointer shadow-md"
          >
            Save All Settings
          </button>
        </div>
      </div>

    </div>
  );
}

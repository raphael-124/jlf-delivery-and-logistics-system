import React, { useState } from 'react';
import { useToast } from '../components/Toast';

const INITIAL_ALERTS = [
  { id: 1, text: 'New driver application submitted by Adebayo Adesina.', type: 'approval', date: '2026-07-03 13:40', unread: true },
  { id: 2, text: 'Disputed delivery flagged on Order #JLF-9829: Customer reported cold food.', type: 'dispute', date: '2026-07-03 13:27', unread: true },
  { id: 3, text: 'Daily revenue benchmark reached ₦2M!', type: 'system', date: '2026-07-03 12:00', unread: false },
  { id: 4, text: 'Low battery warning (12%) received from Courier Razaq Shittu.', type: 'system', date: '2026-07-03 10:45', unread: false }
];

export default function Notifications() {
  const [activeTab, setActiveTab] = useState('inbox');
  const [alerts, setAlerts] = useState(INITIAL_ALERTS);
  const [rules, setRules] = useState({
    driverSignup: true,
    orderDispute: true,
    delayedWarning: true,
    lowBattery: false
  });
  const { addToast } = useToast();

  const handleClearAlert = (id) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
    addToast('Alert cleared from log.');
  };

  const handleClearAll = () => {
    setAlerts([]);
    addToast('All system alerts cleared.');
  };

  const handleToggleRule = (key) => {
    setRules((prev) => {
      const updated = { ...prev, [key]: !prev[key] };
      addToast(`Rules updated: Alerts for ${key} are now ${updated[key] ? 'ENABLED' : 'DISABLED'}`);
      return updated;
    });
  };

  return (
    <div className="space-y-6 animate-toast-in">
      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-outline-variant/10 pb-4">
        <div>
          <h3 className="text-xl font-headline font-black text-primary uppercase">Notifications Hub</h3>
          <p className="text-xs text-on-surface-variant">Review hub alarms and customize automated dispatcher alerts</p>
        </div>

        {/* Tab Switch */}
        <div className="flex bg-surface-container-highest p-1 rounded-xl">
          <button 
            onClick={() => setActiveTab('inbox')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              activeTab === 'inbox' ? 'bg-surface-container-lowest text-primary shadow-sm' : 'text-on-surface-variant hover:bg-surface-container-high'
            }`}
          >
            Alert Logs ({alerts.filter(a => a.unread).length})
          </button>
          <button 
            onClick={() => setActiveTab('rules')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              activeTab === 'rules' ? 'bg-surface-container-lowest text-primary shadow-sm' : 'text-on-surface-variant hover:bg-surface-container-high'
            }`}
          >
            Alert Configurations
          </button>
        </div>
      </div>

      {activeTab === 'inbox' ? (
        /* Alerts Inbox list */
        <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 shadow-sm flex flex-col justify-between min-h-[400px]">
          <div>
            <div className="flex justify-between items-center border-b border-outline-variant/10 pb-2 mb-4">
              <h4 className="text-sm font-headline font-bold text-primary">System Warnings</h4>
              {alerts.length > 0 && (
                <button 
                  onClick={handleClearAll}
                  className="text-[10px] font-bold text-error hover:underline cursor-pointer border border-error/20 px-2.5 py-1 rounded-lg"
                >
                  Clear All Alerts
                </button>
              )}
            </div>

            <div className="space-y-4">
              {alerts.length > 0 ? (
                alerts.map((al) => (
                  <div 
                    key={al.id} 
                    className={`p-4 rounded-xl border flex gap-4 items-start transition-all ${
                      al.unread 
                        ? 'bg-primary-container/5 border-secondary-container/30' 
                        : 'bg-surface-container-low border-outline-variant/10'
                    }`}
                  >
                    <span className={`material-symbols-outlined mt-0.5 ${
                      al.type === 'approval' 
                        ? 'text-tertiary-fixed-variant' 
                        : al.type === 'dispute' 
                        ? 'text-error' 
                        : 'text-primary'
                    }`}>
                      {al.type === 'approval' ? 'verified_user' : al.type === 'dispute' ? 'report_problem' : 'info'}
                    </span>
                    
                    <div className="flex-1">
                      <p className="text-xs font-semibold text-on-surface leading-snug">{al.text}</p>
                      <span className="text-[10px] text-outline font-medium">{al.date}</span>
                    </div>

                    <button 
                      onClick={() => handleClearAlert(al.id)}
                      className="text-outline hover:text-primary transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-sm">close</span>
                    </button>
                  </div>
                ))
              ) : (
                <div className="h-44 flex flex-col items-center justify-center text-center text-outline text-xs font-semibold py-10">
                  <span className="material-symbols-outlined text-3xl mb-1 text-outline-variant">notifications_off</span>
                  No unread alerts in inbox.
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* Alerts Rules Config */
        <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 shadow-sm space-y-5 min-h-[400px]">
          <h4 className="text-sm font-headline font-bold text-primary border-b border-outline-variant/10 pb-2">
            Auto-Notification Rules Settings
          </h4>

          <div className="space-y-5 max-w-xl">
            {/* Rule 1 */}
            <div className="flex justify-between items-center">
              <div>
                <span className="text-xs font-bold text-on-surface block">New Driver Signup Alarms</span>
                <span className="text-[10px] text-outline leading-snug block">Receive push notification when a new courier uploads registration papers</span>
              </div>
              <button 
                onClick={() => handleToggleRule('driverSignup')}
                className={`w-11 h-6 rounded-full transition-all relative cursor-pointer ${rules.driverSignup ? 'bg-secondary-container' : 'bg-outline-variant'}`}
              >
                <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all ${rules.driverSignup ? 'right-1' : 'left-1'}`} />
              </button>
            </div>

            {/* Rule 2 */}
            <div className="flex justify-between items-center">
              <div>
                <span className="text-xs font-bold text-on-surface block">Order Dispute Flag Warning</span>
                <span className="text-[10px] text-outline leading-snug block">Fires alerts when order is disputed by customer or courier</span>
              </div>
              <button 
                onClick={() => handleToggleRule('orderDispute')}
                className={`w-11 h-6 rounded-full transition-all relative cursor-pointer ${rules.orderDispute ? 'bg-secondary-container' : 'bg-outline-variant'}`}
              >
                <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all ${rules.orderDispute ? 'right-1' : 'left-1'}`} />
              </button>
            </div>

            {/* Rule 3 */}
            <div className="flex justify-between items-center">
              <div>
                <span className="text-xs font-bold text-on-surface block">High-Risk Delayed Shipment Warning</span>
                <span className="text-[10px] text-outline leading-snug block">Triggers notification when an active order transit delay exceeds 15 minutes</span>
              </div>
              <button 
                onClick={() => handleToggleRule('delayedWarning')}
                className={`w-11 h-6 rounded-full transition-all relative cursor-pointer ${rules.delayedWarning ? 'bg-secondary-container' : 'bg-outline-variant'}`}
              >
                <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all ${rules.delayedWarning ? 'right-1' : 'left-1'}`} />
              </button>
            </div>

            {/* Rule 4 */}
            <div className="flex justify-between items-center">
              <div>
                <span className="text-xs font-bold text-on-surface block">Courier Low Battery Warns</span>
                <span className="text-[10px] text-outline leading-snug block">Show alert when active courier terminal battery falls below 15%</span>
              </div>
              <button 
                onClick={() => handleToggleRule('lowBattery')}
                className={`w-11 h-6 rounded-full transition-all relative cursor-pointer ${rules.lowBattery ? 'bg-secondary-container' : 'bg-outline-variant'}`}
              >
                <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all ${rules.lowBattery ? 'right-1' : 'left-1'}`} />
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

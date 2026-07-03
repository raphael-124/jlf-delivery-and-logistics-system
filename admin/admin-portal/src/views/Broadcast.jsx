import React, { useState } from 'react';
import { useToast } from '../components/Toast';

const INITIAL_HISTORY = [
  { id: 'BC-501', title: 'Severe Rainstorm Warning', target: 'Drivers Only', sector: 'Osogbo Sector', date: '2026-07-02 14:30', reads: '94%' },
  { id: 'BC-502', title: '50% Weekend Delivery Blast', target: 'Riders Only', sector: 'All Sectors', date: '2026-06-30 08:00', reads: '42%' }
];

export default function Broadcast() {
  const [history, setHistory] = useState(INITIAL_HISTORY);
  
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [target, setTarget] = useState('Both');
  const [sector, setSector] = useState('All Sectors');

  const { addToast } = useToast();

  const handleSend = (e) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;

    const newBroadcast = {
      id: `BC-${Date.now().toString().slice(-3)}`,
      title,
      target: target === 'Both' ? 'Riders & Drivers' : target === 'Drivers' ? 'Drivers Only' : 'Riders Only',
      sector,
      date: new Date().toISOString().replace('T', ' ').slice(0, 16),
      reads: '100%'
    };

    setHistory((prev) => [newBroadcast, ...prev]);
    addToast(`Push Notification Broadcast fired successfully to ${newBroadcast.target}!`);
    
    setTitle('');
    setBody('');
  };

  return (
    <div className="space-y-6 animate-toast-in">
      {/* Header Panel */}
      <div className="border-b border-outline-variant/10 pb-4">
        <h3 className="text-xl font-headline font-black text-primary uppercase">Push Broadcast Dispatch</h3>
        <p className="text-xs text-on-surface-variant">Send mass notifications or targeted emergency warnings to riders and driver applications</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        
        {/* Left Column: Form */}
        <div className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/10 shadow-sm h-fit">
          <h4 className="text-sm font-headline font-bold text-primary mb-4">New Broadcast Alert</h4>
          
          <form onSubmit={handleSend} className="space-y-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-outline uppercase tracking-wider">Alert Headline Title</label>
              <input 
                type="text" 
                placeholder="e.g. Flash Flood on Bridge Road"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-2.5 text-xs text-on-surface outline-none focus:border-secondary-container"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-outline uppercase tracking-wider">Message Description Body</label>
              <textarea 
                placeholder="e.g. Please avoid Oke-Fia bridge routes due to heavy rainfall and flood blocks..."
                value={body}
                onChange={(e) => setBody(e.target.value)}
                required
                className="w-full h-24 bg-surface-container-low border border-outline-variant/30 rounded-xl p-3 text-xs text-on-surface outline-none focus:border-secondary-container"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-outline uppercase tracking-wider">Target App Audience</label>
                <select 
                  value={target}
                  onChange={(e) => setTarget(e.target.value)}
                  className="bg-surface-container-low border border-outline-variant/30 text-xs font-semibold text-on-surface rounded-xl px-3 py-2 outline-none w-full"
                >
                  <option value="Both">Both Apps</option>
                  <option value="Drivers">Drivers Only</option>
                  <option value="Riders">Riders Only</option>
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-outline uppercase tracking-wider">Target Sector Area</label>
                <select 
                  value={sector}
                  onChange={(e) => setSector(e.target.value)}
                  className="bg-surface-container-low border border-outline-variant/30 text-xs font-semibold text-on-surface rounded-xl px-3 py-2 outline-none w-full"
                >
                  <option value="All Sectors">All Sectors</option>
                  <option value="Osogbo Sector">Osogbo Sector</option>
                  <option value="Ede Sector">Ede Sector</option>
                  <option value="Ikirun Sector">Ikirun Sector</option>
                </select>
              </div>
            </div>

            <button 
              type="submit"
              className="w-full bg-secondary-container hover:bg-secondary text-on-secondary-container font-bold text-xs py-3 rounded-xl transition-all cursor-pointer shadow-md shadow-secondary-container/20 mt-2 flex items-center justify-center gap-1.5"
            >
              <span className="material-symbols-outlined text-sm">campaign</span>
              Broadcast Push Alert
            </button>
          </form>
        </div>

        {/* Right Column: History */}
        <div className="lg:col-span-2 bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/10 shadow-sm flex flex-col justify-between">
          <div className="mb-4">
            <h4 className="text-sm font-headline font-bold text-primary font-bold">Broadcast Dispatch Logs</h4>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-high border-b border-outline-variant/15 text-[10px] font-bold text-outline uppercase tracking-wider">
                  <th className="p-3">Alert ID</th>
                  <th className="p-3">Headline Title</th>
                  <th className="p-3">Target Audience</th>
                  <th className="p-3">Sector Area</th>
                  <th className="p-3">Fired Date</th>
                  <th className="p-3">Receipt Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/10 text-xs">
                {history.map((item) => (
                  <tr key={item.id} className="hover:bg-surface-container-low transition-colors">
                    <td className="p-3 font-black text-primary">{item.id}</td>
                    <td className="p-3 font-semibold text-on-surface">{item.title}</td>
                    <td className="p-3 text-on-surface-variant font-semibold">{item.target}</td>
                    <td className="p-3 text-outline font-semibold">{item.sector}</td>
                    <td className="p-3 text-outline font-semibold">{item.date}</td>
                    <td className="p-3 font-black text-tertiary-fixed-variant">{item.reads}</td>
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

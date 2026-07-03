import React, { useState } from 'react';
import { useToast } from '../components/Toast';

const INITIAL_ZONES = [
  { id: 'ZN-1', name: 'Oja-Oba Market Central', baseFare: 500, perKm: 150, waitFee: 20, surge: 1.2, status: 'Active' },
  { id: 'ZN-2', name: 'Oke-Fia Sector', baseFare: 450, perKm: 120, waitFee: 15, surge: 1.0, status: 'Active' },
  { id: 'ZN-3', name: 'Osogbo GRA Exclusive', baseFare: 800, perKm: 200, waitFee: 30, surge: 1.0, status: 'Active' },
  { id: 'ZN-4', name: 'Aregbe Layout Bounds', baseFare: 400, perKm: 100, waitFee: 15, surge: 1.0, status: 'Active' }
];

export default function PricingZones() {
  const [zones, setZones] = useState(INITIAL_ZONES);
  const [selectedZone, setSelectedZone] = useState(null);
  
  // Form fields
  const [baseFare, setBaseFare] = useState(0);
  const [perKm, setPerKm] = useState(0);
  const [waitFee, setWaitFee] = useState(0);
  const [surge, setSurge] = useState(1.0);

  const { addToast } = useToast();

  const handleSelectZone = (zone) => {
    setSelectedZone(zone);
    setBaseFare(zone.baseFare);
    setPerKm(zone.perKm);
    setWaitFee(zone.waitFee);
    setSurge(zone.surge);
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    if (!selectedZone) return;

    setZones((prev) => 
      prev.map((z) => z.id === selectedZone.id ? { ...z, baseFare, perKm, waitFee, surge } : z)
    );
    addToast(`Tariff rules updated for ${selectedZone.name}!`);
    setSelectedZone(null);
  };

  return (
    <div className="space-y-6 animate-toast-in h-full flex flex-col">
      {/* Header Panel */}
      <div className="border-b border-outline-variant/10 pb-4">
        <h3 className="text-xl font-headline font-black text-primary uppercase">Surge & Tariff Zones</h3>
        <p className="text-xs text-on-surface-variant">Configure standard base delivery rates, distance increments, and surge pricing factors</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch flex-1">
        
        {/* Left Column: Active Zones */}
        <div className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/10 shadow-sm flex flex-col h-[480px]">
          <div className="mb-4">
            <h4 className="text-sm font-headline font-bold text-primary font-bold">Active Tariffs</h4>
            <p className="text-[10px] text-on-surface-variant font-medium">Click a zone to modify fare rules</p>
          </div>

          <div className="flex-1 overflow-y-auto no-scrollbar space-y-3">
            {zones.map((zone) => (
              <div 
                key={zone.id}
                onClick={() => handleSelectZone(zone)}
                className={`p-4 rounded-xl border transition-all cursor-pointer ${
                  selectedZone?.id === zone.id 
                    ? 'bg-primary-container/10 border-secondary-container shadow-md' 
                    : 'bg-surface-container-low border-outline-variant/20 hover:border-outline'
                }`}
              >
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-[10px] font-bold text-primary">{zone.id}</span>
                  <span className="text-[10px] font-extrabold text-secondary-container">Surge: {zone.surge}x</span>
                </div>
                <h5 className="text-xs font-bold text-on-surface leading-tight">{zone.name}</h5>
                <div className="grid grid-cols-3 gap-1 pt-2 border-t border-outline-variant/15 text-[9px] font-bold text-outline mt-2">
                  <div>
                    <span className="block text-[7px] text-outline font-medium uppercase">Base</span>
                    <span>₦{zone.baseFare}</span>
                  </div>
                  <div>
                    <span className="block text-[7px] text-outline font-medium uppercase">Per Km</span>
                    <span>₦{zone.perKm}</span>
                  </div>
                  <div>
                    <span className="block text-[7px] text-outline font-medium uppercase">Wait Min</span>
                    <span>₦{zone.waitFee}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Center/Right: Fare rules editor */}
        <div className="lg:col-span-2 bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/10 shadow-sm flex flex-col justify-between h-[480px]">
          {selectedZone ? (
            <form onSubmit={handleUpdate} className="flex flex-col h-full justify-between">
              <div>
                <h4 className="text-sm font-headline font-bold text-primary mb-1">Edit Tariff Structure</h4>
                <p className="text-xs text-on-surface-variant mb-6">Zone: {selectedZone.name} ({selectedZone.id})</p>

                <div className="grid grid-cols-2 gap-4">
                  {/* Field 1 */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-outline uppercase tracking-wider">Base Fare (₦)</label>
                    <input 
                      type="number" 
                      value={baseFare}
                      onChange={(e) => setBaseFare(Number(e.target.value))}
                      className="bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-2.5 text-xs text-on-surface outline-none focus:border-secondary-container"
                    />
                  </div>

                  {/* Field 2 */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-outline uppercase tracking-wider">Per Kilometer rate (₦)</label>
                    <input 
                      type="number" 
                      value={perKm}
                      onChange={(e) => setPerKm(Number(e.target.value))}
                      className="bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-2.5 text-xs text-on-surface outline-none focus:border-secondary-container"
                    />
                  </div>

                  {/* Field 3 */}
                  <div className="flex flex-col gap-1.5 mt-2">
                    <label className="text-[10px] font-bold text-outline uppercase tracking-wider">Wait Time fee (₦/min)</label>
                    <input 
                      type="number" 
                      value={waitFee}
                      onChange={(e) => setWaitFee(Number(e.target.value))}
                      className="bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-2.5 text-xs text-on-surface outline-none focus:border-secondary-container"
                    />
                  </div>

                  {/* Field 4 */}
                  <div className="flex flex-col gap-1.5 mt-2">
                    <label className="text-[10px] font-bold text-outline uppercase tracking-wider">Surge Demand Multiplier (x)</label>
                    <input 
                      type="number" 
                      step="0.1"
                      value={surge}
                      onChange={(e) => setSurge(Number(e.target.value))}
                      className="bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-2.5 text-xs text-on-surface outline-none focus:border-secondary-container"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-outline-variant/10 flex justify-end gap-3">
                <button 
                  type="button"
                  onClick={() => setSelectedZone(null)}
                  className="border border-outline-variant hover:bg-surface-container-low text-primary font-bold text-xs px-4 py-2.5 rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="bg-secondary-container hover:bg-secondary text-on-secondary-container font-bold text-xs px-5 py-2.5 rounded-xl cursor-pointer shadow-md shadow-secondary-container/20"
                >
                  Save Tariff Policy
                </button>
              </div>
            </form>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center text-outline py-20">
              <span className="material-symbols-outlined text-4xl mb-2 text-outline-variant">price_change</span>
              <p className="text-xs font-semibold">Select a tariff zone to update base charges or surge multipliers</p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}

import React, { useState } from 'react';
import { useToast } from '../components/Toast';

const INITIAL_SECTORS = [
  { id: 'SEC-101', name: 'Osogbo Central Sector', lat: 7.7827, lng: 4.5613, radius: 5000, status: 'Active' },
  { id: 'SEC-102', name: 'Ede Transit Sector', lat: 7.7340, lng: 4.4340, radius: 4000, status: 'Active' },
  { id: 'SEC-103', name: 'Ikirun North Sector', lat: 7.9150, lng: 4.6720, radius: 3000, status: 'Inactive' }
];

export default function ServiceAreas() {
  const [sectors, setSectors] = useState(INITIAL_SECTORS);
  const [selectedSector, setSelectedSector] = useState(null);
  
  const [name, setName] = useState('');
  const [lat, setLat] = useState(7.7);
  const [lng, setLng] = useState(4.5);
  const [radius, setRadius] = useState(3000);

  const { addToast } = useToast();

  const handleSelect = (sec) => {
    setSelectedSector(sec);
    setName(sec.name);
    setLat(sec.lat);
    setLng(sec.lng);
    setRadius(sec.radius);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!selectedSector) return;

    setSectors((prev) => 
      prev.map((s) => s.id === selectedSector.id ? { ...s, name, lat, lng, radius } : s)
    );
    addToast(`Sector coverage area rules updated for ${name}!`);
    setSelectedSector(null);
  };

  const handleToggleStatus = (id, currentStatus) => {
    const nextStatus = currentStatus === 'Active' ? 'Inactive' : 'Active';
    setSectors((prev) => 
      prev.map((s) => s.id === id ? { ...s, status: nextStatus } : s)
    );
    addToast(`Sector ${id} is now ${nextStatus}.`);
  };

  return (
    <div className="space-y-6 animate-toast-in h-full flex flex-col">
      {/* Header Panel */}
      <div className="border-b border-outline-variant/10 pb-4">
        <h3 className="text-xl font-headline font-black text-primary uppercase">Logistics Boundaries</h3>
        <p className="text-xs text-on-surface-variant">Manage local sector hubs, GPS anchor coordinates, and radius coverage thresholds</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch flex-1">
        
        {/* Left Column: Sector lists */}
        <div className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/10 shadow-sm flex flex-col h-[480px]">
          <div className="mb-4">
            <h4 className="text-sm font-headline font-bold text-primary font-bold">Operational Sectors</h4>
            <p className="text-[10px] text-on-surface-variant">Select a sector to update boundary details</p>
          </div>

          <div className="flex-1 overflow-y-auto no-scrollbar space-y-3">
            {sectors.map((sec) => (
              <div 
                key={sec.id}
                onClick={() => handleSelect(sec)}
                className={`p-4 rounded-xl border transition-all cursor-pointer ${
                  selectedSector?.id === sec.id 
                    ? 'bg-primary-container/10 border-secondary-container shadow-md' 
                    : 'bg-surface-container-low border-outline-variant/20 hover:border-outline'
                }`}
              >
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[10px] font-bold text-primary">{sec.id}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggleStatus(sec.id, sec.status);
                    }}
                    className={`text-[8px] font-black uppercase px-2 py-0.5 rounded-full ${
                      sec.status === 'Active' ? 'bg-tertiary-fixed-dim/20 text-on-tertiary-fixed-variant' : 'bg-error-container/20 text-error'
                    }`}
                  >
                    {sec.status}
                  </button>
                </div>
                <h5 className="text-xs font-bold text-on-surface leading-tight">{sec.name}</h5>
                <p className="text-[9px] text-outline font-semibold mt-1.5">Anchor: {sec.lat}, {sec.lng} • Limit: {(sec.radius / 1000).toFixed(1)} km</p>
              </div>
            ))}
          </div>
        </div>

        {/* Center/Right: Edit Sector */}
        <div className="lg:col-span-2 bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/10 shadow-sm flex flex-col justify-between h-[480px]">
          {selectedSector ? (
            <form onSubmit={handleSave} className="flex flex-col h-full justify-between">
              <div>
                <h4 className="text-sm font-headline font-bold text-primary mb-1">Update Service Bounds</h4>
                <p className="text-xs text-on-surface-variant mb-6">Editing: {selectedSector.name} ({selectedSector.id})</p>

                <div className="space-y-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-outline uppercase tracking-wider">Sector Label Name</label>
                    <input 
                      type="text" 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-2.5 text-xs text-on-surface outline-none focus:border-secondary-container"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-outline uppercase tracking-wider">Anchor Lat</label>
                      <input 
                        type="number" 
                        step="0.0001"
                        value={lat}
                        onChange={(e) => setLat(Number(e.target.value))}
                        className="bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-2.5 text-xs text-on-surface outline-none focus:border-secondary-container"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-outline uppercase tracking-wider">Anchor Lng</label>
                      <input 
                        type="number" 
                        step="0.0001"
                        value={lng}
                        onChange={(e) => setLng(Number(e.target.value))}
                        className="bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-2.5 text-xs text-on-surface outline-none focus:border-secondary-container"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-outline uppercase tracking-wider">Radius (meters)</label>
                      <input 
                        type="number" 
                        value={radius}
                        onChange={(e) => setRadius(Number(e.target.value))}
                        className="bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-2.5 text-xs text-on-surface outline-none focus:border-secondary-container"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-outline-variant/10 flex justify-end gap-3">
                <button 
                  type="button"
                  onClick={() => setSelectedSector(null)}
                  className="border border-outline-variant hover:bg-surface-container-low text-primary font-bold text-xs px-4 py-2.5 rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="bg-secondary-container hover:bg-secondary text-on-secondary-container font-bold text-xs px-5 py-2.5 rounded-xl cursor-pointer shadow-md"
                >
                  Save Sector Bounds
                </button>
              </div>
            </form>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center text-outline py-20">
              <span className="material-symbols-outlined text-4xl mb-2 text-outline-variant">map</span>
              <p className="text-xs font-semibold">Select an operational sector to configure GPS anchor targets or radius bounds</p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}

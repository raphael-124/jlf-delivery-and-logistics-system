import React, { useState } from 'react';
import MapComponent from '../components/MapComponent';

const TRACKED_DRIVERS = [
  { id: 'D1', name: 'Kabiru Alabi', vehicle: 'Motorcycle', status: 'active', speed: '32 km/h', battery: '85%', coords: [7.7850, 4.5680], phone: '+234 803 111 2222' },
  { id: 'D2', name: 'John Oye', vehicle: 'Car', status: 'idle', speed: '0 km/h', battery: '92%', coords: [7.7780, 4.5520], phone: '+234 812 333 4444' },
  { id: 'D3', name: 'Tunde Bakare', vehicle: 'Van', status: 'active', speed: '45 km/h', battery: '60%', coords: [7.7910, 4.5610], phone: '+234 809 555 6666' },
  { id: 'D4', name: 'Razaq Shittu', vehicle: 'Motorcycle', status: 'offline', speed: '--', battery: '12%', coords: [7.7690, 4.5490], phone: '+234 701 777 8888' }
];

export default function FleetTracking() {
  const [drivers, setDrivers] = useState(TRACKED_DRIVERS);
  const [vehicleFilter, setVehicleFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [focusedCoords, setFocusedCoords] = useState(null);

  const filteredDrivers = drivers.filter((d) => {
    const matchesVehicle = vehicleFilter === 'All' || d.vehicle === vehicleFilter;
    const matchesStatus = statusFilter === 'All' || d.status === statusFilter;
    return matchesVehicle && matchesStatus;
  });

  return (
    <div className="relative h-[650px] w-full bg-surface rounded-2xl overflow-hidden border border-outline-variant/10 shadow-lg flex flex-col md:flex-row animate-toast-in">
      
      {/* Sidebar: Driver telemetry logs */}
      <div className="w-full md:w-80 bg-surface-container-lowest border-r border-outline-variant/10 flex flex-col h-full z-20">
        <div className="p-4 border-b border-outline-variant/10">
          <h4 className="text-sm font-headline font-bold text-primary">Fleet Telemetry Log</h4>
          <p className="text-[10px] text-on-surface-variant font-medium">Telemetry status updates for active vehicles</p>
        </div>

        {/* Filters */}
        <div className="p-4 bg-surface-container-low border-b border-outline-variant/10 space-y-3">
          <div className="flex gap-2">
            <select 
              value={vehicleFilter}
              onChange={(e) => setVehicleFilter(e.target.value)}
              className="bg-surface-container-lowest border border-outline-variant/30 text-[10px] font-bold rounded-lg px-2.5 py-2 w-full outline-none"
            >
              <option value="All">All Vehicles</option>
              <option value="Motorcycle">Motorcycles</option>
              <option value="Car">Cars</option>
              <option value="Van">Vans</option>
            </select>

            <select 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-surface-container-lowest border border-outline-variant/30 text-[10px] font-bold rounded-lg px-2.5 py-2 w-full outline-none"
            >
              <option value="All">All Status</option>
              <option value="active">Active</option>
              <option value="idle">Idle</option>
              <option value="offline">Offline</option>
            </select>
          </div>
        </div>

        {/* Telemetry Roster */}
        <div className="flex-1 overflow-y-auto no-scrollbar p-3 space-y-2">
          {filteredDrivers.map((drv) => (
            <div 
              key={drv.id}
              onClick={() => {
                if (drv.coords) setFocusedCoords(drv.coords);
              }}
              className="p-3 bg-surface-container-low hover:bg-surface-container-high border border-outline-variant/15 rounded-xl transition-all cursor-pointer flex flex-col gap-2"
            >
              <div className="flex justify-between items-center">
                <div>
                  <h5 className="text-xs font-bold text-on-surface leading-none">{drv.name}</h5>
                  <span className="text-[9px] text-outline font-semibold uppercase tracking-wide mt-0.5 inline-block">{drv.vehicle}</span>
                </div>
                <span className={`px-2 py-0.5 rounded-full text-[8px] font-black uppercase ${
                  drv.status === 'active' 
                    ? 'bg-secondary-container/20 text-secondary' 
                    : drv.status === 'idle'
                    ? 'bg-primary-container/20 text-primary'
                    : 'bg-outline-variant/20 text-outline'
                }`}>
                  {drv.status}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-1 pt-2 border-t border-outline-variant/10 text-[9px] font-bold text-on-surface-variant">
                <div>
                  <span className="text-[7px] text-outline block uppercase tracking-wider">Speed</span>
                  <span>{drv.speed}</span>
                </div>
                <div>
                  <span className="text-[7px] text-outline block uppercase tracking-wider">Battery</span>
                  <span>{drv.battery}</span>
                </div>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    alert(`Calling driver ${drv.name} at ${drv.phone}...`);
                  }}
                  className="bg-primary-container text-on-primary-container text-[8px] font-black rounded-lg py-1 px-1.5 hover:scale-95 transition-all text-center flex items-center justify-center"
                >
                  CALL
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Map Canvas */}
      <div className="flex-1 h-[400px] md:h-full relative">
        {/* Floating Telemetry Stats Overlay */}
        <div className="absolute top-4 left-4 z-30 bg-surface-container-lowest/80 backdrop-blur-md px-4 py-3 rounded-2xl shadow-xl border border-outline-variant/10 hidden sm:block">
          <h5 className="text-[10px] font-bold text-outline uppercase tracking-wider mb-2">Live Diagnostics</h5>
          <div className="flex items-center gap-4">
            <div>
              <span className="text-lg font-headline font-black text-primary">86%</span>
              <span className="text-[8px] text-outline font-semibold block uppercase tracking-wider">Utilization</span>
            </div>
            <div className="w-[1px] h-6 bg-outline-variant/30"></div>
            <div>
              <span className="text-lg font-headline font-black text-primary">32m</span>
              <span className="text-[8px] text-outline font-semibold block uppercase tracking-wider">Avg. Time</span>
            </div>
          </div>
        </div>

        <MapComponent drivers={filteredDrivers} showHub={true} focusCoords={focusedCoords} />
      </div>

    </div>
  );
}

import React, { useState } from 'react';
import { useToast } from '../components/Toast';

const INITIAL_DRIVERS = [
  { id: 'DRV-101', name: 'Kabiru Alabi', vehicle: 'Motorcycle (Bajaj Pulsar)', license: 'OS-839-A1', status: 'Active', trips: 342, rating: 4.8, phone: '+234 803 111 2222' },
  { id: 'DRV-102', name: 'John Oye', vehicle: 'Car (Toyota Corolla)', license: 'LA-920-XY', status: 'Active', trips: 184, rating: 4.5, phone: '+234 812 333 4444' },
  { id: 'DRV-103', name: 'Tunde Bakare', vehicle: 'Van (Suzuki Super Carry)', license: 'OS-104-B3', status: 'Suspended', trips: 512, rating: 4.9, phone: '+234 809 555 6666' },
  { id: 'DRV-104', name: 'Razaq Shittu', vehicle: 'Motorcycle (Jincheng)', license: 'OS-419-M2', status: 'Offline', trips: 56, rating: 4.2, phone: '+234 701 777 8888' }
];

export default function DriversManagement() {
  const [drivers, setDrivers] = useState(INITIAL_DRIVERS);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const { addToast } = useToast();

  const handleToggleStatus = (id, currentStatus) => {
    const nextStatus = currentStatus === 'Active' ? 'Suspended' : 'Active';
    setDrivers((prev) => 
      prev.map((drv) => drv.id === id ? { ...drv, status: nextStatus } : drv)
    );
    addToast(`Driver status updated: ${id} is now ${nextStatus}`, nextStatus === 'Active' ? 'success' : 'warning');
  };

  const filtered = drivers.filter((drv) => {
    const matchesSearch = 
      drv.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      drv.vehicle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      drv.id.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'All' || drv.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 animate-toast-in">
      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-outline-variant/10 pb-4">
        <div>
          <h3 className="text-xl font-headline font-black text-primary uppercase">Drivers Directory</h3>
          <p className="text-xs text-on-surface-variant">View driver rosters, rating telemetry, trip volumes, and account actions</p>
        </div>
      </div>

      {/* Filters and Controls */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/10 shadow-sm">
        <div className="flex bg-surface-container-low rounded-xl px-4 py-2 items-center gap-2 w-full md:w-80">
          <span className="material-symbols-outlined text-outline">search</span>
          <input 
            className="bg-transparent border-none outline-none text-xs text-on-surface w-full"
            placeholder="Search by ID, name, vehicle..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-2 self-start md:self-auto w-full md:w-auto">
          <span className="text-xs font-bold text-on-surface-variant whitespace-nowrap">Filter Status:</span>
          <select 
            className="bg-surface-container-low border border-outline-variant/30 text-xs font-semibold text-on-surface rounded-xl px-3 py-2 outline-none w-full md:w-44 focus:border-secondary-container"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Suspended">Suspended</option>
            <option value="Offline">Offline</option>
          </select>
        </div>
      </div>

      {/* Table grid */}
      <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/10 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-high border-b border-outline-variant/15 text-[10px] font-bold text-outline uppercase tracking-wider">
                <th className="p-4">Driver ID</th>
                <th className="p-4">Name</th>
                <th className="p-4">Vehicle Details</th>
                <th className="p-4">Contact Phone</th>
                <th className="p-4">Total Trips</th>
                <th className="p-4">Avg. Rating</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/10 text-xs">
              {filtered.length > 0 ? (
                filtered.map((drv) => (
                  <tr key={drv.id} className="hover:bg-surface-container-low transition-colors">
                    <td className="p-4 font-black text-primary">{drv.id}</td>
                    <td className="p-4 font-semibold text-on-surface">{drv.name}</td>
                    <td className="p-4 text-on-surface-variant font-medium">
                      <p>{drv.vehicle}</p>
                      <span className="text-[10px] text-outline font-bold">Plate: {drv.license}</span>
                    </td>
                    <td className="p-4 font-semibold text-on-surface">{drv.phone}</td>
                    <td className="p-4 font-black text-primary">{drv.trips}</td>
                    <td className="p-4 text-secondary-container font-black flex items-center gap-0.5 mt-2">
                      <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                      {drv.rating.toFixed(1)}
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        drv.status === 'Active' 
                          ? 'bg-tertiary-fixed-dim/20 text-on-tertiary-fixed-variant' 
                          : drv.status === 'Suspended'
                          ? 'bg-error-container/20 text-error'
                          : 'bg-outline-variant/20 text-outline'
                      }`}>
                        {drv.status}
                      </span>
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <button 
                        onClick={() => handleToggleStatus(drv.id, drv.status)}
                        className={`text-[10px] font-bold px-3 py-1.5 rounded-xl cursor-pointer transition-all ${
                          drv.status === 'Active'
                            ? 'bg-error-container/10 text-error hover:bg-error hover:text-white'
                            : 'bg-primary-container/10 text-primary hover:bg-primary hover:text-white'
                        }`}
                      >
                        {drv.status === 'Active' ? 'Suspend' : 'Activate'}
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="p-8 text-center text-outline font-medium">No matching drivers found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

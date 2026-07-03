import React from 'react';
import MapComponent from '../components/MapComponent';

// Simulated coordinates near Osogbo
const SIMULATED_DRIVERS = [
  { id: 'D1', name: 'Kabiru Alabi', vehicle: 'Bajaj Pulsar (Motorcycle)', status: 'active', coords: [7.7850, 4.5680] },
  { id: 'D2', name: 'John Oye', vehicle: 'Toyota Corolla (Sedan)', status: 'idle', coords: [7.7780, 4.5520] },
  { id: 'D3', name: 'Tunde Bakare', vehicle: 'Suzuki Super Carry (Mini Van)', status: 'active', coords: [7.7910, 4.5610] }
];

const RECENT_SHIPMENTS = [
  { id: 'JLF-9829', customer: 'Bose Fadip', store: 'Chicken Republic Oke-Fia', driver: 'Kabiru Alabi', amount: '₦5,200', status: 'In Transit', progress: 75 },
  { id: 'JLF-9830', customer: 'Dotun Cole', store: 'Shoprite Osogbo Mall', driver: 'Tunde Bakare', amount: '₦12,400', status: 'At Pickup', progress: 40 },
  { id: 'JLF-9831', customer: 'Halima S.', store: 'Item 7 Restaurant', driver: 'Pending Assign', amount: '₦3,850', status: 'Unassigned', progress: 10 }
];

export default function Overview({ onViewChange }) {
  return (
    <div className="space-y-8 animate-toast-in">
      
      {/* Bento Grid Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Metric 1 */}
        <div 
          onClick={() => onViewChange('orders')}
          className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer border-b-4 border-b-secondary-container"
        >
          <div className="flex justify-between items-start mb-4">
            <span className="material-symbols-outlined text-secondary-container p-2.5 bg-secondary-fixed rounded-xl">payments</span>
            <span className="text-on-tertiary-fixed-variant text-xs font-bold bg-tertiary-fixed-dim/20 px-2.5 py-1 rounded-full flex items-center gap-1">
              +14.2% <span className="material-symbols-outlined text-xs">trending_up</span>
            </span>
          </div>
          <p className="text-on-surface-variant text-xs font-bold uppercase tracking-widest mb-1.5">Today's Revenue</p>
          <h3 className="text-2xl font-headline font-black text-primary">₦642,800</h3>
        </div>

        {/* Metric 2 */}
        <div 
          onClick={() => onViewChange('orders')}
          className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer"
        >
          <div className="flex justify-between items-start mb-4">
            <span className="material-symbols-outlined text-primary p-2.5 bg-primary-fixed rounded-xl">local_shipping</span>
            <span className="text-on-tertiary-fixed-variant text-xs font-bold bg-tertiary-fixed-dim/20 px-2.5 py-1 rounded-full flex items-center gap-1">
              +8.5% <span className="material-symbols-outlined text-xs">trending_up</span>
            </span>
          </div>
          <p className="text-on-surface-variant text-xs font-bold uppercase tracking-widest mb-1.5">Active Shipments</p>
          <h3 className="text-2xl font-headline font-black text-primary">18 Active</h3>
        </div>

        {/* Metric 3 */}
        <div 
          onClick={() => onViewChange('approvals')}
          className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer"
        >
          <div className="flex justify-between items-start mb-4">
            <span className="material-symbols-outlined text-primary p-2.5 bg-primary-fixed rounded-xl">verified_user</span>
            <span className="text-secondary-container text-xs font-bold bg-secondary-fixed px-2.5 py-1 rounded-full">
              4 Pending
            </span>
          </div>
          <p className="text-on-surface-variant text-xs font-bold uppercase tracking-widest mb-1.5">Driver Applications</p>
          <h3 className="text-2xl font-headline font-black text-primary">12 Approved</h3>
        </div>

        {/* Metric 4 */}
        <div 
          onClick={() => onViewChange('issues')}
          className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer"
        >
          <div className="flex justify-between items-start mb-4">
            <span className="material-symbols-outlined text-error p-2.5 bg-error-container rounded-xl">report_problem</span>
            <span className="text-error text-xs font-bold bg-error-container/40 px-2.5 py-1 rounded-full">
              2 High Risk
            </span>
          </div>
          <p className="text-on-surface-variant text-xs font-bold uppercase tracking-widest mb-1.5">Unresolved Issues</p>
          <h3 className="text-2xl font-headline font-black text-primary">3 Flagged</h3>
        </div>

      </div>

      {/* Main Panel Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Columns: Live Shipments Track */}
        <div className="lg:col-span-2 bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-center mb-6 border-b border-outline-variant/10 pb-4">
            <div>
              <h4 className="text-lg font-headline font-bold text-primary">Active Fleet Log</h4>
              <p className="text-xs text-on-surface-variant">Real-time status updates for JLF Osogbo</p>
            </div>
            <button 
              onClick={() => onViewChange('orders')}
              className="text-xs font-bold text-secondary-container hover:underline cursor-pointer flex items-center gap-1"
            >
              View all orders
              <span className="material-symbols-outlined text-xs">arrow_forward</span>
            </button>
          </div>

          <div className="space-y-6">
            {RECENT_SHIPMENTS.map((ship) => (
              <div key={ship.id} className="p-4 bg-surface-container-low rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-primary">{ship.id}</span>
                    <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-primary-container/10 text-primary">
                      {ship.status}
                    </span>
                  </div>
                  <p className="text-xs text-on-surface font-semibold">{ship.customer}</p>
                  <p className="text-[10px] text-outline font-medium">{ship.store}</p>
                </div>

                <div className="flex-1 md:max-w-xs space-y-1.5">
                  <div className="flex justify-between text-[10px] font-bold text-on-surface-variant">
                    <span>Delivery Progress</span>
                    <span>{ship.progress}%</span>
                  </div>
                  <div className="w-full h-2 bg-surface-container-high rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-secondary-container rounded-full transition-all duration-500" 
                      style={{ width: `${ship.progress}%` }}
                    />
                  </div>
                  <p className="text-[10px] text-outline font-semibold">Courier: {ship.driver}</p>
                </div>

                <div className="text-right">
                  <p className="text-xs font-black text-primary">{ship.amount}</p>
                  <button 
                    onClick={() => onViewChange('dispatch')}
                    className="text-[10px] text-secondary-container hover:underline font-bold mt-1 cursor-pointer"
                  >
                    Manage dispatch
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right 1 Column: Hub Mini-Map & Actions */}
        <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 shadow-sm flex flex-col justify-between h-[450px]">
          <div className="mb-4">
            <h4 className="text-lg font-headline font-bold text-primary">Regional Map</h4>
            <p className="text-xs text-on-surface-variant">Live position of active hub couriers</p>
          </div>
          
          <div className="flex-1 rounded-xl overflow-hidden shadow-inner border border-outline-variant/20 relative">
            <MapComponent drivers={SIMULATED_DRIVERS} showHub={true} />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <button 
              onClick={() => onViewChange('fleet')}
              className="flex items-center justify-center gap-1.5 py-3 border border-outline-variant/30 rounded-xl text-xs font-bold text-primary hover:bg-surface-container-low transition-all cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm">explore</span>
              Full Map
            </button>
            <button 
              onClick={() => onViewChange('dispatch')}
              className="flex items-center justify-center gap-1.5 py-3 bg-secondary-container text-on-secondary-container rounded-xl text-xs font-bold hover:bg-secondary transition-all cursor-pointer shadow-md shadow-secondary-container/20"
            >
              <span className="material-symbols-outlined text-sm">hail</span>
              Dispatch Hub
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}

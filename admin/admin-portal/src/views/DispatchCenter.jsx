import React, { useState } from 'react';
import MapComponent from '../components/MapComponent';
import { useToast } from '../components/Toast';

// Unassigned order points
const UNASSIGNED_ORDERS = [
  { id: 'JLF-9831', store: 'Item 7 Restaurant', customer: 'Halima S.', locationName: 'Oke-Fia Road', coords: [7.7880, 4.5580], amount: '₦3,850' },
  { id: 'JLF-9842', store: 'Chicken Republic', customer: 'Sola Ajayi', locationName: 'Oja-Oba Market', coords: [7.7810, 4.5660], amount: '₦2,400' },
  { id: 'JLF-9843', store: 'Shoprite Osogbo', customer: 'Yinka O.', locationName: 'Aregbe Layout', coords: [7.7760, 4.5820], amount: '₦9,800' }
];

// Active drivers roster
const ROSTER_DRIVERS = [
  { id: 'D1', name: 'Kabiru Alabi', vehicle: 'Motorcycle', status: 'idle', coords: [7.7850, 4.5680], ordersCompleted: 14, rating: 4.8 },
  { id: 'D2', name: 'John Oye', vehicle: 'Car', status: 'idle', coords: [7.7780, 4.5520], ordersCompleted: 8, rating: 4.5 },
  { id: 'D3', name: 'Tunde Bakare', vehicle: 'Van', status: 'active', coords: [7.7910, 4.5610], ordersCompleted: 12, rating: 4.9 }
];

export default function DispatchCenter() {
  const [unassigned, setUnassigned] = useState(UNASSIGNED_ORDERS);
  const [drivers, setDrivers] = useState(ROSTER_DRIVERS);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const { addToast } = useToast();

  const handleAssignDriver = (orderId, driverId) => {
    const driver = drivers.find((d) => d.id === driverId);
    if (!driver) return;

    // Simulate Assignment
    setUnassigned((prev) => prev.filter((o) => o.id !== orderId));
    setDrivers((prev) => 
      prev.map((d) => d.id === driverId ? { ...d, status: 'active' } : d)
    );
    setSelectedOrder(null);
    addToast(`Successfully assigned Driver ${driver.name} to Order ${orderId}!`);
  };

  const getDistance = (c1, c2) => {
    if (!c1 || !c2) return '2.5 km';
    // Simple Euclidean distance multiplier for mock distance in km
    const d = Math.sqrt(Math.pow(c1[0] - c2[0], 2) + Math.pow(c1[1] - c2[1], 2)) * 100;
    return `${d.toFixed(1)} km`;
  };

  // Setup focus coordinates for the map
  const activeFocus = selectedOrder ? selectedOrder.coords : null;

  return (
    <div className="space-y-6 animate-toast-in h-full flex flex-col">
      {/* Header Panel */}
      <div className="border-b border-outline-variant/10 pb-4">
        <h3 className="text-xl font-headline font-black text-primary uppercase">Manual Dispatch Console</h3>
        <p className="text-xs text-on-surface-variant">Manually match unassigned deliveries to nearby available couriers</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch flex-1">
        
        {/* Left Column: Unassigned Orders */}
        <div className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/10 shadow-sm flex flex-col h-[500px]">
          <div className="mb-4">
            <h4 className="text-sm font-headline font-bold text-primary">Unassigned Queue</h4>
            <p className="text-[10px] text-on-surface-variant">Click an order card to recommend nearest couriers</p>
          </div>

          <div className="flex-1 overflow-y-auto no-scrollbar space-y-3">
            {unassigned.length > 0 ? (
              unassigned.map((order) => {
                const isSelected = selectedOrder?.id === order.id;
                return (
                  <div 
                    key={order.id}
                    onClick={() => setSelectedOrder(order)}
                    className={`p-4 rounded-xl border transition-all cursor-pointer ${
                      isSelected 
                        ? 'bg-primary-container/10 border-secondary-container shadow-md scale-95' 
                        : 'bg-surface-container-low border-outline-variant/20 hover:border-outline'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-xs font-black text-primary">{order.id}</span>
                      <span className="text-[10px] font-black text-secondary-container">{order.amount}</span>
                    </div>
                    <p className="text-xs font-bold text-on-surface leading-none">{order.store}</p>
                    <p className="text-[10px] text-outline font-semibold mt-1">To: {order.locationName}</p>
                  </div>
                );
              })
            ) : (
              <div className="h-full flex items-center justify-center text-center text-outline text-xs font-semibold py-10">
                All orders dispatched!
              </div>
            )}
          </div>
        </div>

        {/* Center: Live Map Tracker */}
        <div className="lg:col-span-2 bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/10 shadow-sm flex flex-col justify-between h-[500px]">
          <div className="mb-4 flex justify-between items-center">
            <div>
              <h4 className="text-sm font-headline font-bold text-primary">Active Hub Dispatch Map</h4>
              <p className="text-[10px] text-on-surface-variant">Blue marker represents order pickup point. Orange marker indicates active couriers.</p>
            </div>
            {selectedOrder && (
              <span className="text-[10px] font-bold bg-secondary-fixed text-on-secondary-fixed px-3 py-1 rounded-full animate-pulse">
                FOCUSING: {selectedOrder.id}
              </span>
            )}
          </div>

          <div className="flex-1 rounded-xl overflow-hidden border border-outline-variant/20 relative">
            <MapComponent 
              drivers={drivers} 
              showHub={!selectedOrder} 
              focusCoords={activeFocus}
            />
          </div>

          {/* Expanded detail box if order selected */}
          {selectedOrder && (
            <div className="mt-4 p-4 bg-surface-container-low border border-outline-variant/20 rounded-xl animate-toast-in">
              <h5 className="text-xs font-black text-primary mb-3">Recommend Couriers for {selectedOrder.id}</h5>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {drivers.map((drv) => {
                  const dist = getDistance(selectedOrder.coords, drv.coords);
                  return (
                    <div key={drv.id} className="p-3 bg-surface-container-lowest border border-outline-variant/10 rounded-lg flex flex-col justify-between gap-2">
                      <div>
                        <div className="flex justify-between items-start">
                          <span className="text-[10px] font-bold text-on-surface leading-tight">{drv.name}</span>
                          <span className="text-[9px] text-secondary font-black">{dist}</span>
                        </div>
                        <span className="text-[8px] font-semibold text-outline block uppercase tracking-wider mt-0.5">{drv.vehicle}</span>
                      </div>
                      <button 
                        onClick={() => handleAssignDriver(selectedOrder.id, drv.id)}
                        className="w-full bg-secondary-container hover:bg-secondary text-on-secondary-container font-black text-[9px] py-1.5 rounded-lg uppercase tracking-wider transition-all cursor-pointer text-center"
                      >
                        Assign
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}

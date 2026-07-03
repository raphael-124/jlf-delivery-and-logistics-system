import React, { useState } from 'react';
import { useToast } from '../components/Toast';

const INITIAL_ORDERS = [
  { id: 'JLF-9829', customer: 'Bose Fadip', store: 'Chicken Republic Oke-Fia', driver: 'Kabiru Alabi', amount: 5200, status: 'In Transit', date: '2026-07-03 13:42', items: [{ name: 'Refuel Max Meal', qty: 2, price: 2300 }, { name: 'Coca Cola 50cl', qty: 2, price: 300 }] },
  { id: 'JLF-9830', customer: 'Dotun Cole', store: 'Shoprite Osogbo Mall', driver: 'Tunde Bakare', amount: 12400, status: 'At Pickup', date: '2026-07-03 13:30', items: [{ name: 'Basmati Rice 5kg', qty: 1, price: 9500 }, { name: 'Cooking Oil 1L', qty: 1, price: 2900 }] },
  { id: 'JLF-9831', customer: 'Halima S.', store: 'Item 7 Restaurant', driver: 'Unassigned', amount: 3850, status: 'Unassigned', date: '2026-07-03 13:50', items: [{ name: 'Special Fried Rice', qty: 1, price: 3500 }, { name: 'Fanta 50cl', qty: 1, price: 350 }] },
  { id: 'JLF-9832', customer: 'Benson John', store: 'De-Lex Store', driver: 'John Oye', amount: 2800, status: 'Delivered', date: '2026-07-03 12:15', items: [{ name: 'Assorted Snacks Pack', qty: 1, price: 2500 }, { name: 'Water bottle 75cl', qty: 1, price: 300 }] },
  { id: 'JLF-9833', customer: 'Evelyn A.', store: 'Foodco Supermarket', driver: 'Cancelled', amount: 8900, status: 'Cancelled', date: '2026-07-03 11:00', items: [{ name: 'Frozen Chicken Full', qty: 1, price: 8500 }, { name: 'Paper Bags', qty: 2, price: 200 }] }
];

export default function OrderManagement() {
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const { addToast } = useToast();

  const handleUpdateStatus = (id, newStatus) => {
    setOrders((prev) => 
      prev.map((o) => (o.id === id ? { ...o, status: newStatus } : o))
    );
    if (selectedOrder && selectedOrder.id === id) {
      setSelectedOrder((prev) => ({ ...prev, status: newStatus }));
    }
    addToast(`Order ${id} status updated to ${newStatus}`);
  };

  const handlePrint = (id) => {
    addToast(`Sending receipt ${id} to printer...`);
    window.print();
  };

  const filteredOrders = orders.filter((o) => {
    const matchesSearch = 
      o.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.store.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'All' || o.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 animate-toast-in">
      
      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-outline-variant/10 pb-4">
        <div>
          <h3 className="text-xl font-headline font-black text-primary uppercase">Shipments Ledger</h3>
          <p className="text-xs text-on-surface-variant">Review customer invoices, route assignments, and delivery receipts</p>
        </div>
      </div>

      {/* Filters and Controls */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/10 shadow-sm">
        <div className="flex bg-surface-container-low rounded-xl px-4 py-2 items-center gap-2 w-full md:w-80">
          <span className="material-symbols-outlined text-outline">search</span>
          <input 
            className="bg-transparent border-none outline-none text-xs text-on-surface w-full"
            placeholder="Search by ID, customer, store..."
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
            <option value="Unassigned">Unassigned</option>
            <option value="At Pickup">At Pickup</option>
            <option value="In Transit">In Transit</option>
            <option value="Delivered">Delivered</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/10 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-high border-b border-outline-variant/15 text-[10px] font-bold text-outline uppercase tracking-wider">
                <th className="p-4">Order ID</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Merchant Store</th>
                <th className="p-4">Courier</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/10 text-xs">
              {filteredOrders.length > 0 ? (
                filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-surface-container-low transition-colors">
                    <td className="p-4 font-black text-primary">{order.id}</td>
                    <td className="p-4 font-semibold text-on-surface">{order.customer}</td>
                    <td className="p-4 text-on-surface-variant font-medium">{order.store}</td>
                    <td className="p-4 text-outline font-semibold">{order.driver}</td>
                    <td className="p-4 font-black text-primary">₦{order.amount.toLocaleString()}</td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        order.status === 'Delivered' 
                          ? 'bg-tertiary-fixed-dim/20 text-on-tertiary-fixed-variant' 
                          : order.status === 'Cancelled'
                          ? 'bg-error-container/20 text-error'
                          : order.status === 'Unassigned'
                          ? 'bg-secondary-fixed/50 text-secondary'
                          : 'bg-primary-container/10 text-primary'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <button 
                        onClick={() => setSelectedOrder(order)}
                        className="text-xs font-bold bg-primary-container/10 text-primary px-3 py-1.5 rounded-xl hover:bg-primary hover:text-white transition-all cursor-pointer"
                      >
                        Inspect
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="p-8 text-center text-outline font-medium">No matching orders found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Details Popup Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-primary/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-surface-container-lowest rounded-2xl shadow-2xl overflow-hidden border border-outline-variant/10 animate-toast-in">
            {/* Modal Header */}
            <div className="bg-primary-container p-5 text-on-primary flex justify-between items-center">
              <div>
                <h4 className="text-base font-headline font-black uppercase">Invoice # {selectedOrder.id}</h4>
                <p className="text-[10px] text-on-primary-container font-semibold mt-0.5">Created: {selectedOrder.date}</p>
              </div>
              <button 
                onClick={() => setSelectedOrder(null)}
                className="text-on-primary-container hover:text-on-primary p-1.5 rounded-lg bg-white/5 cursor-pointer"
              >
                <span className="material-symbols-outlined text-sm">close</span>
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6">
              
              {/* Status Update Trigger */}
              <div className="flex items-center justify-between p-3 bg-surface-container-low rounded-xl">
                <div>
                  <span className="text-[10px] font-bold text-outline uppercase tracking-wider block">Current Status</span>
                  <span className="text-xs font-black text-primary">{selectedOrder.status}</span>
                </div>
                <div className="flex gap-2">
                  {selectedOrder.status !== 'Delivered' && selectedOrder.status !== 'Cancelled' && (
                    <>
                      <button 
                        onClick={() => handleUpdateStatus(selectedOrder.id, 'Delivered')}
                        className="bg-tertiary text-on-tertiary hover:bg-on-tertiary-fixed-variant text-[10px] font-bold px-2.5 py-1.5 rounded-lg transition-all cursor-pointer"
                      >
                        Complete
                      </button>
                      <button 
                        onClick={() => handleUpdateStatus(selectedOrder.id, 'Cancelled')}
                        className="bg-error text-on-error hover:bg-on-error-container text-[10px] font-bold px-2.5 py-1.5 rounded-lg transition-all cursor-pointer"
                      >
                        Cancel
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Items List */}
              <div className="space-y-3">
                <h5 className="text-[10px] font-extrabold text-outline uppercase tracking-widest border-b border-outline-variant/10 pb-1.5">
                  Ordered Items
                </h5>
                <div className="space-y-2 divide-y divide-outline-variant/10">
                  {selectedOrder.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center text-xs font-semibold text-on-surface pt-2 first:pt-0">
                      <div>
                        <span>{item.qty}x </span>
                        <span>{item.name}</span>
                      </div>
                      <span className="font-bold text-primary">₦{(item.qty * item.price).toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Summary Details */}
              <div className="space-y-1.5 pt-4 border-t border-outline-variant/10">
                <div className="flex justify-between text-xs font-bold text-on-surface-variant">
                  <span>Merchant:</span>
                  <span>{selectedOrder.store}</span>
                </div>
                <div className="flex justify-between text-xs font-bold text-on-surface-variant">
                  <span>Customer:</span>
                  <span>{selectedOrder.customer}</span>
                </div>
                <div className="flex justify-between text-xs font-bold text-on-surface-variant">
                  <span>Assigned Courier:</span>
                  <span>{selectedOrder.driver}</span>
                </div>
                <div className="flex justify-between text-sm font-black text-primary pt-3 border-t border-outline-variant/10">
                  <span>Grand Total:</span>
                  <span>₦{selectedOrder.amount.toLocaleString()}</span>
                </div>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="bg-surface-container-low p-4 flex justify-end gap-3">
              <button 
                onClick={() => handlePrint(selectedOrder.id)}
                className="flex items-center gap-1 bg-secondary-container hover:bg-secondary text-on-secondary-container font-bold text-xs px-4 py-2.5 rounded-xl transition-all cursor-pointer shadow-md"
              >
                <span className="material-symbols-outlined text-sm">print</span>
                Print Receipt
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

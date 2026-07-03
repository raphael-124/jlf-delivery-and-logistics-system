import React from 'react';
import { useToast } from './ToastProvider';

function OrderHistory({ onNavigate, cartCount = 0 }) {
  const showToast = useToast();
  const pastOrders = [
    {
      id: 'JLF-783921',
      merchant: 'Osun Kitchen & Grill',
      date: 'Today, 12:45 PM',
      items: '1x Signature Jollof Rice, 1x Peppered Snails',
      total: 11300,
      status: 'Completed',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDequoRLhjG0njs67HCrZffFuwFon6pr5LxuCzEdVJeoHYVez8QtNer-WQpCqzmAUWc7ou1AJZxKO-eXSTVZZ_YsJEsbIQr8iizs730RkMEZzJXORqWIUNTknRfX0OEjQ4NZPNa-zERDxI2J8hZU-bJnePIv0J33Wfs-v3MuiCGYFuzyFJK3lKQsEE9FDdrpoWVn4v9q6lBd48_c80vGc5-TGN9sahG4Sfg4zIK8NOu06flqWnqSLcfq2-FRzJL_1f1qLjyJXSiQ9ta'
    },
    {
      id: 'JLF-673892',
      merchant: 'Pizza House',
      date: '28 Jun 2026, 04:10 PM',
      items: '2x Large Pepperoni Pizza, 1x Chilled Pepsi',
      total: 14800,
      status: 'Completed',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQNEdWP_-6MmdnTUtt4NwarCaOdF7JZ2sYZMTOncJ8DsWG_YlLQzuMJOQn4Zneafd1ZQ5UhwtWZ7xF76yvbI31RLCCtJ2DiYNugk8ZJVq23zR4n9ldZRDH5wChrerAvMkk0LfCpFTlJ83rL6enOicGcwpP1HP9qI2B1UjZjEEnCCRGLBbqwWfpOSPuVuV0I7kU-vhx5plF7F6j9H8qEWertMI84Z49X10FcTy_bpvDfosr29VtfW3kRh8442Bs3OkZMz8FjYhNix4Q'
    }
  ];

  return (
    <div className="bg-background text-on-surface font-body w-full relative min-h-screen flex flex-col">
      {/* TopAppBar */}
      <header className="w-full top-0 sticky bg-primary-container z-40 flex justify-between items-center px-4 h-16 shadow-md text-on-primary">
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('home')}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-on-primary hover:opacity-85 active:scale-95 cursor-pointer"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="font-headline font-bold text-xl select-none">Order History</h1>
        </div>
      </header>

      <main className="max-w-2xl mx-auto w-full px-4 py-8 pb-24 flex-grow space-y-6">
        <h2 className="font-headline font-bold text-xl text-primary mb-2">Past Orders</h2>

        <div className="space-y-4">
          {pastOrders.map((order) => (
            <div
              key={order.id}
              className="bg-surface-container-lowest p-5 rounded-2xl shadow-[0_12px_24px_rgba(26,60,107,0.04)] border border-outline-variant/10 flex gap-4"
            >
              <div className="w-16 h-16 rounded-xl overflow-hidden bg-surface-container border border-outline-variant/10 shrink-0">
                <img className="w-full h-full object-cover" alt={order.merchant} src={order.image} />
              </div>
              <div className="flex-grow space-y-1">
                <div className="flex justify-between items-start">
                  <h3 className="font-headline font-bold text-primary text-base">{order.merchant}</h3>
                  <span className="bg-[#a3f69c]/20 text-[#005312] px-2.5 py-0.5 rounded-full font-bold text-[10px]">
                    {order.status}
                  </span>
                </div>
                <p className="text-xs text-on-surface-variant font-medium">{order.date}</p>
                <p className="text-xs text-on-surface-variant line-clamp-1 font-medium">{order.items}</p>
                <div className="flex justify-between items-center pt-2 mt-1">
                  <span className="text-sm font-bold text-primary">
                    Total: ₦{order.total.toLocaleString()}
                  </span>
                  <button
                    onClick={() => {
                      showToast('Items added to cart! Ready to reorder.', 'success');
                      onNavigate('cart');
                    }}
                    className="text-secondary font-bold text-xs hover:underline cursor-pointer"
                  >
                    Reorder Items
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default OrderHistory;

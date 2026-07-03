import React, { useState, useEffect } from 'react';
import InteractiveMap from './InteractiveMap';

function DriverHomeScreen({ role, onNavigate, onAcceptOrder }) {
  const [isOnline, setIsOnline] = useState(true);
  const [showOrderPopup, setShowOrderPopup] = useState(false);
  const [countdown, setCountdown] = useState(15);
  const [activeOrder, setActiveOrder] = useState(null);

  // Simulated order generator
  const triggerSimulatedOrder = () => {
    if (!isOnline || showOrderPopup) return;

    const isFood = role === 'rider';
    const simulated = {
      id: Math.floor(Math.random() * 10000),
      type: isFood ? 'Food Delivery' : 'Large Package Cargo',
      store: isFood ? 'Mama Cass Kitchen' : 'Shoprite Osogbo Warehouse',
      pickupAddr: isFood ? '12 Gbogan Road, Osogbo' : 'Osogbo Bypass Industrial Link',
      dropoffAddr: 'Osun State University Gate, Osogbo',
      distance: '3.2 km',
      earnings: isFood ? 1850 : 3400,
      icon: isFood ? 'restaurant' : 'inventory_2',
      customerName: isFood ? 'Oluwaseun K.' : 'Bisi Adeleke'
    };

    setActiveOrder(simulated);
    setCountdown(15);
    setShowOrderPopup(true);
  };

  useEffect(() => {
    let interval;
    if (showOrderPopup && countdown > 0) {
      interval = setInterval(() => {
        setCountdown(prev => prev - 1);
      }, 1000);
    } else if (countdown === 0) {
      setShowOrderPopup(false);
    }
    return () => clearInterval(interval);
  }, [showOrderPopup, countdown]);

  useEffect(() => {
    const handleBridgeMessage = (event) => {
      if (event.data && event.data.type === 'STORAGE_CHANGE') {
        const { key, newValue } = event.data;
        if (key === 'jlf_active_booking' && newValue && isOnline) {
          const booking = JSON.parse(newValue);
          setActiveOrder({
            id: booking.id || Math.floor(Math.random() * 10000),
            type: booking.type === 'ride' ? 'Ride Request' : 'Package Delivery Request',
            store: booking.pickup,
            pickupAddr: booking.pickup,
            dropoffAddr: booking.destination,
            distance: `${booking.distance.toFixed(1)} km`,
            earnings: booking.fare,
            icon: booking.type === 'ride' ? 'local_taxi' : 'moped',
            customerName: 'Oluwaseun K.'
          });
          setCountdown(15);
          setShowOrderPopup(true);
        }
      }
    };
    window.addEventListener('message', handleBridgeMessage);
    return () => window.removeEventListener('message', handleBridgeMessage);
  }, [isOnline]);

  const handleAccept = () => {
    setShowOrderPopup(false);
    
    // Notify Customer Portal that we accepted the request
    const response = {
      status: 'accepted',
      driver: {
        name: 'Tunde Bakare',
        rating: '4.9',
        plate: 'OS-104-B3',
        vehicle: 'Toyota Corolla (Silver)',
        phone: '+234 809 555 6666',
        avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBPqDGnnQjhd1FKf1USC9NOHgEsQKHem6yRTobhBR4Kw7eURfzdrcQowVY6n2YMomkP1iWaeFI2DdjViSQf0LrpRvrnmzx4JK6j9j6AUp3S4s2K5rVDghwRv_o2KGbjNMmFNLSPXy3EiQBrDALdwfeqXAXwP10u4UkZ5Qkd6CfsMGUxGGI0d5DDWT3CFXce9fbXZeMR2hHh9XbRPKm6yo5zlfFKdJdaZmkI9DsXFolG7JAIpJE4pNh2PcsxilbpMs5sgKPXXRvz0upp'
      }
    };

    const bridge = document.getElementById('storage-bridge');
    if (bridge && bridge.contentWindow) {
      bridge.contentWindow.postMessage({
        type: 'WRITE_STORAGE',
        key: 'jlf_booking_response',
        value: JSON.stringify(response)
      }, '*');
    }

    onAcceptOrder(activeOrder);
  };

  const handleDecline = () => {
    setShowOrderPopup(false);
  };

  // Markers on map in Osogbo
  const mapMarkers = [
    { position: [7.7826, 4.5473], color: '#fc820c', icon: role === 'rider' ? 'motorcycle' : 'directions_car' }, // Current driver pos
    { position: [7.7890, 4.5520], color: '#002651', icon: 'restaurant' }, // Mama Cass
    { position: [7.7760, 4.5380], color: '#002651', icon: 'shopping_basket' } // Shoprite
  ];

  return (
    <div className="bg-background text-on-surface h-screen flex flex-col overflow-hidden w-full relative">
      {/* TopAppBar Shell */}
      <header className="fixed top-0 w-full z-50 flex justify-between items-center px-6 py-4 bg-primary-container shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden bg-surface-container-high border-2 border-on-primary/20">
            <span className="material-symbols-outlined text-primary text-2xl flex items-center justify-center h-full">
              account_circle
            </span>
          </div>
          <h1 className="font-headline font-bold text-xl text-on-primary tracking-tighter">JIT Courier</h1>
        </div>
        <div className="flex items-center gap-4">
          <div
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full ${
              isOnline ? 'bg-tertiary-container' : 'bg-surface-container-high'
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${isOnline ? 'bg-tertiary-fixed-dim animate-pulse' : 'bg-outline'}`}></span>
            <span
              className={`font-label text-[10px] font-bold tracking-widest uppercase ${
                isOnline ? 'text-on-tertiary-container' : 'text-on-surface-variant'
              }`}
            >
              {isOnline ? 'Online' : 'Offline'}
            </span>
          </div>
          <button
            onClick={() => onNavigate('driver_settings')}
            className="text-on-primary/70 hover:bg-primary/50 transition-colors active:scale-95 duration-200 p-2 rounded-full cursor-pointer"
          >
            <span className="material-symbols-outlined">settings</span>
          </button>
        </div>
      </header>

      {/* Map Body */}
      <main className="relative flex-grow w-full z-0 pt-16">
        <InteractiveMap center={[7.7826, 4.5473]} zoom={14} markers={mapMarkers} />

        {/* Floating Earnings Widget */}
        <div className="absolute top-20 right-4 z-10">
          <div className="bg-surface-container-lowest/95 backdrop-blur-md p-4 rounded-xl shadow-lg flex flex-col items-end gap-1">
            <span className="font-label text-[10px] font-bold text-on-surface-variant uppercase">Today's Earnings</span>
            <div className="flex items-baseline gap-2">
              <span className="font-headline font-extrabold text-2xl text-primary tracking-tight">₦4,200</span>
              <span className="font-body text-xs font-semibold text-secondary">3 jobs</span>
            </div>
            <div className="w-24 h-1 bg-surface-container-high rounded-full mt-2 overflow-hidden">
              <div className="w-2/3 h-full bg-secondary-container rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Sandbox order trigger */}
        <div className="absolute top-20 left-4 z-10">
          <button
            onClick={triggerSimulatedOrder}
            disabled={!isOnline || showOrderPopup}
            className="bg-amber-800 text-white text-xs px-3 py-2 rounded-lg font-bold shadow-md hover:bg-amber-900 transition-colors active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            ⚡ Test Trip Offer
          </button>
        </div>

        {/* SOS / Safety Button */}
        <div className="absolute left-6 bottom-52 z-10">
          <button className="w-14 h-14 rounded-full bg-secondary-container text-on-secondary-container shadow-lg flex items-center justify-center active:scale-95 transition-transform cursor-pointer">
            <span className="material-symbols-outlined font-bold text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              shield_with_heart
            </span>
          </button>
        </div>

        {/* Power Toggle Button */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="relative flex items-center justify-center">
            {isOnline && (
              <>
                <div className="absolute w-56 h-56 rounded-full bg-tertiary-fixed-dim/20 animate-ping opacity-40"></div>
                <div className="absolute w-44 h-44 rounded-full bg-tertiary-fixed-dim/35 animate-pulse opacity-60"></div>
              </>
            )}
            <button
              onClick={() => setIsOnline(!isOnline)}
              className={`pointer-events-auto w-32 h-32 rounded-full shadow-2xl flex flex-col items-center justify-center border-4 active:scale-90 transition-all duration-300 cursor-pointer ${
                isOnline
                  ? 'bg-tertiary-container border-tertiary-fixed text-white'
                  : 'bg-surface-container-high border-outline text-on-surface-variant'
              }`}
            >
              <span className="material-symbols-outlined text-3xl mb-1" style={{ fontVariationSettings: "'FILL' 1" }}>
                power_settings_new
              </span>
              <span className="font-headline font-extrabold text-sm tracking-widest">
                {isOnline ? 'ONLINE' : 'GO ONLINE'}
              </span>
            </button>
          </div>
        </div>

        {/* Bottom Drawer Banner */}
        <div className="absolute bottom-28 left-4 right-4 z-10">
          <div className="bg-primary-container text-on-primary p-4 rounded-xl shadow-lg flex justify-between items-center border-t-2 border-white/10">
            <div className="flex gap-4 items-center">
              <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container">
                <span className="material-symbols-outlined">navigation</span>
              </div>
              <div>
                <p className="font-headline font-bold text-sm leading-tight">
                  {isOnline ? 'Waiting for orders...' : 'You are offline'}
                </p>
                <p className="font-body text-xs text-on-primary/70">
                  {isOnline ? 'Move to Osogbo Central Hub' : 'Go online to receive bookings'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Nav Bar */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-primary-container/95 backdrop-blur-md rounded-t-xl shadow-lg">
        <button
          onClick={() => onNavigate('driver_home')}
          className="flex flex-col items-center justify-center bg-secondary-container text-on-secondary-container rounded-xl px-6 py-2 transition-all cursor-pointer"
        >
          <span className="material-symbols-outlined mb-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>home</span>
          <span className="font-label text-xs font-semibold">Home</span>
        </button>
        <button
          onClick={() => onNavigate('driver_earnings')}
          className="flex flex-col items-center justify-center text-on-primary/60 px-6 py-2 hover:text-on-primary transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined mb-0.5">payments</span>
          <span className="font-label text-xs font-semibold">Earnings</span>
        </button>
        <button
          onClick={() => onNavigate('driver_profile')}
          className="flex flex-col items-center justify-center text-on-primary/60 px-6 py-2 hover:text-on-primary transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined mb-0.5">person</span>
          <span className="font-label text-xs font-semibold">Profile</span>
        </button>
      </nav>

      {/* INCOMING TRIP ALERT OVERLAY */}
      {showOrderPopup && activeOrder && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[200] flex items-center justify-center p-6 animate-fade-in">
          <div className="bg-surface-container-lowest w-full max-w-sm rounded-[2rem] p-6 shadow-2xl border-t-8 border-secondary-container flex flex-col gap-6 animate-scale-up">
            {/* Header info */}
            <div className="flex justify-between items-start">
              <div>
                <span className="bg-secondary-container/15 text-secondary-container px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  New Offer
                </span>
                <h3 className="font-headline font-extrabold text-primary text-xl mt-2">{activeOrder.type}</h3>
              </div>
              <div className="w-12 h-12 rounded-full border-4 border-secondary-container border-t-transparent flex items-center justify-center text-secondary-container font-headline font-bold animate-spin-slow">
                {countdown}
              </div>
            </div>

            {/* Price tag */}
            <div className="bg-surface-container-low p-4 rounded-2xl flex justify-between items-center">
              <span className="font-label text-sm text-on-surface-variant font-semibold">Estimated Pay</span>
              <span className="font-headline font-black text-2xl text-primary">₦{activeOrder.earnings.toLocaleString()}</span>
            </div>

            {/* Trip details */}
            <div className="space-y-4">
              <div className="flex gap-3 items-start">
                <span className="material-symbols-outlined text-secondary-container text-xl mt-0.5">store</span>
                <div>
                  <p className="font-label text-xs text-outline font-semibold uppercase">Pickup</p>
                  <p className="font-body text-sm font-semibold text-primary">{activeOrder.store}</p>
                  <p className="font-body text-xs text-on-surface-variant">{activeOrder.pickupAddr}</p>
                </div>
              </div>
              <div className="flex gap-3 items-start">
                <span className="material-symbols-outlined text-primary text-xl mt-0.5">location_on</span>
                <div>
                  <p className="font-label text-xs text-outline font-semibold uppercase">Dropoff</p>
                  <p className="font-body text-sm font-semibold text-primary">{activeOrder.dropoffAddr}</p>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex gap-4">
              <button
                onClick={handleDecline}
                className="flex-1 h-14 bg-surface-container border border-outline-variant/30 text-on-surface-variant font-headline font-bold rounded-xl active:scale-95 transition-transform cursor-pointer"
              >
                Decline
              </button>
              <button
                onClick={handleAccept}
                className="flex-1 h-14 bg-secondary-container text-on-secondary-container font-headline font-black rounded-xl shadow-lg active:scale-95 transition-transform flex items-center justify-center gap-2 cursor-pointer"
              >
                Accept Job
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Hidden Storage Bridge */}
      <iframe src="http://localhost:5173/bridge.html" id="storage-bridge" style={{ display: 'none' }}></iframe>
    </div>
  );
}

export default DriverHomeScreen;

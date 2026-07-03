import React, { useState, useEffect } from 'react';
import InteractiveMap from './InteractiveMap';

function DriverTripManagement({ role, trip, onTripCompleted, onBackToMap }) {
  // Stages: 'pickup_nav' | 'pickup_confirm' | 'dropoff_nav' | 'dropoff_confirm'
  const [stage, setStage] = useState('pickup_nav');
  
  // Navigation Simulation States
  const pickupCoords = [7.7890, 4.5520]; // Mama Cass
  const dropoffCoords = [7.7760, 4.5380]; // Uniosun Area
  const [driverPos, setDriverPos] = useState([7.7810, 4.5430]);
  const [isDriving, setIsDriving] = useState(false);
  const [etaMins, setEtaMins] = useState(8);
  const [arrivedAtTarget, setArrivedAtTarget] = useState(false);

  // Checklist State
  const [checkedItems, setCheckedItems] = useState({
    1: false,
    2: false,
    3: false
  });
  const [proofPhoto, setProofPhoto] = useState(null);
  const [isTakingPhoto, setIsTakingPhoto] = useState(false);

  // Overlay states
  const [showChat, setShowChat] = useState(false);
  const [showCall, setShowCall] = useState(false);

  // Chat message simulator state
  const [chatMessages, setChatMessages] = useState([
    { id: 1, sender: 'customer', text: "Hello, I'm at the Osogbo Central junction. Which building should I look for?", time: '11:42 AM' },
    { id: 2, sender: 'driver', text: "I'm in the blue building right behind the pharmacy. You'll see a JIT Delivery sign on the gate.", time: '11:44 AM' }
  ]);
  const [typedMessage, setTypedMessage] = useState('');

  const toggleCheckItem = (id) => {
    setCheckedItems(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleTakePhoto = () => {
    setIsTakingPhoto(true);
    setTimeout(() => {
      setProofPhoto('https://lh3.googleusercontent.com/aida-public/AB6AXuBfJ-ufNqOaepXbIfDBozIGS41Uf6QSTqlhuhI8_kD9Q6RXfISgPvoY7JYMZK3ejIZi2ZPeTqFd5xci3gEKSU1GVsWN1Dc5aOFfpQuK1FR43jQQU5W0WyyrnGvbo4zfJyWdpsagFeOnvXErJ89fsZSe2T-pBXaHeBXLRO0nZfUUyqv2JejDVd2t1t1rihxG0pGXfqvYM_34WXZrkoxfmDBXFCwlNCo3oYW-3IFE6suXJ3et91MsPu8bKomIuxoOA9zVV6cw_VgqHqeW');
      setIsTakingPhoto(false);
    }, 1000);
  };

  const allItemsChecked = Object.values(checkedItems).every(Boolean);
  const canConfirmPickup = allItemsChecked && proofPhoto;

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!typedMessage.trim()) return;

    const newMsg = {
      id: chatMessages.length + 1,
      sender: 'driver',
      text: typedMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, newMsg]);
    setTypedMessage('');

    // Simulated reply
    setTimeout(() => {
      setChatMessages(prev => [
        ...prev,
        {
          id: prev.length + 1,
          sender: 'customer',
          text: "Perfect! I'm ready to collect the package.",
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }, 2000);
  };

  // Telemetry loop
  useEffect(() => {
    let interval;
    if (isDriving) {
      const target = stage.startsWith('pickup') ? pickupCoords : dropoffCoords;
      interval = setInterval(() => {
        setDriverPos((prev) => {
          const latDiff = target[0] - prev[0];
          const lngDiff = target[1] - prev[1];
          if (Math.abs(latDiff) < 0.0003 && Math.abs(lngDiff) < 0.0003) {
            clearInterval(interval);
            setIsDriving(false);
            setEtaMins(0);
            setArrivedAtTarget(true);
            return target;
          }
          setEtaMins(prevEta => Math.max(1, prevEta - 1));
          return [prev[0] + latDiff * 0.2, prev[1] + lngDiff * 0.2];
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isDriving, stage]);

  useEffect(() => {
    if (stage === 'dropoff_nav') {
      setDriverPos(pickupCoords);
      setIsDriving(false);
      setEtaMins(12);
      setArrivedAtTarget(false);
    } else if (stage === 'pickup_nav') {
      setDriverPos([7.7810, 4.5430]);
      setIsDriving(false);
      setEtaMins(8);
      setArrivedAtTarget(false);
    }
  }, [stage]);

  const mapMarkers = [
    { position: driverPos, color: '#fc820c', icon: role === 'rider' ? 'motorcycle' : 'directions_car' },
    stage.startsWith('pickup') 
      ? { position: pickupCoords, color: '#002651', icon: 'restaurant' }
      : { position: dropoffCoords, color: '#002651', icon: 'location_on' }
  ];

  return (
    <div className="bg-background text-on-surface h-screen flex flex-col overflow-hidden w-full relative">
      
      {/* Top Header info */}
      <header className="bg-primary-container text-on-primary-container font-headline flex justify-between items-center w-full px-6 py-4 z-50 fixed top-0 left-0 shadow-md">
        <div className="flex items-center gap-4">
          <button onClick={onBackToMap} className="transition-transform active:scale-95 text-white flex items-center justify-center">
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <div className="flex flex-col">
            <span className="font-bold text-base text-white">Aremu Babatunde</span>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 bg-secondary-container rounded-full animate-pulse"></span>
              <span className="text-[10px] font-bold text-on-primary-container uppercase">Active Trip #{trip.id}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setShowCall(true)} className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center transition-transform active:scale-95 cursor-pointer">
            <span className="material-symbols-outlined text-white text-lg">call</span>
          </button>
          <button onClick={() => setShowChat(true)} className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center transition-transform active:scale-95 cursor-pointer">
            <span className="material-symbols-outlined text-white text-lg">chat</span>
          </button>
        </div>
      </header>

      {/* Main Map/Progress Canvas */}
      <main className="relative flex-grow w-full z-0 pt-16 pb-32">
        {stage === 'pickup_confirm' ? (
          /* CONFIRM PICKUP SCREEN */
          <div className="h-full overflow-y-auto px-6 py-4 pb-12 w-full max-w-md mx-auto">
            <div className="bg-surface-container-lowest rounded-xl p-5 shadow-lg mb-6 border border-outline-variant/10">
              <div className="flex flex-col gap-1">
                <span className="font-label text-[10px] font-bold text-outline uppercase tracking-wider">Merchant Address</span>
                <h2 className="font-headline text-lg font-bold text-primary">{trip.store}</h2>
                <p className="font-body text-xs text-on-surface-variant">{trip.pickupAddr}</p>
              </div>
            </div>

            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-headline font-bold text-primary text-sm uppercase">Item Checklist</h3>
                <span className="text-xs font-semibold text-outline">3 items</span>
              </div>

              {[
                { id: 1, name: 'Family Jollof Tray', desc: 'Extra fried plantain portion' },
                { id: 2, name: 'Spicy Grilled Chicken', desc: '4 large pieces hot glaze' },
                { id: 3, name: 'Chilled Maltina cans', desc: '4 units cold storage' }
              ].map(item => (
                <label
                  key={item.id}
                  onClick={() => toggleCheckItem(item.id)}
                  className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-xl cursor-pointer hover:bg-surface-container-low transition-all border border-outline-variant/10"
                >
                  <div>
                    <p className="font-headline font-bold text-primary text-sm">{item.name}</p>
                    <p className="text-[10px] text-on-surface-variant">{item.desc}</p>
                  </div>
                  <div
                    className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all ${
                      checkedItems[item.id] ? 'bg-secondary-container border-secondary-container text-white' : 'border-outline-variant'
                    }`}
                  >
                    {checkedItems[item.id] && <span className="material-symbols-outlined text-sm font-bold">check</span>}
                  </div>
                </label>
              ))}
            </section>

            {/* Photo Proof */}
            <section className="mt-6">
              <h3 className="font-headline font-bold text-primary text-xs uppercase mb-3">Upload Proof of Collection</h3>
              {proofPhoto ? (
                <div className="relative aspect-video rounded-xl overflow-hidden border border-outline-variant/20 shadow">
                  <img alt="Collection Proof" className="w-full h-full object-cover" src={proofPhoto} />
                  <button
                    onClick={() => setProofPhoto(null)}
                    className="absolute top-2 right-2 bg-black/60 text-white rounded-full w-8 h-8 flex items-center justify-center cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-sm">delete</span>
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleTakePhoto}
                  disabled={isTakingPhoto}
                  className="w-full aspect-video rounded-xl border-2 border-dashed border-outline-variant/50 bg-surface-container-lowest flex flex-col items-center justify-center gap-2 hover:border-secondary-container transition-colors cursor-pointer"
                >
                  {isTakingPhoto ? (
                    <div className="w-8 h-8 border-4 border-secondary-container border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-2xl text-primary">photo_camera</span>
                      <span className="font-label text-xs font-semibold text-on-surface-variant">Tap to capture merchant parcel bag</span>
                    </>
                  )}
                </button>
              )}
            </section>
          </div>
        ) : (
          /* MAP NAVIGATION VIEW */
          <div className="h-full w-full relative">
            <InteractiveMap 
              center={driverPos} 
              zoom={15} 
              markers={mapMarkers} 
              route={[driverPos, stage.startsWith('pickup') ? pickupCoords : dropoffCoords]}
            />
 
            {/* Dynamic Status widget */}
            <div className="absolute top-4 left-4 right-4 z-10">
              <div className="bg-primary-container text-on-primary p-4 rounded-xl shadow-lg border border-white/10 flex justify-between items-center">
                <div>
                  <p className="font-label text-[10px] uppercase font-bold opacity-70">
                    {stage === 'pickup_nav' ? 'En Route to Merchant' : 'En Route to Destination'}
                  </p>
                  <p className="font-headline font-bold text-base mt-0.5">
                    {stage === 'pickup_nav' ? trip.store : trip.dropoffAddr}
                  </p>
                </div>
                <div className="bg-white/10 px-3 py-1.5 rounded-lg text-right">
                  <p className="font-headline font-black text-sm text-secondary-container">{etaMins} mins</p>
                  <p className="text-[10px] font-semibold opacity-60">{(etaMins * 0.4).toFixed(1)} km</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
 
      {/* Persistent Bottom Action Drawer */}
      <footer className="fixed bottom-0 left-0 w-full bg-surface-container-lowest p-6 shadow-2xl z-40 border-t border-outline-variant/10">
        {stage === 'pickup_nav' && (
          <>
            {!arrivedAtTarget ? (
              !isDriving ? (
                <button
                  onClick={() => setIsDriving(true)}
                  className="w-full h-16 bg-primary text-on-primary font-headline font-black text-lg rounded-xl flex items-center justify-center gap-2 active:scale-95 transition-transform shadow-lg cursor-pointer"
                >
                  Start Route Navigation
                  <span className="material-symbols-outlined">explore</span>
                </button>
              ) : (
                <button
                  disabled
                  className="w-full h-16 bg-surface-container text-outline font-headline font-black text-lg rounded-xl flex items-center justify-center gap-2 animate-pulse shadow-none cursor-not-allowed"
                >
                  Navigating to Merchant...
                  <span className="material-symbols-outlined animate-spin">autorenew</span>
                </button>
              )
            ) : (
              <button
                onClick={() => setStage('pickup_confirm')}
                className="w-full h-16 bg-secondary-container text-on-secondary-container font-headline font-black text-lg rounded-xl flex items-center justify-center gap-2 active:scale-95 transition-transform shadow-lg cursor-pointer"
              >
                Arrived! Confirm Merchant Pickup
                <span className="material-symbols-outlined">check_circle</span>
              </button>
            )}
          </>
        )}
 
        {stage === 'pickup_confirm' && (
          <button
            onClick={() => setStage('dropoff_nav')}
            disabled={!canConfirmPickup}
            className="w-full h-16 bg-secondary-container text-on-secondary-container font-headline font-black text-lg rounded-xl flex items-center justify-center gap-2 active:scale-95 transition-transform shadow-lg disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            Confirm Pickup &amp; Start Run
            <span className="material-symbols-outlined">local_shipping</span>
          </button>
        )}
 
        {stage === 'dropoff_nav' && (
          <>
            {!arrivedAtTarget ? (
              !isDriving ? (
                <button
                  onClick={() => setIsDriving(true)}
                  className="w-full h-16 bg-primary text-on-primary font-headline font-black text-lg rounded-xl flex items-center justify-center gap-2 active:scale-95 transition-transform shadow-lg cursor-pointer"
                >
                  Navigate to Destination
                  <span className="material-symbols-outlined">navigation</span>
                </button>
              ) : (
                <button
                  disabled
                  className="w-full h-16 bg-surface-container text-outline font-headline font-black text-lg rounded-xl flex items-center justify-center gap-2 animate-pulse shadow-none cursor-not-allowed"
                >
                  Driving to Customer...
                  <span className="material-symbols-outlined animate-spin">autorenew</span>
                </button>
              )
            ) : (
              <button
                onClick={() => setStage('dropoff_confirm')}
                className="w-full h-16 bg-secondary-container text-on-secondary-container font-headline font-black text-lg rounded-xl flex items-center justify-center gap-2 active:scale-95 transition-transform shadow-lg cursor-pointer"
              >
                Arrived at Destination
                <span className="material-symbols-outlined">hail</span>
              </button>
            )}
          </>
        )}
 
        {stage === 'dropoff_confirm' && (
          <button
            onClick={onTripCompleted}
            className="w-full h-16 bg-tertiary-container text-white font-headline font-black text-lg rounded-xl flex items-center justify-center gap-2 active:scale-95 transition-transform shadow-lg cursor-pointer animate-pulse"
          >
            Complete Order Delivery
            <span className="material-symbols-outlined">done_all</span>
          </button>
        )}
      </footer>

      {/* FULLSCREEN PHONE CALL OVERLAY */}
      {showCall && (
        <div className="fixed inset-0 bg-[#002651]/95 text-white z-[300] flex flex-col justify-between p-8 animate-fade-in">
          <div className="text-center mt-20">
            <div className="w-24 h-24 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-6 border border-white/20 animate-pulse">
              <span className="material-symbols-outlined text-5xl">person</span>
            </div>
            <h3 className="font-headline font-black text-2xl">{trip?.customerName || 'Oluwaseun K.'}</h3>
            <p className="font-body text-sm text-white/60 mt-1">Connecting phone call...</p>
          </div>

          <div className="flex flex-col items-center gap-8 mb-12">
            {/* End Call Button */}
            <button
              onClick={() => setShowCall(false)}
              className="w-16 h-16 rounded-full bg-red-600 flex items-center justify-center active:scale-90 transition-transform cursor-pointer shadow-lg"
            >
              <span className="material-symbols-outlined text-white text-3xl">call_end</span>
            </button>
          </div>
        </div>
      )}

      {/* CUSTOMER CHAT OVERLAY */}
      {showChat && (
        <div className="fixed inset-0 bg-surface z-[250] flex flex-col justify-between animate-fade-in">
          {/* Chat Header */}
          <header className="bg-primary-container text-white px-6 py-4 flex justify-between items-center shadow-md">
            <div className="flex items-center gap-3">
              <button onClick={() => setShowChat(false)} className="text-white flex items-center justify-center cursor-pointer">
                <span className="material-symbols-outlined">arrow_back</span>
              </button>
              <div className="flex flex-col">
                <span className="font-bold text-base">{trip?.customerName || 'Oluwaseun K.'}</span>
                <span className="text-[10px] text-secondary-container font-semibold uppercase tracking-wider">Customer</span>
              </div>
            </div>
            <button onClick={() => { setShowChat(false); setShowCall(true); }} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center cursor-pointer">
              <span className="material-symbols-outlined text-white">call</span>
            </button>
          </header>

          {/* Message Stream */}
          <div className="flex-grow p-4 overflow-y-auto space-y-4 flex flex-col">
            {chatMessages.map(msg => (
              <div
                key={msg.id}
                className={`flex flex-col max-w-[85%] ${
                  msg.sender === 'driver' ? 'self-end items-end' : 'self-start items-start'
                }`}
              >
                <div
                  className={`p-4 rounded-xl shadow-sm ${
                    msg.sender === 'driver'
                      ? 'bg-primary-container text-white rounded-br-none'
                      : 'bg-surface-container-high text-on-surface rounded-bl-none'
                  }`}
                >
                  <p className="text-sm font-medium leading-relaxed">{msg.text}</p>
                </div>
                <span className="text-[9px] text-on-surface-variant mt-1 px-1">{msg.time}</span>
              </div>
            ))}
          </div>

          {/* Quick reply chips */}
          <div className="px-4 py-2 bg-surface-container-lowest border-t flex gap-2 overflow-x-auto no-scrollbar">
            {["I'm at your location", "On my way", "Please come outside", "I have arrived"].map(chip => (
              <button
                key={chip}
                onClick={() => setTypedMessage(chip)}
                className="whitespace-nowrap px-3.5 py-1.5 rounded-full bg-surface-container-low text-primary text-xs font-semibold border border-outline-variant/20 hover:bg-surface-container-high transition-colors cursor-pointer"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Input Area */}
          <form onSubmit={handleSendMessage} className="p-4 bg-surface-container-lowest flex items-center gap-3 border-t border-surface-container">
            <input
              type="text"
              value={typedMessage}
              onChange={(e) => setTypedMessage(e.target.value)}
              placeholder={`Type message to ${trip?.customerName?.split(' ')[0] || 'Customer'}...`}
              className="flex-grow bg-surface-container-low border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary-container text-sm outline-none"
            />
            <button
              type="submit"
              className="w-12 h-12 rounded-xl bg-secondary-container text-on-secondary-container flex items-center justify-center shadow active:scale-95 transition-transform cursor-pointer"
            >
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>send</span>
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export default DriverTripManagement;

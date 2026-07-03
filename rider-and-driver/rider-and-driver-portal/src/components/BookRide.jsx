import React, { useState, useEffect } from 'react';
import InteractiveMap from './InteractiveMap';

const RIDE_CLASSES = [
  { id: 'moto', label: 'JLF Moto', desc: 'Motorcycle taxi, fast traffic bypass', base: 300, icon: 'moped', color: '#fc820c' },
  { id: 'ride', label: 'JLF Ride', desc: 'Comfortable economy sedan', base: 800, icon: 'local_taxi', color: '#002651' },
  { id: 'comfort', label: 'JLF Comfort', desc: 'Premium executive ride', base: 1500, icon: 'minor_crash', color: '#00470e' }
];

export default function BookRide({ onNavigate }) {
  const [pickup, setPickup] = useState('Oke-Fia Road, Osogbo');
  const [destination, setDestination] = useState('Osogbo GRA Exclusive');
  const [selectedClass, setSelectedClass] = useState('ride');
  
  const [isBooking, setIsBooking] = useState(false);
  const [bookingStep, setBookingStep] = useState('input'); // 'input' | 'searching' | 'matched'
  const [driver, setDriver] = useState(null);

  const activeClass = RIDE_CLASSES.find((r) => r.id === selectedClass);
  const calculatedFare = activeClass ? activeClass.base + 250 : 1050; // simple mock fare calculation

  const handleBook = () => {
    setBookingStep('searching');
    setIsBooking(true);
    
    // Simulate finding a matching driver
    setTimeout(() => {
      setBookingStep('matched');
      setDriver({
        name: 'Tunde Bakare',
        rating: '4.9',
        plate: 'OS-104-B3',
        vehicle: 'Toyota Corolla (Silver)',
        phone: '+234 809 555 6666',
        avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBPqDGnnQjhd1FKf1USC9NOHgEsQKHem6yRTobhBR4Kw7eURfzdrcQowVY6n2YMomkP1iWaeFI2DdjViSQf0LrpRvrnmzx4JK6j9j6AUp3S4s2K5rVDghwRv_o2KGbjNMmFNLSPXy3EiQBrDALdwfeqXAXwP10u4UkZ5Qkd6CfsMGUxGGI0d5DDWT3CFXce9fbXZeMR2hHh9XbRPKm6yo5zlfFKdJdaZmkI9DsXFolG7JAIpJE4pNh2PcsxilbpMs5sgKPXXRvz0upp'
      });
    }, 2000);
  };

  const handleCancel = () => {
    setIsBooking(false);
    setBookingStep('input');
    setDriver(null);
  };

  return (
    <div className="bg-background text-on-surface font-body w-full relative min-h-screen flex flex-col">
      {/* TopAppBar */}
      <header className="w-full top-0 sticky bg-primary-container z-45 flex items-center px-4 h-16 shadow-md text-on-primary">
        <button
          onClick={() => onNavigate('home')}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-on-primary hover:opacity-85 active:scale-95 cursor-pointer mr-3"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="font-headline font-bold text-xl select-none">Book JLF Ride</h1>
      </header>

      {/* Main Grid */}
      <main className="flex-1 relative flex flex-col pb-24 lg:flex-row h-[calc(100vh-4rem)]">
        
        {/* Left Side: Forms */}
        <section className="w-full lg:w-[450px] bg-surface-container-lowest border-r border-outline-variant/10 p-5 flex flex-col justify-between overflow-y-auto no-scrollbar z-10 shadow-xl">
          {bookingStep === 'input' && (
            <div className="space-y-6">
              <h2 className="text-lg font-headline font-black text-primary uppercase">Where are we going?</h2>
              
              {/* Pickup & Destination */}
              <div className="space-y-4 bg-surface-container-low p-4 rounded-2xl border border-outline-variant/10">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-secondary-container">radio_button_checked</span>
                  <div className="flex-1">
                    <span className="text-[9px] font-bold text-outline uppercase block">Pickup Location</span>
                    <input 
                      type="text" 
                      value={pickup}
                      onChange={(e) => setPickup(e.target.value)}
                      className="w-full text-xs font-semibold bg-transparent border-none outline-none focus:ring-0 text-on-surface p-0"
                    />
                  </div>
                </div>
                <div className="h-[1px] bg-outline-variant/30 ml-8" />
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary">location_on</span>
                  <div className="flex-1">
                    <span className="text-[9px] font-bold text-outline uppercase block">Dropoff Destination</span>
                    <input 
                      type="text" 
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      className="w-full text-xs font-semibold bg-transparent border-none outline-none focus:ring-0 text-on-surface p-0"
                    />
                  </div>
                </div>
              </div>

              {/* Ride Class Selection */}
              <div className="space-y-3">
                <span className="text-xs font-bold text-outline uppercase tracking-wider block">Select Ride Class</span>
                <div className="space-y-2">
                  {RIDE_CLASSES.map((rc) => {
                    const isSelected = selectedClass === rc.id;
                    return (
                      <div 
                        key={rc.id}
                        onClick={() => setSelectedClass(rc.id)}
                        className={`p-4 rounded-xl border flex items-center justify-between gap-4 cursor-pointer transition-all ${
                          isSelected 
                            ? 'bg-primary-container/15 border-secondary-container shadow-md' 
                            : 'bg-surface-container-low border-outline-variant/20 hover:border-outline'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="material-symbols-outlined text-primary text-2xl">{rc.icon}</span>
                          <div>
                            <h4 className="text-xs font-black text-primary leading-tight">{rc.label}</h4>
                            <p className="text-[10px] text-outline font-semibold mt-0.5">{rc.desc}</p>
                          </div>
                        </div>
                        <span className="text-xs font-black text-primary">₦{(rc.base + 250).toLocaleString()}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Book Action */}
              <div className="pt-4 border-t border-outline-variant/10 flex justify-between items-center">
                <div>
                  <span className="text-[9px] font-bold text-outline uppercase tracking-wider block">Estimated Fare</span>
                  <span className="text-lg font-headline font-black text-primary">₦{calculatedFare.toLocaleString()}</span>
                </div>
                <button 
                  onClick={handleBook}
                  className="bg-secondary-container hover:bg-secondary text-on-secondary-container font-black text-sm px-6 py-3 rounded-xl transition-all cursor-pointer shadow-lg shadow-secondary-container/20"
                >
                  Book JLF Ride
                </button>
              </div>
            </div>
          )}

          {bookingStep === 'searching' && (
            <div className="flex flex-col items-center justify-center text-center py-20 gap-4 flex-1">
              <div className="h-16 w-16 bg-primary-container/10 rounded-2xl flex items-center justify-center text-primary relative">
                <span className="material-symbols-outlined text-3xl animate-bounce">local_taxi</span>
                <span className="absolute inset-0 rounded-2xl border-2 border-primary border-t-transparent animate-spin"></span>
              </div>
              <div>
                <h3 className="text-base font-headline font-bold text-primary">Matching with Nearest Driver...</h3>
                <p className="text-xs text-on-surface-variant mt-1.5 leading-relaxed">Finding you a verified JLF partner in the Osogbo hub.</p>
              </div>
              <button 
                onClick={handleCancel}
                className="border border-error/30 hover:bg-error/5 text-error font-bold text-xs px-4 py-2.5 rounded-xl cursor-pointer transition-all mt-4"
              >
                Cancel Booking
              </button>
            </div>
          )}

          {bookingStep === 'matched' && driver && (
            <div className="space-y-6 flex-1 flex flex-col justify-between">
              <div className="space-y-5">
                <div className="flex justify-between items-center border-b border-outline-variant/10 pb-4">
                  <div>
                    <h3 className="text-base font-headline font-bold text-primary">Driver is Arriving</h3>
                    <p className="text-[10px] text-outline font-semibold uppercase tracking-wider mt-0.5">ETA: 3 Mins</p>
                  </div>
                  <span className="bg-tertiary-fixed-dim/20 text-on-tertiary-fixed-variant text-[10px] font-bold px-3 py-1 rounded-full animate-pulse">
                    On Route
                  </span>
                </div>

                {/* Driver Card */}
                <div className="p-4 bg-surface-container-low border border-outline-variant/15 rounded-2xl flex items-center gap-4">
                  <img src={driver.avatar} alt="Driver avatar" className="w-14 h-14 rounded-xl object-cover border border-outline-variant/30" />
                  <div className="flex-1 space-y-1">
                    <h4 className="text-xs font-black text-primary">{driver.name}</h4>
                    <p className="text-[10px] text-on-surface-variant font-semibold">{driver.vehicle}</p>
                    <span className="text-[10px] text-outline font-black bg-surface-container-highest px-2 py-0.5 rounded-md">
                      Plate: {driver.plate}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-black text-secondary-container flex items-center gap-0.5">
                      <span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                      {driver.rating}
                    </span>
                  </div>
                </div>

                {/* Trip summary */}
                <div className="space-y-2 text-xs font-semibold text-on-surface-variant bg-surface-container-low/50 p-4 rounded-xl border border-outline-variant/10">
                  <div className="flex justify-between">
                    <span>Pickup:</span>
                    <span className="font-bold text-on-surface">{pickup}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Dropoff:</span>
                    <span className="font-bold text-on-surface">{destination}</span>
                  </div>
                  <div className="flex justify-between border-t border-outline-variant/10 pt-2 font-black text-primary">
                    <span>Price Settled:</span>
                    <span>₦{calculatedFare.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-outline-variant/10">
                <button 
                  onClick={() => alert(`Calling driver ${driver.name} at ${driver.phone}...`)}
                  className="flex items-center justify-center gap-1.5 py-3 border border-outline-variant/30 rounded-xl text-xs font-bold text-primary hover:bg-surface-container-low transition-all cursor-pointer"
                >
                  <span className="material-symbols-outlined text-sm">phone</span>
                  Call Driver
                </button>
                <button 
                  onClick={handleCancel}
                  className="bg-error text-on-error hover:bg-on-error-container font-bold text-xs py-3 rounded-xl transition-all cursor-pointer shadow-md shadow-error/25 text-center"
                >
                  Cancel Ride
                </button>
              </div>
            </div>
          )}
        </section>

        {/* Right Side: Map Canvas */}
        <section className="flex-grow h-[350px] lg:h-full relative z-0">
          <InteractiveMap 
            center={[7.7826, 4.5473]}
            zoom={14}
            markers={
              bookingStep === 'matched' 
                ? [
                    { position: [7.7826, 4.5473], icon: 'location_on', color: '#fc820c' }, // pickup
                    { position: [7.7850, 4.5510], icon: 'local_taxi', color: '#002651' }  // driver
                  ]
                : [
                    { position: [7.7826, 4.5473], icon: 'location_on', color: '#fc820c' }
                  ]
            }
          />
        </section>

      </main>
    </div>
  );
}

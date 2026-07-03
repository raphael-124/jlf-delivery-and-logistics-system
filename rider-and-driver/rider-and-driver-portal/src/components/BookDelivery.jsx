import React, { useState } from 'react';
import InteractiveMap from './InteractiveMap';

const CARRIER_CLASSES = [
  { id: 'bike', label: 'JLF Bike Dispatch', desc: 'Fast, secure bike courier for meals/parcels', base: 350, icon: 'moped', color: '#fc820c' },
  { id: 'van', label: 'JLF Van Dispatch', desc: 'Secure van for bulk supply loads/large crates', base: 1500, icon: 'local_shipping', color: '#002651' }
];

export default function BookDelivery({ onNavigate }) {
  const [pickup, setPickup] = useState('Mama Cass Kitchen, Osogbo');
  const [destination, setDestination] = useState('Oke-Fia Residential Sector');
  const [packageDetails, setPackageDetails] = useState('Box of Hot Jollof Rice & Plantain');
  const [selectedClass, setSelectedClass] = useState('bike');
  
  const [isBooking, setIsBooking] = useState(false);
  const [bookingStep, setBookingStep] = useState('input'); // 'input' | 'searching' | 'matched'
  const [courier, setCourier] = useState(null);

  const activeClass = CARRIER_CLASSES.find((c) => c.id === selectedClass);
  const calculatedFee = activeClass ? activeClass.base + 150 : 500;

  const handleBook = () => {
    setBookingStep('searching');
    setIsBooking(true);
    
    // Simulate finding a matching courier
    setTimeout(() => {
      setBookingStep('matched');
      setCourier({
        name: 'Kabiru Sanusi',
        rating: '4.8',
        plate: 'OS-920-XY',
        vehicle: 'Yamaha Moped (Red)',
        phone: '+234 812 444 8888',
        avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBPqDGnnQjhd1FKf1USC9NOHgEsQKHem6yRTobhBR4Kw7eURfzdrcQowVY6n2YMomkP1iWaeFI2DdjViSQf0LrpRvrnmzx4JK6j9j6AUp3S4s2K5rVDghwRv_o2KGbjNMmFNLSPXy3EiQBrDALdwfeqXAXwP10u4UkZ5Qkd6CfsMGUxGGI0d5DDWT3CFXce9fbXZeMR2hHh9XbRPKm6yo5zlfFKdJdaZmkI9DsXFolG7JAIpJE4pNh2PcsxilbpMs5sgKPXXRvz0upp'
      });
    }, 2000);
  };

  const handleCancel = () => {
    setIsBooking(false);
    setBookingStep('input');
    setCourier(null);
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
        <h1 className="font-headline font-bold text-xl select-none">Request JLF Dispatch</h1>
      </header>

      {/* Main Grid */}
      <main className="flex-1 relative flex flex-col pb-24 lg:flex-row h-[calc(100vh-4rem)]">
        
        {/* Left Side: Forms */}
        <section className="w-full lg:w-[450px] bg-surface-container-lowest border-r border-outline-variant/10 p-5 flex flex-col justify-between overflow-y-auto no-scrollbar z-10 shadow-xl">
          {bookingStep === 'input' && (
            <div className="space-y-6">
              <h2 className="text-lg font-headline font-black text-primary uppercase">Parcel Delivery Setup</h2>
              
              {/* Pickup & Destination */}
              <div className="space-y-4 bg-surface-container-low p-4 rounded-2xl border border-outline-variant/10">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-secondary-container">store</span>
                  <div className="flex-1">
                    <span className="text-[9px] font-bold text-outline uppercase block">Sender Pickup Address</span>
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
                    <span className="text-[9px] font-bold text-outline uppercase block">Recipient Dropoff Address</span>
                    <input 
                      type="text" 
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      className="w-full text-xs font-semibold bg-transparent border-none outline-none focus:ring-0 text-on-surface p-0"
                    />
                  </div>
                </div>
              </div>

              {/* Package Details */}
              <div className="flex flex-col gap-1.5 bg-surface-container-low p-4 rounded-2xl border border-outline-variant/10">
                <label className="text-[9px] font-bold text-outline uppercase tracking-wider">Package Description</label>
                <input 
                  type="text" 
                  value={packageDetails}
                  onChange={(e) => setPackageDetails(e.target.value)}
                  className="w-full text-xs font-semibold bg-transparent border-none outline-none focus:ring-0 text-on-surface p-0"
                  placeholder="e.g. Food boxes, Documents, Apparel"
                />
              </div>

              {/* Carrier Selection */}
              <div className="space-y-3">
                <span className="text-xs font-bold text-outline uppercase tracking-wider block">Carrier Type</span>
                <div className="space-y-2">
                  {CARRIER_CLASSES.map((cc) => {
                    const isSelected = selectedClass === cc.id;
                    return (
                      <div 
                        key={cc.id}
                        onClick={() => setSelectedClass(cc.id)}
                        className={`p-4 rounded-xl border flex items-center justify-between gap-4 cursor-pointer transition-all ${
                          isSelected 
                            ? 'bg-primary-container/15 border-secondary-container shadow-md' 
                            : 'bg-surface-container-low border-outline-variant/20 hover:border-outline'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="material-symbols-outlined text-primary text-2xl">{cc.icon}</span>
                          <div>
                            <h4 className="text-xs font-black text-primary leading-tight">{cc.label}</h4>
                            <p className="text-[10px] text-outline font-semibold mt-0.5">{cc.desc}</p>
                          </div>
                        </div>
                        <span className="text-xs font-black text-primary">₦{(cc.base + 150).toLocaleString()}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Book Action */}
              <div className="pt-4 border-t border-outline-variant/10 flex justify-between items-center">
                <div>
                  <span className="text-[9px] font-bold text-outline uppercase tracking-wider block">Delivery Fee</span>
                  <span className="text-lg font-headline font-black text-primary">₦{calculatedFee.toLocaleString()}</span>
                </div>
                <button 
                  onClick={handleBook}
                  className="bg-secondary-container hover:bg-secondary text-on-secondary-container font-black text-sm px-6 py-3 rounded-xl transition-all cursor-pointer shadow-lg shadow-secondary-container/20"
                >
                  Request Dispatch
                </button>
              </div>
            </div>
          )}

          {bookingStep === 'searching' && (
            <div className="flex flex-col items-center justify-center text-center py-20 gap-4 flex-1">
              <div className="h-16 w-16 bg-primary-container/10 rounded-2xl flex items-center justify-center text-primary relative">
                <span className="material-symbols-outlined text-3xl animate-bounce">moped</span>
                <span className="absolute inset-0 rounded-2xl border-2 border-primary border-t-transparent animate-spin"></span>
              </div>
              <div>
                <h3 className="text-base font-headline font-bold text-primary">Calling Nearest Dispatch Rider...</h3>
                <p className="text-xs text-on-surface-variant mt-1.5 leading-relaxed">Finding you a matching courier to supply your goods.</p>
              </div>
              <button 
                onClick={handleCancel}
                className="border border-error/30 hover:bg-error/5 text-error font-bold text-xs px-4 py-2.5 rounded-xl cursor-pointer transition-all mt-4"
              >
                Cancel Dispatch
              </button>
            </div>
          )}

          {bookingStep === 'matched' && courier && (
            <div className="space-y-6 flex-1 flex flex-col justify-between">
              <div className="space-y-5">
                <div className="flex justify-between items-center border-b border-outline-variant/10 pb-4">
                  <div>
                    <h3 className="text-base font-headline font-bold text-primary">Courier Assigned</h3>
                    <p className="text-[10px] text-outline font-semibold uppercase tracking-wider mt-0.5">Arriving at Merchant Store</p>
                  </div>
                  <span className="bg-tertiary-fixed-dim/20 text-on-tertiary-fixed-variant text-[10px] font-bold px-3 py-1 rounded-full animate-pulse">
                    En Route
                  </span>
                </div>

                {/* Courier Card */}
                <div className="p-4 bg-surface-container-low border border-outline-variant/15 rounded-2xl flex items-center gap-4">
                  <img src={courier.avatar} alt="Courier avatar" className="w-14 h-14 rounded-xl object-cover border border-outline-variant/30" />
                  <div className="flex-1 space-y-1">
                    <h4 className="text-xs font-black text-primary">{courier.name}</h4>
                    <p className="text-[10px] text-on-surface-variant font-semibold">{courier.vehicle}</p>
                    <span className="text-[10px] text-outline font-black bg-surface-container-highest px-2 py-0.5 rounded-md">
                      Plate: {courier.plate}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-black text-secondary-container flex items-center gap-0.5">
                      <span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                      {courier.rating}
                    </span>
                  </div>
                </div>

                {/* Package summary */}
                <div className="space-y-2 text-xs font-semibold text-on-surface-variant bg-surface-container-low/50 p-4 rounded-xl border border-outline-variant/10">
                  <div className="flex justify-between">
                    <span>Package description:</span>
                    <span className="font-bold text-on-surface">{packageDetails}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Pickup From:</span>
                    <span className="font-bold text-on-surface">{pickup}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Deliver To:</span>
                    <span className="font-bold text-on-surface">{destination}</span>
                  </div>
                  <div className="flex justify-between border-t border-outline-variant/10 pt-2 font-black text-primary">
                    <span>Delivery Fee Settled:</span>
                    <span>₦{calculatedFee.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-outline-variant/10">
                <button 
                  onClick={() => alert(`Calling courier ${courier.name} at ${courier.phone}...`)}
                  className="flex items-center justify-center gap-1.5 py-3 border border-outline-variant/30 rounded-xl text-xs font-bold text-primary hover:bg-surface-container-low transition-all cursor-pointer"
                >
                  <span className="material-symbols-outlined text-sm">phone</span>
                  Call Courier
                </button>
                <button 
                  onClick={handleCancel}
                  className="bg-error text-on-error hover:bg-on-error-container font-bold text-xs py-3 rounded-xl transition-all cursor-pointer shadow-md shadow-error/25 text-center"
                >
                  Cancel Delivery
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
                    { position: [7.7826, 4.5473], icon: 'store', color: '#fc820c' }, // merchant
                    { position: [7.7845, 4.5490], icon: 'moped', color: '#002651' }, // courier
                    { position: [7.7880, 4.5580], icon: 'location_on', color: '#00470e' } // dropoff
                  ]
                : [
                    { position: [7.7826, 4.5473], icon: 'store', color: '#fc820c' }
                  ]
            }
          />
        </section>

      </main>
    </div>
  );
}

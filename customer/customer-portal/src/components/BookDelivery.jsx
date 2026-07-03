import React, { useState, useEffect, useMemo } from 'react';
import InteractiveMap from './InteractiveMap';
import { useToast } from './ToastProvider';

const LOCATION_COORDINATES = {
  'osogbo': [7.7826, 4.5473],
  'oke-fia': [7.7826, 4.5473],
  'gra': [7.7880, 4.5580],
  'ile-ife': [7.5256, 4.5244],
  'ife': [7.5256, 4.5244],
  'ilesa': [7.6292, 4.7417],
  'ede': [7.7333, 4.4333]
};

function calculateHaversineDistance(coords1, coords2) {
  const R = 6371; // Earth radius in km
  const dLat = (coords2[0] - coords1[0]) * Math.PI / 180;
  const dLon = (coords2[1] - coords1[1]) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(coords1[0] * Math.PI / 180) * Math.cos(coords2[0] * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c; // Distance in km
}

const PRESET_PLACES = [
  'Oke-Fia Road, Osogbo',
  'Osogbo GRA Exclusive',
  'Mama Cass Restaurant, Osogbo',
  'Olaiya Junction, Osogbo',
  'OAU Campus, Ile-Ife',
  'Federal Poly, Ede',
  'Ilesa Hub, Osun',
  'Aiyetoro, Osogbo',
  'Lagos Airport Terminal 2'
];

function resolveCoordinates(address) {
  const lower = address.toLowerCase().trim();
  for (const [key, coords] of Object.entries(LOCATION_COORDINATES)) {
    if (lower.includes(key)) return coords;
  }
  // Deterministic mock coordinate generator based on input string
  let hash = 0;
  for (let i = 0; i < address.length; i++) {
    hash = address.charCodeAt(i) + ((hash << 5) - hash);
  }
  // Generate lat/lng offset between -0.3 and +0.3 degrees (approx 30km offset)
  const latOffset = ((hash % 100) / 333);
  const lngOffset = (((hash >> 8) % 100) / 333);
  return [7.7826 + latOffset, 4.5473 + lngOffset];
}

export default function BookDelivery({ onNavigate }) {
  const [pickup, setPickup] = useState('Mama Cass Restaurant, Osogbo');
  const [destination, setDestination] = useState('Oke-Fia Residential Area');
  const [packageDetails, setPackageDetails] = useState('Hot Lunch Pack (Rice & Chicken)');
  const [selectedClass, setSelectedClass] = useState('bike');
  const [showPickupSuggestions, setShowPickupSuggestions] = useState(false);
  const [showDestSuggestions, setShowDestSuggestions] = useState(false);
  
  const [isBooking, setIsBooking] = useState(false);
  const [bookingStep, setBookingStep] = useState('input'); // 'input' | 'searching' | 'matched' | 'in_transit' | 'completed' | 'rating'
  const [courier, setCourier] = useState(null);
  const [courierPos, setCourierPos] = useState([7.7860, 4.5500]);
  const [paymentMode, setPaymentMode] = useState('card');
  const [ratingScore, setRatingScore] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const showToast = useToast();

  // Dynamic coordinates and distance calculations
  const pickupCoords = useMemo(() => resolveCoordinates(pickup), [pickup]);
  const destCoords = useMemo(() => resolveCoordinates(destination), [destination]);
  const tripDistance = useMemo(() => {
    const d = calculateHaversineDistance(pickupCoords, destCoords);
    return d < 0.1 ? 1.2 : d; // Minimum 1.2km
  }, [pickupCoords, destCoords]);

  // Pricing models: base rate + fee per km
  const CARRIER_CLASSES_DYNAMIC = useMemo(() => [
    { id: 'bike', label: 'JLF Bike Dispatch', desc: 'Fast, secure bike courier for meals/parcels', base: 350, perKm: 100, icon: 'moped', color: '#fc820c' },
    { id: 'van', label: 'JLF Van Courier', desc: 'Covered mini-van for box packages/groceries', base: 1000, perKm: 200, icon: 'local_shipping', color: '#002651' },
    { id: 'truck', label: 'JLF Freight Truck', desc: 'Heavy payload truck for furniture/appliances', base: 3500, perKm: 400, icon: 'local_cargo_apron', color: '#00470e' }
  ], []);

  const activeClass = CARRIER_CLASSES_DYNAMIC.find((c) => c.id === selectedClass);
  const calculatedFee = useMemo(() => {
    if (!activeClass) return 500;
    return activeClass.base + Math.round(tripDistance * activeClass.perKm);
  }, [activeClass, tripDistance]);

  // Pre-fill route handlers
  const handleSelectPreset = (pAddr, dAddr) => {
    setPickup(pAddr);
    setDestination(dAddr);
    showToast(`Route updated! Estimated distance: ${calculateHaversineDistance(resolveCoordinates(pAddr), resolveCoordinates(dAddr)).toFixed(1)} km`, 'info');
  };

  useEffect(() => {
    let interval;
    if (bookingStep === 'matched') {
      // Courier starts near pickup
      setCourierPos([pickupCoords[0] + 0.005, pickupCoords[1] + 0.005]);
      interval = setInterval(() => {
        setCourierPos((prev) => {
          const latDiff = pickupCoords[0] - prev[0];
          const lngDiff = pickupCoords[1] - prev[1];
          if (Math.abs(latDiff) < 0.0002 && Math.abs(lngDiff) < 0.0002) {
            clearInterval(interval);
            showToast('Courier has picked up your parcel from the store!', 'success');
            setTimeout(() => {
              setBookingStep('in_transit');
            }, 1500);
            return pickupCoords;
          }
          return [prev[0] + latDiff * 0.15, prev[1] + lngDiff * 0.15];
        });
      }, 1000);
    } else if (bookingStep === 'in_transit') {
      interval = setInterval(() => {
        setCourierPos((prev) => {
          const latDiff = destCoords[0] - prev[0];
          const lngDiff = destCoords[1] - prev[1];
          if (Math.abs(latDiff) < 0.0002 && Math.abs(lngDiff) < 0.0002) {
            clearInterval(interval);
            showToast('Your package has been delivered successfully!', 'success');
            setTimeout(() => {
              setBookingStep('completed');
            }, 1500);
            return destCoords;
          }
          return [prev[0] + latDiff * 0.15, prev[1] + lngDiff * 0.15];
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [bookingStep, showToast, pickupCoords, destCoords]);

  useEffect(() => {
    const handleStorage = (e) => {
      if (e.key === 'jlf_booking_response' && e.newValue) {
        const response = JSON.parse(e.newValue);
        if (response.status === 'accepted') {
          if (window.activeBookingTimeout) {
            clearTimeout(window.activeBookingTimeout);
          }
          setCourier(response.driver); // Bind dynamic driver accepted
          setBookingStep('matched');
          showToast('Courier matched in real-time!', 'success');
        }
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [showToast]);

  const handleBook = () => {
    setBookingStep('searching');
    setIsBooking(true);
    
    const booking = {
      id: Math.floor(Math.random() * 10000),
      type: 'delivery',
      pickup: pickup,
      destination: destination,
      distance: tripDistance,
      fare: calculatedFee
    };
    
    // Broadcast booking request
    localStorage.setItem('jlf_active_booking', JSON.stringify(booking));
    localStorage.removeItem('jlf_booking_response');

    // Simulate auto-accept fallback after 6 seconds in case Driver Portal isn't open
    const fallbackTimeout = setTimeout(() => {
      const currentResponse = localStorage.getItem('jlf_booking_response');
      if (!currentResponse) {
        setCourier({
          name: 'Kabiru Sanusi',
          rating: '4.8',
          plate: 'OS-920-XY',
          vehicle: 'Yamaha Moped (Red)',
          phone: '+234 812 444 8888',
          avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBPqDGnnQjhd1FKf1USC9NOHgEsQKHem6yRTobhBR4Kw7eURfzdrcQowVY6n2YMomkP1iWaeFI2DdjViSQf0LrpRvrnmzx4JK6j9j6AUp3S4s2K5rVDghwRv_o2KGbjNMmFNLSPXy3EiQBrDALdwfeqXAXwP10u4UkZ5Qkd6CfsMGUxGGI0d5DDWT3CFXce9fbXZeMR2hHh9XbRPKm6yo5zlfFKdJdaZmkI9DsXFolG7JAIpJE4pNh2PcsxilbpMs5sgKPXXRvz0upp'
        });
        setBookingStep('matched');
        showToast('Courier matched (Simulator Mode)!', 'success');
      }
    }, 6000);

    window.activeBookingTimeout = fallbackTimeout;
  };

  const handleCancel = () => {
    setIsBooking(false);
    setBookingStep('input');
    setCourier(null);
    setCourierPos([7.7860, 4.5500]);
    localStorage.removeItem('jlf_active_booking');
    localStorage.removeItem('jlf_booking_response');
    if (window.activeBookingTimeout) {
      clearTimeout(window.activeBookingTimeout);
    }
  };

  const handleSubmitRating = () => {
    showToast(`Thank you! Review submitted with ${ratingScore} stars.`, 'success');
    handleCancel();
    onNavigate('home');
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
              
              {/* Pickup & Destination Inputs */}
              <div className="space-y-4 bg-surface-container-low p-4 rounded-2xl border border-outline-variant/10">
                <div className="flex items-center gap-3 relative">
                  <span className="material-symbols-outlined text-secondary-container flex-shrink-0">store</span>
                  <div className="flex-grow relative">
                    <span className="text-[9px] font-bold text-outline uppercase block">Sender Pickup Address</span>
                    <input 
                      type="text" 
                      value={pickup}
                      onChange={(e) => {
                        setPickup(e.target.value);
                        setShowPickupSuggestions(true);
                      }}
                      onFocus={() => setShowPickupSuggestions(true)}
                      onBlur={() => setTimeout(() => setShowPickupSuggestions(false), 200)}
                      className="w-full text-xs font-semibold bg-transparent border-none outline-none focus:ring-0 text-on-surface p-0"
                    />
                    {showPickupSuggestions && (
                      <div className="absolute left-0 right-0 top-12 bg-surface-container-high border border-outline-variant/20 rounded-xl shadow-xl max-h-48 overflow-y-auto z-50 text-xs no-scrollbar">
                        {PRESET_PLACES.filter(p => p.toLowerCase().includes(pickup.toLowerCase())).map((place, idx) => (
                          <div 
                            key={idx}
                            onClick={() => {
                              setPickup(place);
                              setShowPickupSuggestions(false);
                            }}
                            className="px-4 py-2.5 hover:bg-primary-container/10 cursor-pointer border-b border-outline-variant/5 text-on-surface font-semibold"
                          >
                            {place}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                <div className="h-[1px] bg-outline-variant/30 ml-8" />
                <div className="flex items-center gap-3 relative">
                  <span className="material-symbols-outlined text-primary flex-shrink-0">location_on</span>
                  <div className="flex-grow relative">
                    <span className="text-[9px] font-bold text-outline uppercase block">Recipient Dropoff Address</span>
                    <input 
                      type="text" 
                      value={destination}
                      onChange={(e) => {
                        setDestination(e.target.value);
                        setShowDestSuggestions(true);
                      }}
                      onFocus={() => setShowDestSuggestions(true)}
                      onBlur={() => setTimeout(() => setShowDestSuggestions(false), 200)}
                      className="w-full text-xs font-semibold bg-transparent border-none outline-none focus:ring-0 text-on-surface p-0"
                    />
                    {showDestSuggestions && (
                      <div className="absolute left-0 right-0 top-12 bg-surface-container-high border border-outline-variant/20 rounded-xl shadow-xl max-h-48 overflow-y-auto z-50 text-xs no-scrollbar">
                        {PRESET_PLACES.filter(p => p.toLowerCase().includes(destination.toLowerCase())).map((place, idx) => (
                          <div 
                            key={idx}
                            onClick={() => {
                              setDestination(place);
                              setShowDestSuggestions(false);
                            }}
                            className="px-4 py-2.5 hover:bg-primary-container/10 cursor-pointer border-b border-outline-variant/5 text-on-surface font-semibold"
                          >
                            {place}
                          </div>
                        ))}
                      </div>
                    )}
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

              {/* Preset Route Chips */}
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-outline uppercase tracking-wider block">Popular Routes</span>
                <div className="flex flex-wrap gap-1.5">
                  <button 
                    type="button"
                    onClick={() => handleSelectPreset('Mama Cass Restaurant, Osogbo', 'Osogbo GRA Exclusive')}
                    className="bg-surface-container-low hover:bg-surface-container-high border border-outline-variant/10 text-[9px] font-bold px-2.5 py-1.5 rounded-lg cursor-pointer"
                  >
                    Mama Cass ➔ GRA (2.5km)
                  </button>
                  <button 
                    type="button"
                    onClick={() => handleSelectPreset('Osogbo Center', 'Ile-Ife Campus')}
                    className="bg-surface-container-low hover:bg-surface-container-high border border-outline-variant/10 text-[9px] font-bold px-2.5 py-1.5 rounded-lg cursor-pointer"
                  >
                    Osogbo ➔ Ile-Ife (44km)
                  </button>
                  <button 
                    type="button"
                    onClick={() => handleSelectPreset('Osogbo Center', 'Ilesa Hub')}
                    className="bg-surface-container-low hover:bg-surface-container-high border border-outline-variant/10 text-[9px] font-bold px-2.5 py-1.5 rounded-lg cursor-pointer"
                  >
                    Osogbo ➔ Ilesa (32km)
                  </button>
                  <button 
                    type="button"
                    onClick={() => handleSelectPreset('Osogbo Center', 'Ede Hub')}
                    className="bg-surface-container-low hover:bg-surface-container-high border border-outline-variant/10 text-[9px] font-bold px-2.5 py-1.5 rounded-lg cursor-pointer"
                  >
                    Osogbo ➔ Ede (15km)
                  </button>
                </div>
              </div>

              {/* Carrier Selection */}
              <div className="space-y-3">
                <span className="text-xs font-bold text-outline uppercase tracking-wider block">Carrier Type</span>
                <div className="space-y-2">
                  {CARRIER_CLASSES_DYNAMIC.map((cc) => {
                    const isSelected = selectedClass === cc.id;
                    const dynamicPrice = cc.base + Math.round(tripDistance * cc.perKm);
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
                        <span className="text-xs font-black text-primary">₦{dynamicPrice.toLocaleString()}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Book Action */}
              <div className="pt-4 border-t border-outline-variant/10 flex justify-between items-center">
                <div>
                  <span className="text-[9px] font-bold text-outline uppercase tracking-wider block">Delivery Fee ({tripDistance.toFixed(1)} km)</span>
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
            <div className="space-y-6 flex-1 flex flex-col justify-between animate-toast-in">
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

          {bookingStep === 'in_transit' && courier && (
            <div className="space-y-6 flex-1 flex flex-col justify-between">
              <div className="space-y-5">
                <div className="flex justify-between items-center border-b border-outline-variant/10 pb-4">
                  <div>
                    <h3 className="text-base font-headline font-bold text-primary">Parcel In Transit</h3>
                    <p className="text-[10px] text-outline font-semibold uppercase tracking-wider mt-0.5">ETA: 3 Mins</p>
                  </div>
                  <span className="bg-primary/20 text-primary text-[10px] font-bold px-3 py-1 rounded-full animate-pulse">
                    On Board
                  </span>
                </div>

                {/* Courier Card */}
                <div className="p-4 bg-surface-container-low border border-outline-variant/15 rounded-2xl flex items-center gap-4">
                  <img src={courier.avatar} alt="Courier avatar" className="w-14 h-14 rounded-xl object-cover border border-outline-variant/30" />
                  <div className="flex-grow space-y-1">
                    <h4 className="text-xs font-black text-primary">{courier.name}</h4>
                    <p className="text-[10px] text-on-surface-variant font-semibold">{courier.vehicle}</p>
                    <span className="text-[10px] text-outline font-black bg-surface-container-highest px-2 py-0.5 rounded-md">
                      Plate: {courier.plate}
                    </span>
                  </div>
                </div>

                <div className="space-y-2 text-xs font-semibold text-on-surface-variant bg-surface-container-low/50 p-4 rounded-xl border border-outline-variant/10">
                  <div className="flex justify-between">
                    <span>Dropoff Destination:</span>
                    <span className="font-bold text-on-surface">{destination}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {bookingStep === 'completed' && (
            <div className="space-y-6 flex-1 flex flex-col justify-between animate-toast-in">
              <div className="space-y-5">
                <div className="border-b border-outline-variant/10 pb-4">
                  <h3 className="text-base font-headline font-bold text-primary">Package Delivered</h3>
                  <p className="text-xs text-on-surface-variant mt-1">Your courier has completed the drop-off.</p>
                </div>

                <div className="bg-primary/5 p-6 rounded-2xl border border-outline-variant/10 text-center space-y-1">
                  <span className="text-xs font-bold text-outline uppercase tracking-wider block">Delivery Fee</span>
                  <span className="text-3xl font-headline font-black text-primary">₦{calculatedFee.toLocaleString()}</span>
                </div>

                {/* Select Payment Option */}
                <div className="space-y-3">
                  <span className="text-[10px] font-bold text-outline uppercase tracking-wider block">Select Payment Mode</span>
                  <div className="grid grid-cols-2 gap-2">
                    <button 
                      onClick={() => setPaymentMode('card')}
                      className={`p-3 rounded-xl border font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-all ${paymentMode === 'card' ? 'bg-primary text-on-primary border-primary' : 'bg-surface-container-low border-outline-variant/20 text-primary hover:bg-surface-container-high'}`}
                    >
                      <span className="material-symbols-outlined text-sm">credit_card</span>
                      Card 4242
                    </button>
                    <button 
                      onClick={() => setPaymentMode('cash')}
                      className={`p-3 rounded-xl border font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-all ${paymentMode === 'cash' ? 'bg-primary text-on-primary border-primary' : 'bg-surface-container-low border-outline-variant/20 text-primary hover:bg-surface-container-high'}`}
                    >
                      <span className="material-symbols-outlined text-sm">payments</span>
                      Cash Payment
                    </button>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => setBookingStep('rating')}
                className="w-full bg-secondary-container hover:bg-secondary text-on-secondary-container font-black text-xs py-3.5 rounded-xl transition-all cursor-pointer shadow-lg shadow-secondary-container/20 text-center"
              >
                Confirm Payment &amp; Rate Courier
              </button>
            </div>
          )}

          {bookingStep === 'rating' && courier && (
            <div className="space-y-6 flex-1 flex flex-col justify-between animate-toast-in">
              <div className="space-y-5 text-center">
                <div className="border-b border-outline-variant/10 pb-4 text-left">
                  <h3 className="text-base font-headline font-bold text-primary">Rate your Experience</h3>
                  <p className="text-xs text-on-surface-variant mt-1">Your rating helps improve JLF service standards.</p>
                </div>

                {/* Courier Profile */}
                <div className="flex flex-col items-center gap-2 py-4">
                  <img src={courier.avatar} alt="Courier avatar" className="w-16 h-16 rounded-full object-cover border-2 border-primary-container" />
                  <h4 className="text-sm font-black text-primary">{courier.name}</h4>
                  <p className="text-[10px] text-outline font-semibold uppercase">{courier.vehicle}</p>
                </div>

                {/* Stars selection */}
                <div className="flex gap-2 justify-center py-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRatingScore(star)}
                      className="cursor-pointer hover:scale-110 transition-transform"
                    >
                      <span className={`material-symbols-outlined text-3xl ${ratingScore >= star ? 'text-secondary' : 'text-outline-variant'}`} style={ratingScore >= star ? { fontVariationSettings: "'FILL' 1" } : {}}>
                        star
                      </span>
                    </button>
                  ))}
                </div>

                {/* Review field */}
                <input 
                  type="text"
                  placeholder="Leave a quick review (optional)..."
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  className="w-full bg-surface-container-low border border-outline-variant/30 text-xs rounded-xl px-4 py-3 outline-none focus:border-secondary-container font-semibold"
                />
              </div>

              <button 
                onClick={handleSubmitRating}
                className="w-full bg-primary text-on-primary hover:bg-primary-container font-black text-xs py-3.5 rounded-xl transition-all cursor-pointer shadow-md text-center"
              >
                Submit Review
              </button>
            </div>
          )}
        </section>

        {/* Right Side: Map Canvas */}
        <section className="flex-grow h-[350px] lg:h-full relative z-0">
          <InteractiveMap 
            center={pickupCoords}
            zoom={tripDistance > 15 ? 10 : 14}
            markers={
              bookingStep === 'matched' 
                ? [
                    { position: pickupCoords, icon: 'store', color: '#fc820c' }, // merchant
                    { position: courierPos, icon: 'moped', color: '#002651' }, // courier
                    { position: destCoords, icon: 'location_on', color: '#00470e' } // dropoff
                  ]
                : bookingStep === 'in_transit'
                ? [
                    { position: pickupCoords, icon: 'store', color: '#fc820c' }, // merchant
                    { position: courierPos, icon: 'moped', color: '#002651' }, // courier
                    { position: destCoords, icon: 'location_on', color: '#00470e' } // dropoff
                  ]
                : bookingStep === 'completed' || bookingStep === 'rating'
                ? [
                    { position: destCoords, icon: 'location_on', color: '#00470e' } // dropoff
                  ]
                : [
                    { position: pickupCoords, icon: 'store', color: '#fc820c' }
                  ]
            }
            route={
              bookingStep === 'matched' 
                ? [courierPos, pickupCoords] 
                : bookingStep === 'in_transit'
                ? [courierPos, destCoords]
                : null
            }
          />
        </section>

      </main>
    </div>
  );
}

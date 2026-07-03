import React, { useState } from 'react';

function DriverSettings({ role, onBack }) {
  const [activeTab, setActiveTab] = useState('settings'); // 'settings' | 'vehicle'
  const [showSavedToast, setShowSavedToast] = useState('');

  // Vehicle Data
  const [vehicleData, setVehicleData] = useState({
    make: role === 'rider' ? 'Bajaj' : 'Toyota',
    model: role === 'rider' ? 'Pulsar' : 'Corolla',
    year: '2023',
    color: 'Red',
    plate: 'OSUN-882-AB'
  });

  // General Settings
  const [settings, setSettings] = useState({
    alertSound: true,
    earningsUpdate: true,
    promoNotifications: false,
    instantPayout: true,
    vibration: true,
    tripSummary: true,
    peakHourAlerts: true,
  });

  // Delivery Preferences
  const [deliveryPrefs, setDeliveryPrefs] = useState({
    maxDistance: 15,
    orderTypes: { food: true, parcels: true, groceries: true, documents: false },
    autoAccept: false,
    autoAcceptMinFee: 1500,
    preferHighways: true,
    avoidTolls: false,
  });

  // Availability Schedule
  const [schedule, setSchedule] = useState({
    enabled: true,
    startTime: '08:00',
    endTime: '20:00',
    workDays: { mon: true, tue: true, wed: true, thu: true, fri: true, sat: true, sun: false },
  });

  // Safety & Emergency
  const [safety, setSafety] = useState({
    emergencyContact: '+234 803 000 1234',
    emergencyName: 'Adebayo Temitope',
    shareLocation: true,
    sosEnabled: true,
    rideRecording: false,
  });

  // Privacy & Security
  const [privacy, setPrivacy] = useState({
    biometricLock: false,
    twoFactorAuth: true,
    showPhoneToCustomer: false,
    dataSharing: true,
  });

  // Data & Storage
  const [dataSettings, setDataSettings] = useState({
    dataSaver: false,
    offlineMaps: true,
    cacheSize: '48 MB',
    autoDeleteTrips: '30 days',
  });

  // Navigation
  const [navPrefs, setNavPrefs] = useState({
    defaultMapApp: 'in-app',
    voiceNavigation: true,
    trafficAlerts: true,
    speedWarnings: true,
  });

  // Language
  const [language, setLanguage] = useState('english');

  const showToast = (msg) => {
    setShowSavedToast(msg);
    setTimeout(() => setShowSavedToast(''), 2000);
  };

  const handleVehicleSave = (e) => {
    e.preventDefault();
    showToast('Vehicle details saved!');
    setActiveTab('settings');
  };

  // Reusable toggle component
  const Toggle = ({ checked, onChange }) => (
    <label className="relative inline-flex items-center cursor-pointer shrink-0">
      <input type="checkbox" checked={checked} onChange={onChange} className="sr-only peer" />
      <div className="w-11 h-6 bg-outline-variant rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-secondary-container"></div>
    </label>
  );

  // Reusable section header
  const SectionHeader = ({ icon, title, filled }) => (
    <div className="flex items-center gap-3 mb-4">
      <div className="w-8 h-8 rounded-lg bg-primary-container/10 flex items-center justify-center text-primary">
        <span className="material-symbols-outlined text-sm" style={filled ? { fontVariationSettings: "'FILL' 1" } : {}}>{icon}</span>
      </div>
      <h2 className="text-sm font-bold text-primary uppercase tracking-wide">{title}</h2>
    </div>
  );

  // Reusable setting row
  const SettingRow = ({ title, subtitle, children }) => (
    <div className="flex items-center justify-between gap-4 py-3 border-b border-outline-variant/5 last:border-0">
      <div className="min-w-0">
        <p className="font-bold text-primary text-sm">{title}</p>
        {subtitle && <p className="text-xs text-on-surface-variant mt-0.5 leading-relaxed">{subtitle}</p>}
      </div>
      {children}
    </div>
  );

  const dayLabels = { mon: 'M', tue: 'T', wed: 'W', thu: 'T', fri: 'F', sat: 'S', sun: 'S' };

  return (
    <div className="bg-background text-on-surface min-h-screen flex flex-col w-full relative pb-12">
      {/* Header */}
      <header className="bg-primary-container shadow-md flex justify-between items-center px-6 py-4 w-full z-50 fixed top-0 left-0">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white active:scale-95 transition-transform cursor-pointer">
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="font-headline font-bold text-xl text-on-primary tracking-tighter">
            {activeTab === 'settings' ? 'Settings' : 'Vehicle Settings'}
          </h1>
        </div>
        <button
          onClick={() => setActiveTab(activeTab === 'settings' ? 'vehicle' : 'settings')}
          className="text-xs bg-secondary-container text-on-secondary-container px-3 py-1.5 rounded-lg font-bold shadow cursor-pointer active:scale-95 transition-transform flex items-center gap-1.5"
        >
          <span className="material-symbols-outlined text-sm">
            {activeTab === 'settings' ? 'directions_car' : 'settings'}
          </span>
          {activeTab === 'settings' ? 'Vehicle' : 'Settings'}
        </button>
      </header>

      {/* Main Body */}
      <main className="mt-20 px-4 max-w-lg mx-auto flex-grow w-full space-y-4 pb-8">
        {activeTab === 'settings' ? (
          <>
            {/* ═══════════════════════════════════════════════════════════
                1. ACCOUNT INFO
            ═══════════════════════════════════════════════════════════ */}
            <section className="bg-surface-container-lowest rounded-xl p-5 shadow-sm border border-outline-variant/10">
              <SectionHeader icon="person" title="Account" />
              <div className="space-y-2">
                <div className="flex justify-between items-center p-3 bg-surface-container-low rounded-xl group hover:bg-surface-container-high transition-colors cursor-pointer">
                  <div>
                    <p className="text-[10px] text-outline font-bold uppercase">Full Name</p>
                    <p className="text-sm font-semibold text-primary">Aremu Babatunde</p>
                  </div>
                  <span className="material-symbols-outlined text-outline text-sm group-hover:text-primary transition-colors">edit</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-surface-container-low rounded-xl group hover:bg-surface-container-high transition-colors cursor-pointer">
                  <div>
                    <p className="text-[10px] text-outline font-bold uppercase">Phone Number</p>
                    <p className="text-sm font-semibold text-primary">+234 802 345 6789</p>
                  </div>
                  <span className="material-symbols-outlined text-outline text-sm group-hover:text-primary transition-colors">edit</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-surface-container-low rounded-xl group hover:bg-surface-container-high transition-colors cursor-pointer">
                  <div>
                    <p className="text-[10px] text-outline font-bold uppercase">Email Address</p>
                    <p className="text-sm font-semibold text-primary">aremu.b@gmail.com</p>
                  </div>
                  <span className="material-symbols-outlined text-outline text-sm group-hover:text-primary transition-colors">edit</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-surface-container-low rounded-xl">
                  <div>
                    <p className="text-[10px] text-outline font-bold uppercase">Courier ID</p>
                    <p className="text-sm font-semibold text-primary font-mono">#OS-99281</p>
                  </div>
                  <span className="material-symbols-outlined text-outline text-sm">content_copy</span>
                </div>
              </div>
            </section>

            {/* ═══════════════════════════════════════════════════════════
                2. BANK & PAYOUT
            ═══════════════════════════════════════════════════════════ */}
            <section className="bg-surface-container-lowest rounded-xl p-5 shadow-sm border border-outline-variant/10">
              <SectionHeader icon="payments" title="Bank & Payout" filled />
              <div className="bg-[#1a3c6b] text-white p-4 rounded-xl mb-4 relative overflow-hidden">
                <div className="relative z-10">
                  <p className="text-[10px] text-white/60 font-bold uppercase">Access Bank PLC</p>
                  <p className="font-mono text-sm mt-1">**** **** 9281</p>
                  <p className="text-xs text-white/80 mt-1">AREMU BABATUNDE</p>
                </div>
                <div className="absolute -right-6 -bottom-6 w-20 h-20 bg-secondary-container/20 rounded-full blur-xl"></div>
              </div>
              <div className="space-y-1">
                <SettingRow title="Instant Cash Out" subtitle="Payout after each delivery (₦50 fee)">
                  <Toggle checked={settings.instantPayout} onChange={(e) => setSettings(p => ({ ...p, instantPayout: e.target.checked }))} />
                </SettingRow>
                <SettingRow title="Payout Schedule" subtitle="When instant is off, choose payout frequency">
                  <select className="bg-surface-container-low border-none rounded-lg px-3 py-1.5 text-xs font-bold text-primary outline-none cursor-pointer focus:ring-2 focus:ring-secondary-container">
                    <option>Daily</option>
                    <option>Weekly</option>
                    <option>Bi-Weekly</option>
                  </select>
                </SettingRow>
                <SettingRow title="Minimum Payout" subtitle="Minimum amount before auto-payout triggers">
                  <span className="text-sm font-bold text-secondary-container">₦2,000</span>
                </SettingRow>
              </div>
            </section>

            {/* ═══════════════════════════════════════════════════════════
                3. DELIVERY PREFERENCES
            ═══════════════════════════════════════════════════════════ */}
            <section className="bg-surface-container-lowest rounded-xl p-5 shadow-sm border border-outline-variant/10">
              <SectionHeader icon="package_2" title="Delivery Preferences" filled />

              {/* Max Distance Slider */}
              <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                  <p className="font-bold text-primary text-sm">Maximum Pickup Distance</p>
                  <span className="bg-primary-container/10 text-primary font-bold text-xs px-2.5 py-1 rounded-full">{deliveryPrefs.maxDistance} km</span>
                </div>
                <input
                  type="range"
                  min="3"
                  max="50"
                  value={deliveryPrefs.maxDistance}
                  onChange={(e) => setDeliveryPrefs(p => ({ ...p, maxDistance: parseInt(e.target.value) }))}
                  className="w-full h-2 bg-surface-container-high rounded-full appearance-none cursor-pointer accent-[#1A3C6B]"
                />
                <div className="flex justify-between text-[10px] text-outline font-semibold mt-1">
                  <span>3 km</span>
                  <span>50 km</span>
                </div>
              </div>

              {/* Order Types */}
              <div className="mb-4">
                <p className="font-bold text-primary text-sm mb-3">Order Types to Receive</p>
                <div className="grid grid-cols-2 gap-2">
                  {Object.entries(deliveryPrefs.orderTypes).map(([type, active]) => (
                    <button
                      key={type}
                      onClick={() => setDeliveryPrefs(p => ({
                        ...p,
                        orderTypes: { ...p.orderTypes, [type]: !active }
                      }))}
                      className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold transition-all active:scale-95 cursor-pointer border ${
                        active
                          ? 'bg-secondary-container/10 border-secondary-container/30 text-secondary-container'
                          : 'bg-surface-container-low border-outline-variant/10 text-outline'
                      }`}
                    >
                      <span className="material-symbols-outlined text-sm" style={active ? { fontVariationSettings: "'FILL' 1" } : {}}>
                        {type === 'food' ? 'restaurant' : type === 'parcels' ? 'inventory_2' : type === 'groceries' ? 'shopping_cart' : 'description'}
                      </span>
                      <span className="capitalize">{type}</span>
                    </button>
                  ))}
                </div>
              </div>

              <SettingRow title="Auto-Accept Orders" subtitle="Automatically accept orders matching your preferences">
                <Toggle checked={deliveryPrefs.autoAccept} onChange={(e) => setDeliveryPrefs(p => ({ ...p, autoAccept: e.target.checked }))} />
              </SettingRow>

              {deliveryPrefs.autoAccept && (
                <div className="mt-3 p-3 bg-secondary-container/5 rounded-xl border border-secondary-container/10 animate-fade-in">
                  <div className="flex justify-between items-center">
                    <p className="text-xs font-bold text-primary">Min fee to auto-accept</p>
                    <span className="bg-secondary-container text-on-secondary-container text-xs font-bold px-2 py-0.5 rounded-full">₦{deliveryPrefs.autoAcceptMinFee.toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min="500"
                    max="5000"
                    step="100"
                    value={deliveryPrefs.autoAcceptMinFee}
                    onChange={(e) => setDeliveryPrefs(p => ({ ...p, autoAcceptMinFee: parseInt(e.target.value) }))}
                    className="w-full h-2 bg-surface-container-high rounded-full appearance-none cursor-pointer accent-[#1A3C6B] mt-2"
                  />
                </div>
              )}
            </section>

            {/* ═══════════════════════════════════════════════════════════
                4. AVAILABILITY SCHEDULE
            ═══════════════════════════════════════════════════════════ */}
            <section className="bg-surface-container-lowest rounded-xl p-5 shadow-sm border border-outline-variant/10">
              <SectionHeader icon="schedule" title="Availability Schedule" />
              <SettingRow title="Scheduled Availability" subtitle="Auto go-online during set hours">
                <Toggle checked={schedule.enabled} onChange={(e) => setSchedule(p => ({ ...p, enabled: e.target.checked }))} />
              </SettingRow>

              {schedule.enabled && (
                <div className="mt-4 space-y-4 animate-fade-in">
                  {/* Time Range */}
                  <div className="flex gap-3">
                    <div className="flex-1 space-y-1">
                      <label className="text-[10px] font-bold text-outline uppercase">Start Time</label>
                      <input
                        type="time"
                        value={schedule.startTime}
                        onChange={(e) => setSchedule(p => ({ ...p, startTime: e.target.value }))}
                        className="w-full h-11 bg-surface-container-low rounded-xl px-3 text-sm font-bold text-primary outline-none border-none focus:ring-2 focus:ring-secondary-container cursor-pointer"
                      />
                    </div>
                    <div className="flex items-end pb-2 text-outline">
                      <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </div>
                    <div className="flex-1 space-y-1">
                      <label className="text-[10px] font-bold text-outline uppercase">End Time</label>
                      <input
                        type="time"
                        value={schedule.endTime}
                        onChange={(e) => setSchedule(p => ({ ...p, endTime: e.target.value }))}
                        className="w-full h-11 bg-surface-container-low rounded-xl px-3 text-sm font-bold text-primary outline-none border-none focus:ring-2 focus:ring-secondary-container cursor-pointer"
                      />
                    </div>
                  </div>

                  {/* Day Selector */}
                  <div>
                    <p className="text-[10px] font-bold text-outline uppercase mb-2">Working Days</p>
                    <div className="flex gap-1.5">
                      {Object.entries(schedule.workDays).map(([day, active]) => (
                        <button
                          key={day}
                          onClick={() => setSchedule(p => ({
                            ...p,
                            workDays: { ...p.workDays, [day]: !active }
                          }))}
                          className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-black transition-all active:scale-90 cursor-pointer ${
                            active
                              ? 'bg-secondary-container text-on-secondary-container shadow-md'
                              : 'bg-surface-container-low text-outline'
                          }`}
                        >
                          {dayLabels[day]}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </section>

            {/* ═══════════════════════════════════════════════════════════
                5. NAVIGATION PREFERENCES
            ═══════════════════════════════════════════════════════════ */}
            <section className="bg-surface-container-lowest rounded-xl p-5 shadow-sm border border-outline-variant/10">
              <SectionHeader icon="map" title="Navigation" filled />
              <div className="space-y-1">
                <SettingRow title="Default Map" subtitle="Choose preferred map for turn-by-turn navigation">
                  <select
                    value={navPrefs.defaultMapApp}
                    onChange={(e) => setNavPrefs(p => ({ ...p, defaultMapApp: e.target.value }))}
                    className="bg-surface-container-low border-none rounded-lg px-3 py-1.5 text-xs font-bold text-primary outline-none cursor-pointer focus:ring-2 focus:ring-secondary-container"
                  >
                    <option value="in-app">In-App Map</option>
                    <option value="google">Google Maps</option>
                    <option value="waze">Waze</option>
                  </select>
                </SettingRow>
                <SettingRow title="Voice Navigation" subtitle="Spoken turn-by-turn directions">
                  <Toggle checked={navPrefs.voiceNavigation} onChange={(e) => setNavPrefs(p => ({ ...p, voiceNavigation: e.target.checked }))} />
                </SettingRow>
                <SettingRow title="Traffic Alerts" subtitle="Real-time traffic and road condition updates">
                  <Toggle checked={navPrefs.trafficAlerts} onChange={(e) => setNavPrefs(p => ({ ...p, trafficAlerts: e.target.checked }))} />
                </SettingRow>
                <SettingRow title="Speed Warnings" subtitle="Alert when exceeding speed limits">
                  <Toggle checked={navPrefs.speedWarnings} onChange={(e) => setNavPrefs(p => ({ ...p, speedWarnings: e.target.checked }))} />
                </SettingRow>
                <SettingRow title="Prefer Highways" subtitle="Use highways even if slightly longer">
                  <Toggle checked={deliveryPrefs.preferHighways} onChange={(e) => setDeliveryPrefs(p => ({ ...p, preferHighways: e.target.checked }))} />
                </SettingRow>
                <SettingRow title="Avoid Toll Roads" subtitle="Route around toll gates in Osun State">
                  <Toggle checked={deliveryPrefs.avoidTolls} onChange={(e) => setDeliveryPrefs(p => ({ ...p, avoidTolls: e.target.checked }))} />
                </SettingRow>
              </div>
            </section>

            {/* ═══════════════════════════════════════════════════════════
                6. SAFETY & EMERGENCY
            ═══════════════════════════════════════════════════════════ */}
            <section className="bg-surface-container-lowest rounded-xl p-5 shadow-sm border border-outline-variant/10">
              <SectionHeader icon="shield" title="Safety & Emergency" filled />

              {/* Emergency Contact Card */}
              <div className="bg-error-container/10 border border-error/10 rounded-xl p-4 mb-4">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs font-bold text-error uppercase tracking-wide">Emergency Contact</p>
                  <button className="text-error text-xs font-bold flex items-center gap-1 cursor-pointer hover:underline">
                    <span className="material-symbols-outlined text-sm">edit</span> Edit
                  </button>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-error/10 flex items-center justify-center">
                    <span className="material-symbols-outlined text-error text-lg">contact_emergency</span>
                  </div>
                  <div>
                    <p className="font-bold text-primary text-sm">{safety.emergencyName}</p>
                    <p className="text-xs text-on-surface-variant">{safety.emergencyContact}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <SettingRow title="SOS Button" subtitle="Quick panic button that alerts support and contacts">
                  <Toggle checked={safety.sosEnabled} onChange={(e) => setSafety(p => ({ ...p, sosEnabled: e.target.checked }))} />
                </SettingRow>
                <SettingRow title="Live Location Sharing" subtitle="Share real-time GPS with JIT safety team">
                  <Toggle checked={safety.shareLocation} onChange={(e) => setSafety(p => ({ ...p, shareLocation: e.target.checked }))} />
                </SettingRow>
                <SettingRow title="Trip Audio Recording" subtitle="Auto-record audio during active trips for safety">
                  <Toggle checked={safety.rideRecording} onChange={(e) => setSafety(p => ({ ...p, rideRecording: e.target.checked }))} />
                </SettingRow>
              </div>
            </section>

            {/* ═══════════════════════════════════════════════════════════
                7. NOTIFICATIONS
            ═══════════════════════════════════════════════════════════ */}
            <section className="bg-surface-container-lowest rounded-xl p-5 shadow-sm border border-outline-variant/10">
              <SectionHeader icon="notifications" title="Notifications" />
              <div className="space-y-1">
                <SettingRow title="Trip Sound Alerts" subtitle="Play sound when a new trip comes in">
                  <Toggle checked={settings.alertSound} onChange={(e) => setSettings(p => ({ ...p, alertSound: e.target.checked }))} />
                </SettingRow>
                <SettingRow title="Vibration" subtitle="Vibrate on new orders and messages">
                  <Toggle checked={settings.vibration} onChange={(e) => setSettings(p => ({ ...p, vibration: e.target.checked }))} />
                </SettingRow>
                <SettingRow title="Earnings Summaries" subtitle="Daily and weekly earnings breakdown">
                  <Toggle checked={settings.earningsUpdate} onChange={(e) => setSettings(p => ({ ...p, earningsUpdate: e.target.checked }))} />
                </SettingRow>
                <SettingRow title="Trip Summary" subtitle="Show completion summary after each delivery">
                  <Toggle checked={settings.tripSummary} onChange={(e) => setSettings(p => ({ ...p, tripSummary: e.target.checked }))} />
                </SettingRow>
                <SettingRow title="Peak Hour Alerts" subtitle="Notify when demand surges in your zone">
                  <Toggle checked={settings.peakHourAlerts} onChange={(e) => setSettings(p => ({ ...p, peakHourAlerts: e.target.checked }))} />
                </SettingRow>
                <SettingRow title="Promos & Bonuses" subtitle="Earn bonuses with special challenges">
                  <Toggle checked={settings.promoNotifications} onChange={(e) => setSettings(p => ({ ...p, promoNotifications: e.target.checked }))} />
                </SettingRow>
              </div>
            </section>

            {/* ═══════════════════════════════════════════════════════════
                8. PRIVACY & SECURITY
            ═══════════════════════════════════════════════════════════ */}
            <section className="bg-surface-container-lowest rounded-xl p-5 shadow-sm border border-outline-variant/10">
              <SectionHeader icon="lock" title="Privacy & Security" filled />
              <div className="space-y-1">
                <SettingRow title="Biometric App Lock" subtitle="Use fingerprint or face ID to open the app">
                  <Toggle checked={privacy.biometricLock} onChange={(e) => setPrivacy(p => ({ ...p, biometricLock: e.target.checked }))} />
                </SettingRow>
                <SettingRow title="Two-Factor Authentication" subtitle="Extra verification on login via SMS OTP">
                  <Toggle checked={privacy.twoFactorAuth} onChange={(e) => setPrivacy(p => ({ ...p, twoFactorAuth: e.target.checked }))} />
                </SettingRow>
                <SettingRow title="Show Phone to Customer" subtitle="Customers see your number when calling/chatting">
                  <Toggle checked={privacy.showPhoneToCustomer} onChange={(e) => setPrivacy(p => ({ ...p, showPhoneToCustomer: e.target.checked }))} />
                </SettingRow>
                <SettingRow title="Analytics & Data Sharing" subtitle="Share anonymized usage data to improve JIT">
                  <Toggle checked={privacy.dataSharing} onChange={(e) => setPrivacy(p => ({ ...p, dataSharing: e.target.checked }))} />
                </SettingRow>
                <div className="pt-2">
                  <button className="w-full flex items-center justify-between p-3 bg-surface-container-low rounded-xl hover:bg-surface-container-high transition-colors cursor-pointer group">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-primary text-lg">key</span>
                      <span className="font-bold text-primary text-sm">Change PIN / Password</span>
                    </div>
                    <span className="material-symbols-outlined text-outline text-sm group-hover:text-primary transition-colors">chevron_right</span>
                  </button>
                </div>
              </div>
            </section>

            {/* ═══════════════════════════════════════════════════════════
                9. DATA & STORAGE
            ═══════════════════════════════════════════════════════════ */}
            <section className="bg-surface-container-lowest rounded-xl p-5 shadow-sm border border-outline-variant/10">
              <SectionHeader icon="storage" title="Data & Storage" />
              <div className="space-y-1">
                <SettingRow title="Data Saver Mode" subtitle="Reduce data usage on mobile networks">
                  <Toggle checked={dataSettings.dataSaver} onChange={(e) => setDataSettings(p => ({ ...p, dataSaver: e.target.checked }))} />
                </SettingRow>
                <SettingRow title="Offline Maps" subtitle="Download Osogbo maps for offline navigation">
                  <Toggle checked={dataSettings.offlineMaps} onChange={(e) => setDataSettings(p => ({ ...p, offlineMaps: e.target.checked }))} />
                </SettingRow>
                <SettingRow title="Cache Size" subtitle="Stored temporary files and map tiles">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-primary">{dataSettings.cacheSize}</span>
                    <button
                      onClick={() => { setDataSettings(p => ({ ...p, cacheSize: '0 MB' })); showToast('Cache cleared!'); }}
                      className="text-[10px] font-bold text-error bg-error-container/20 px-2 py-1 rounded-lg cursor-pointer active:scale-95 transition-transform hover:bg-error-container/30"
                    >
                      Clear
                    </button>
                  </div>
                </SettingRow>
                <SettingRow title="Auto-Delete Trip History" subtitle="Remove old trip records after a period">
                  <select
                    value={dataSettings.autoDeleteTrips}
                    onChange={(e) => setDataSettings(p => ({ ...p, autoDeleteTrips: e.target.value }))}
                    className="bg-surface-container-low border-none rounded-lg px-3 py-1.5 text-xs font-bold text-primary outline-none cursor-pointer focus:ring-2 focus:ring-secondary-container"
                  >
                    <option value="7 days">7 days</option>
                    <option value="30 days">30 days</option>
                    <option value="90 days">90 days</option>
                    <option value="never">Never</option>
                  </select>
                </SettingRow>
              </div>
            </section>

            {/* ═══════════════════════════════════════════════════════════
                10. LANGUAGE
            ═══════════════════════════════════════════════════════════ */}
            <section className="bg-surface-container-lowest rounded-xl p-5 shadow-sm border border-outline-variant/10">
              <SectionHeader icon="translate" title="Language" />
              <div className="space-y-2">
                {[
                  { id: 'english', label: 'English', available: true },
                  { id: 'yoruba', label: 'Yorùbá', available: false },
                  { id: 'hausa', label: 'Hausa', available: false },
                  { id: 'igbo', label: 'Igbo', available: false },
                ].map(lang => (
                  <button
                    key={lang.id}
                    onClick={() => lang.available && setLanguage(lang.id)}
                    disabled={!lang.available}
                    className={`w-full flex items-center justify-between p-3 rounded-xl transition-all cursor-pointer ${
                      language === lang.id
                        ? 'bg-primary-container/10 border border-primary-container/20'
                        : lang.available
                          ? 'bg-surface-container-low hover:bg-surface-container-high'
                          : 'bg-surface-container-low opacity-50 cursor-not-allowed'
                    }`}
                  >
                    <span className={`font-bold text-sm ${language === lang.id ? 'text-primary' : 'text-on-surface-variant'}`}>{lang.label}</span>
                    {language === lang.id ? (
                      <span className="material-symbols-outlined text-primary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                    ) : !lang.available ? (
                      <span className="text-[10px] font-bold text-secondary uppercase tracking-widest">Coming Soon</span>
                    ) : null}
                  </button>
                ))}
              </div>
            </section>

            {/* ═══════════════════════════════════════════════════════════
                11. SUPPORT & LEGAL
            ═══════════════════════════════════════════════════════════ */}
            <section className="bg-surface-container-lowest rounded-xl p-5 shadow-sm border border-outline-variant/10">
              <SectionHeader icon="help" title="Support & Legal" />
              <div className="space-y-2">
                {[
                  { icon: 'support_agent', label: 'Contact Support', badge: null },
                  { icon: 'quiz', label: 'FAQs & Help Center', badge: null },
                  { icon: 'gavel', label: 'Terms of Service', badge: null },
                  { icon: 'privacy_tip', label: 'Privacy Policy', badge: null },
                  { icon: 'info', label: 'App Version', badge: 'v2.4.1' },
                ].map(item => (
                  <button
                    key={item.label}
                    className="w-full flex items-center justify-between p-3 bg-surface-container-low rounded-xl hover:bg-surface-container-high transition-colors cursor-pointer group"
                  >
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-primary text-lg">{item.icon}</span>
                      <span className="font-bold text-primary text-sm">{item.label}</span>
                    </div>
                    {item.badge ? (
                      <span className="text-[10px] font-bold text-outline bg-surface-container-high px-2 py-1 rounded-full">{item.badge}</span>
                    ) : (
                      <span className="material-symbols-outlined text-outline text-sm group-hover:text-primary transition-colors">chevron_right</span>
                    )}
                  </button>
                ))}
              </div>
            </section>

            {/* ═══════════════════════════════════════════════════════════
                12. DANGER ZONE
            ═══════════════════════════════════════════════════════════ */}
            <section className="bg-error-container/5 rounded-xl p-5 border border-error/10">
              <SectionHeader icon="warning" title="Danger Zone" filled />
              <div className="space-y-2">
                <button className="w-full flex items-center gap-3 p-3 bg-surface-container-lowest rounded-xl hover:bg-error-container/10 transition-colors cursor-pointer group active:scale-[0.98]">
                  <span className="material-symbols-outlined text-error text-lg">pause_circle</span>
                  <div className="text-left">
                    <p className="font-bold text-error text-sm">Deactivate Account</p>
                    <p className="text-[10px] text-on-surface-variant">Temporarily pause your courier account</p>
                  </div>
                </button>
                <button className="w-full flex items-center gap-3 p-3 bg-surface-container-lowest rounded-xl hover:bg-error-container/10 transition-colors cursor-pointer group active:scale-[0.98]">
                  <span className="material-symbols-outlined text-error text-lg">delete_forever</span>
                  <div className="text-left">
                    <p className="font-bold text-error text-sm">Delete Account</p>
                    <p className="text-[10px] text-on-surface-variant">Permanently delete all your data and earnings history</p>
                  </div>
                </button>
              </div>
            </section>
          </>
        ) : (
          /* ═══════════════════════════════════════════════════════════
              VEHICLE CONFIGURATION TAB
          ═══════════════════════════════════════════════════════════ */
          <form onSubmit={handleVehicleSave} className="space-y-4">
            {/* Vehicle Summary Card */}
            <div className="bg-[#1a3c6b] text-white p-6 rounded-2xl relative overflow-hidden">
              <div className="relative z-10 flex items-center gap-5">
                <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                    {role === 'rider' ? 'motorcycle' : 'directions_car'}
                  </span>
                </div>
                <div>
                  <h3 className="font-headline font-extrabold text-xl">{vehicleData.make} {vehicleData.model}</h3>
                  <p className="text-white/70 text-xs font-semibold mt-0.5">{vehicleData.year} • {vehicleData.color}</p>
                  <p className="font-mono text-sm font-bold mt-1 bg-white/10 px-2 py-0.5 rounded-md inline-block">{vehicleData.plate}</p>
                </div>
              </div>
              <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-secondary-container/15 rounded-full blur-2xl"></div>
            </div>

            {/* Edit Fields */}
            <div className="bg-surface-container-lowest rounded-xl p-5 shadow-sm border border-outline-variant/10 space-y-5">
              <h2 className="text-sm font-bold text-primary uppercase tracking-wide">Edit Vehicle Details</h2>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-outline uppercase">Make</label>
                  <input
                    required
                    className="w-full h-12 bg-surface-container-low rounded-xl px-4 text-sm font-medium outline-none border-none ring-1 ring-outline-variant/10 focus:ring-2 focus:ring-primary-container"
                    placeholder="e.g. Toyota"
                    value={vehicleData.make}
                    onChange={(e) => setVehicleData(p => ({ ...p, make: e.target.value }))}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-outline uppercase">Model</label>
                  <input
                    required
                    className="w-full h-12 bg-surface-container-low rounded-xl px-4 text-sm font-medium outline-none border-none ring-1 ring-outline-variant/10 focus:ring-2 focus:ring-primary-container"
                    placeholder="e.g. Corolla"
                    value={vehicleData.model}
                    onChange={(e) => setVehicleData(p => ({ ...p, model: e.target.value }))}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-outline uppercase">Year</label>
                  <input
                    required
                    className="w-full h-12 bg-surface-container-low rounded-xl px-4 text-sm font-medium outline-none border-none ring-1 ring-outline-variant/10 focus:ring-2 focus:ring-primary-container"
                    placeholder="2023"
                    value={vehicleData.year}
                    onChange={(e) => setVehicleData(p => ({ ...p, year: e.target.value }))}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-outline uppercase">Color</label>
                  <input
                    required
                    className="w-full h-12 bg-surface-container-low rounded-xl px-4 text-sm font-medium outline-none border-none ring-1 ring-outline-variant/10 focus:ring-2 focus:ring-primary-container"
                    placeholder="Black"
                    value={vehicleData.color}
                    onChange={(e) => setVehicleData(p => ({ ...p, color: e.target.value }))}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-outline uppercase">Plate Number</label>
                <input
                  required
                  className="w-full h-12 bg-surface-container-low rounded-xl px-4 text-sm font-bold tracking-widest uppercase outline-none border-none ring-1 ring-outline-variant/10 focus:ring-2 focus:ring-primary-container"
                  placeholder="OSUN-000-XX"
                  value={vehicleData.plate}
                  onChange={(e) => setVehicleData(p => ({ ...p, plate: e.target.value }))}
                />
              </div>

              <button
                type="submit"
                className="w-full h-14 bg-secondary-container text-on-secondary-container font-headline font-black rounded-xl shadow active:scale-95 transition-transform flex items-center justify-center gap-2 cursor-pointer"
              >
                <span className="material-symbols-outlined text-sm">save</span>
                Save Vehicle Info
              </button>
            </div>
          </form>
        )}
      </main>

      {/* Toast Notification */}
      {showSavedToast && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[200] bg-primary-container text-on-primary px-6 py-3 rounded-xl shadow-2xl flex items-center gap-2 animate-scale-up">
          <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
          <span className="font-bold text-sm">{showSavedToast}</span>
        </div>
      )}
    </div>
  );
}

export default DriverSettings;

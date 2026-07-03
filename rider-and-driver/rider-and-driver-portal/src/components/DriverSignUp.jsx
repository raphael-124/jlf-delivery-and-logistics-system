import React, { useState } from 'react';

function DriverSignUp({ role, onCompleteSignUp, onBack }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    dob: '',
    state: 'osun',
    address: '',
    landmark: '',
    vehicleType: role === 'rider' ? 'bike' : 'car', // bike, keke, car
    vehicleMake: '',
    vehicleModel: '',
    vehicleYear: '',
    vehicleColor: '',
    vehiclePlate: '',
    agreeTerms: false
  });

  const handleChange = (field, val) => {
    setFormData(prev => ({ ...prev, [field]: val }));
  };

  const handleNextStep = (e) => {
    e.preventDefault();
    setStep(2);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.agreeTerms) {
      alert('Please agree to the Terms and Conditions to proceed.');
      return;
    }
    onCompleteSignUp(formData);
  };

  return (
    <div className="bg-background text-on-surface min-h-screen flex flex-col w-full">
      {/* Header */}
      <header className="bg-primary-container flex justify-between items-center px-6 py-4 w-full z-50 shadow-[0_12px_24px_rgba(26,60,107,0.08)]">
        <div className="flex items-center gap-3">
          <button onClick={step === 2 ? () => setStep(1) : onBack} className="text-on-primary active:scale-95 transition-transform cursor-pointer flex items-center justify-center">
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <span className="font-display font-bold text-xl text-on-primary tracking-tighter">JIT Courier</span>
        </div>
        <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-on-primary font-bold overflow-hidden border-2 border-on-primary/20">
          <span className="material-symbols-outlined">person</span>
        </div>
      </header>

      <main className="max-w-md mx-auto px-6 py-8 pb-32 flex-grow w-full">
        {/* Step Indicator */}
        <div className="mb-10">
          <div className="flex justify-between items-end mb-4">
            <div>
              <p className="font-label text-label-md text-primary font-semibold uppercase tracking-widest">
                Step {step} of 2
              </p>
              <h1 className="font-display text-2xl font-extrabold text-primary tracking-tight">
                {step === 1 ? 'Personal Details' : 'Vehicle Registration'}
              </h1>
            </div>
            <div className="text-right">
              <span className="font-display font-bold text-secondary-container">
                {step === 1 ? '50%' : '85%'} Complete
              </span>
            </div>
          </div>
          <div className="h-2 w-full bg-surface-container-high rounded-full overflow-hidden">
            <div
              className="h-full bg-secondary-container rounded-full transition-all duration-500"
              style={{ width: step === 1 ? '50%' : '85%' }}
            ></div>
          </div>
        </div>

        {step === 1 ? (
          /* STEP 1: PERSONAL DETAILS */
          <form onSubmit={handleNextStep} className="space-y-6">
            <div className="space-y-2">
              <label className="block text-xs font-label font-semibold text-primary uppercase tracking-wider">
                Full Name
              </label>
              <div className="relative">
                <input
                  required
                  className="w-full h-14 bg-surface-container-lowest border-2 border-outline-variant/30 rounded-xl px-4 text-on-surface font-medium focus:border-secondary-container focus:ring-0 transition-all outline-none"
                  placeholder="e.g. John Olusegun Doe"
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => handleChange('fullName', e.target.value)}
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline">
                  badge
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-label font-semibold text-primary uppercase tracking-wider">
                Phone Number
              </label>
              <div className="relative flex">
                <span className="inline-flex items-center px-4 rounded-l-xl border-2 border-r-0 border-outline-variant/30 bg-surface-container-high text-on-surface-variant font-bold">
                  +234
                </span>
                <input
                  required
                  className="w-full h-14 bg-surface-container-lowest border-2 border-outline-variant/30 rounded-r-xl px-4 text-on-surface font-medium focus:border-secondary-container focus:ring-0 transition-all outline-none"
                  placeholder="801 234 5678"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-xs font-label font-semibold text-primary uppercase tracking-wider">
                  Date of Birth
                </label>
                <input
                  required
                  className="w-full h-14 bg-surface-container-lowest border-2 border-outline-variant/30 rounded-xl px-4 text-on-surface font-medium focus:border-secondary-container focus:ring-0 transition-all outline-none"
                  type="date"
                  value={formData.dob}
                  onChange={(e) => handleChange('dob', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-label font-semibold text-primary uppercase tracking-wider">
                  State of Origin
                </label>
                <div className="relative">
                  <select
                    className="w-full h-14 bg-surface-container-lowest border-2 border-outline-variant/30 rounded-xl px-4 text-on-surface font-medium focus:border-secondary-container focus:ring-0 transition-all appearance-none outline-none"
                    value={formData.state}
                    onChange={(e) => handleChange('state', e.target.value)}
                  >
                    <option value="osun">Osun State</option>
                    <option value="lagos">Lagos State</option>
                    <option value="oyo">Oyo State</option>
                    <option value="kwara">Kwara State</option>
                    <option value="ogun">Ogun State</option>
                  </select>
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline pointer-events-none">
                    expand_more
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-label font-semibold text-primary uppercase tracking-wider">
                Home Address
              </label>
              <textarea
                required
                className="w-full bg-surface-container-lowest border-2 border-outline-variant/30 rounded-xl p-4 text-on-surface font-medium focus:border-secondary-container focus:ring-0 transition-all outline-none"
                placeholder="Enter your full residential address"
                rows="3"
                value={formData.address}
                onChange={(e) => handleChange('address', e.target.value)}
              ></textarea>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-label font-semibold text-primary uppercase tracking-wider">
                Nearest Landmark
              </label>
              <div className="relative">
                <input
                  required
                  className="w-full h-14 bg-surface-container-lowest border-2 border-outline-variant/30 rounded-xl px-4 text-on-surface font-medium focus:border-secondary-container focus:ring-0 transition-all outline-none"
                  placeholder="e.g. Total Filling Station, King's Market"
                  type="text"
                  value={formData.landmark}
                  onChange={(e) => handleChange('landmark', e.target.value)}
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline">
                  location_on
                </span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full h-16 bg-secondary-container text-on-secondary-container font-headline font-extrabold text-lg rounded-xl flex items-center justify-center gap-3 active:scale-95 transition-transform shadow-lg cursor-pointer"
            >
              Next Step
              <span className="material-symbols-outlined font-bold">arrow_forward</span>
            </button>
          </form>
        ) : (
          /* STEP 2: VEHICLE DETAILS */
          <form onSubmit={handleSubmit} className="space-y-6">
            <section className="mb-4">
              <label className="font-label text-label-md font-bold text-primary mb-3 block">
                Select Vehicle Type
              </label>
              <div className="grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => handleChange('vehicleType', 'bike')}
                  className={`flex flex-col items-center justify-center p-4 rounded-xl bg-surface-container-lowest border-2 active:scale-95 transition-all cursor-pointer ${
                    formData.vehicleType === 'bike' ? 'border-secondary-container text-secondary-container shadow-sm font-bold' : 'border-transparent text-on-surface-variant'
                  }`}
                >
                  <span className="material-symbols-outlined mb-1" style={{ fontVariationSettings: formData.vehicleType === 'bike' ? "'FILL' 1" : '' }}>
                    motorcycle
                  </span>
                  <span className="font-label text-xs">Bike</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleChange('vehicleType', 'keke')}
                  className={`flex flex-col items-center justify-center p-4 rounded-xl bg-surface-container-lowest border-2 active:scale-95 transition-all cursor-pointer ${
                    formData.vehicleType === 'keke' ? 'border-secondary-container text-secondary-container shadow-sm font-bold' : 'border-transparent text-on-surface-variant'
                  }`}
                >
                  <span className="material-symbols-outlined mb-1" style={{ fontVariationSettings: formData.vehicleType === 'keke' ? "'FILL' 1" : '' }}>
                    electric_rickshaw
                  </span>
                  <span className="font-label text-xs">Keke</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleChange('vehicleType', 'car')}
                  className={`flex flex-col items-center justify-center p-4 rounded-xl bg-surface-container-lowest border-2 active:scale-95 transition-all cursor-pointer ${
                    formData.vehicleType === 'car' ? 'border-secondary-container text-secondary-container shadow-sm font-bold' : 'border-transparent text-on-surface-variant'
                  }`}
                >
                  <span className="material-symbols-outlined mb-1" style={{ fontVariationSettings: formData.vehicleType === 'car' ? "'FILL' 1" : '' }}>
                    directions_car
                  </span>
                  <span className="font-label text-xs">Car</span>
                </button>
              </div>
            </section>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="font-label text-label-md font-semibold text-outline">Make</label>
                <input
                  required
                  className="w-full h-14 bg-surface-container-lowest rounded-xl border-none ring-1 ring-outline-variant/20 focus:ring-2 focus:ring-primary-container px-4 font-body text-on-surface outline-none"
                  placeholder="e.g. Bajaj / Toyota"
                  type="text"
                  value={formData.vehicleMake}
                  onChange={(e) => handleChange('vehicleMake', e.target.value)}
                />
              </div>
              <div className="space-y-1">
                <label className="font-label text-label-md font-semibold text-outline">Model</label>
                <input
                  required
                  className="w-full h-14 bg-surface-container-lowest rounded-xl border-none ring-1 ring-outline-variant/20 focus:ring-2 focus:ring-primary-container px-4 font-body text-on-surface outline-none"
                  placeholder="e.g. Pulsar / Corolla"
                  type="text"
                  value={formData.vehicleModel}
                  onChange={(e) => handleChange('vehicleModel', e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="font-label text-label-md font-semibold text-outline">Year</label>
                <input
                  required
                  className="w-full h-14 bg-surface-container-lowest rounded-xl border-none ring-1 ring-outline-variant/20 focus:ring-2 focus:ring-primary-container px-4 font-body text-on-surface outline-none"
                  placeholder="2023"
                  type="number"
                  value={formData.vehicleYear}
                  onChange={(e) => handleChange('vehicleYear', e.target.value)}
                />
              </div>
              <div className="space-y-1">
                <label className="font-label text-label-md font-semibold text-outline">Color</label>
                <input
                  required
                  className="w-full h-14 bg-surface-container-lowest rounded-xl border-none ring-1 ring-outline-variant/20 focus:ring-2 focus:ring-primary-container px-4 font-body text-on-surface outline-none"
                  placeholder="Black"
                  type="text"
                  value={formData.vehicleColor}
                  onChange={(e) => handleChange('vehicleColor', e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="font-label text-label-md font-semibold text-outline">Plate Number</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-outline">
                  <span className="material-symbols-outlined">badge</span>
                </div>
                <input
                  required
                  className="w-full h-14 pl-12 bg-surface-container-lowest rounded-xl border-none ring-1 ring-outline-variant/20 focus:ring-2 focus:ring-primary-container px-4 font-body font-bold text-on-surface tracking-widest uppercase outline-none"
                  placeholder="ABC-123-XY"
                  type="text"
                  value={formData.vehiclePlate}
                  onChange={(e) => handleChange('vehiclePlate', e.target.value)}
                />
              </div>
            </div>

            {/* Terms and Conditions Checkbox */}
            <div className="flex items-start gap-4 p-4 bg-surface-container-low rounded-xl">
              <div className="flex items-center h-6">
                <input
                  id="terms"
                  type="checkbox"
                  checked={formData.agreeTerms}
                  onChange={(e) => handleChange('agreeTerms', e.target.checked)}
                  className="w-5 h-5 rounded text-secondary-container border-outline-variant focus:ring-secondary-container bg-surface-container-lowest cursor-pointer"
                />
              </div>
              <label className="font-body text-sm text-on-surface-variant leading-relaxed" htmlFor="terms">
                I agree to the <span className="text-primary font-bold">Terms and Conditions</span> and confirm that all vehicle information provided is accurate and roadworthy.
              </label>
            </div>

            <button
              type="submit"
              className="w-full h-16 bg-secondary-container text-on-secondary-container rounded-xl font-headline font-extrabold text-lg shadow-[0_12px_24px_rgba(252,130,12,0.2)] active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              Submit Registration
              <span className="material-symbols-outlined">send</span>
            </button>
          </form>
        )}
      </main>

      {/* Decorative Blur Backgrounds */}
      <div className="fixed top-24 -right-12 w-48 h-48 bg-secondary-container/5 rounded-full blur-3xl -z-10"></div>
      <div className="fixed bottom-32 -left-12 w-64 h-64 bg-primary-container/5 rounded-full blur-3xl -z-10"></div>
    </div>
  );
}

export default DriverSignUp;

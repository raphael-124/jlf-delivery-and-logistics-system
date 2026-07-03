import React, { useState } from 'react';
import { useToast } from './ToastProvider';

function AddressManagement({ onNavigate, onSelectAddress }) {
  const showToast = useToast();
  const [addresses, setAddresses] = useState([
    { id: 'home', tag: 'Home', address: '12 Alekuwodo Street, Osogbo, Osun State', icon: 'home' },
    { id: 'office', tag: 'Office', address: 'Heritage Tower, Suite 402, CBD, Osogbo', icon: 'work' }
  ]);
  const [newTag, setNewTag] = useState('Custom');
  const [newAddress, setNewAddress] = useState('');

  const handleSelect = (id) => {
    onSelectAddress(id);
    onNavigate('checkout');
  };

  const handleAddAddress = (e) => {
    e.preventDefault();
    if (newAddress.trim() === '') return;
    const newId = `custom_${Date.now()}`;
    const item = {
      id: newId,
      tag: newTag,
      address: newAddress,
      icon: newTag.toLowerCase() === 'work' ? 'work' : newTag.toLowerCase() === 'home' ? 'home' : 'location_on'
    };
    setAddresses([...addresses, item]);
    setNewAddress('');
    showToast('New delivery address added successfully!', 'success');
  };

  return (
    <div className="bg-background text-on-surface font-body w-full relative min-h-screen flex flex-col">
      {/* TopAppBar */}
      <header className="w-full top-0 sticky bg-primary-container z-40 flex justify-between items-center px-4 h-16 shadow-md">
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('checkout')}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-on-primary hover:opacity-80 transition-opacity active:scale-95 cursor-pointer"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="font-headline font-bold text-xl text-on-primary select-none">Address Book</h1>
        </div>
      </header>

      <main className="max-w-2xl mx-auto w-full px-4 py-8 space-y-8 flex-grow">
        <section className="space-y-4">
          <h2 className="font-headline font-bold text-xl text-primary">Select Delivery Address</h2>
          <div className="space-y-3">
            {addresses.map((item) => (
              <div
                key={item.id}
                onClick={() => handleSelect(item.id)}
                className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/10 cursor-pointer hover:bg-surface-bright transition-colors group"
              >
                <div className="flex items-center gap-4">
                  <div className="bg-primary-container/10 p-3 rounded-xl text-primary">
                    <span className="material-symbols-outlined">{item.icon}</span>
                  </div>
                  <div>
                    <p className="font-headline font-bold text-primary">{item.tag}</p>
                    <p className="text-sm text-on-surface-variant font-medium mt-1 leading-normal">{item.address}</p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-outline-variant group-hover:text-secondary transition-colors">
                  chevron_right
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Add Address Form */}
        <section className="bg-surface-container-low p-6 rounded-xl border border-outline-variant/5">
          <h2 className="font-headline font-bold text-xl text-primary mb-4">Add New Location</h2>
          <form onSubmit={handleAddAddress} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2">Label Type</label>
              <div className="flex gap-2">
                {['Home', 'Work', 'Custom'].map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setNewTag(tag)}
                    className={`px-4 py-2 rounded-lg font-bold text-sm cursor-pointer transition-all ${
                      newTag === tag
                        ? 'bg-secondary-container text-on-secondary-container shadow-sm'
                        : 'bg-surface-container-highest text-on-surface-variant'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant">Full Delivery Address</label>
              <textarea
                required
                rows="3"
                value={newAddress}
                onChange={(e) => setNewAddress(e.target.value)}
                className="w-full bg-surface-container-lowest border-none rounded-xl p-4 font-semibold text-primary focus:ring-2 focus:ring-secondary transition-all outline-none"
                placeholder="Enter complete house address, street name, and city (e.g. 15 Ola-Iya Junction, Osogbo)"
              />
            </div>

            <button
              type="submit"
              className="w-full h-14 bg-primary text-on-primary font-headline font-bold text-base rounded-xl hover:opacity-90 active:scale-95 transition-all cursor-pointer shadow-md"
            >
              Add Location
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}

export default AddressManagement;

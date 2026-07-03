import React, { useState } from 'react';
import { useToast } from '../components/Toast';

const AVATARS = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBPqDGnnQjhd1FKf1USC9NOHgEsQKHem6yRTobhBR4Kw7eURfzdrcQowVY6n2YMomkP1iWaeFI2DdjViSQf0LrpRvrnmzx4JK6j9j6AUp3S4s2K5rVDghwRv_o2KGbjNMmFNLSPXy3EiQBrDALdwfeqXAXwP10u4UkZ5Qkd6CfsMGUxGGI0d5DDWT3CFXce9fbXZeMR2hHh9XbRPKm6yo5zlfFKdJdaZmkI9DsXFolG7JAIpJE4pNh2PcsxilbpMs5sgKPXXRvz0upp', // Nigerian Corporate Admin
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBPqDGnnQjhd1FKf1USC9NOHgEsQKHem6yRTobhBR4Kw7eURfzdrcQowVY6n2YMomkP1iWaeFI2DdjViSQf0LrpRvrnmzx4JK6j9j6AUp3S4s2K5rVDghwRv_o2KGbjNMmFNLSPXy3EiQBrDALdwfeqXAXwP10u4UkZ5Qkd6CfsMGUxGGI0d5DDWT3CFXce9fbXZeMR2hHh9XbRPKm6yo5zlfFKdJdaZmkI9DsXFolG7JAIpJE4pNh2PcsxilbpMs5sgKPXXRvz0upp'
];

export default function ProfileSettings({ adminUser, onUpdateProfile }) {
  const [name, setName] = useState(adminUser?.name || 'Adegoke O.');
  const [phone, setPhone] = useState('+234 803 123 4567');
  const [avatar, setAvatar] = useState(adminUser?.avatar || AVATARS[0]);
  
  // Password fields
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const { addToast } = useToast();

  const handleSaveInfo = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    onUpdateProfile({
      ...adminUser,
      name,
      avatar
    });
    addToast('Profile details updated successfully!');
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    if (!currentPassword || !newPassword || !confirmPassword) {
      addToast('All password fields are required.', 'error');
      return;
    }
    if (newPassword !== confirmPassword) {
      addToast('New password entries do not match.', 'error');
      return;
    }
    addToast('Password updated successfully!');
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  return (
    <div className="space-y-6 animate-toast-in">
      {/* Header */}
      <div className="border-b border-outline-variant/10 pb-4">
        <h3 className="text-xl font-headline font-black text-primary uppercase">Profile Settings</h3>
        <p className="text-xs text-on-surface-variant">Manage your account information, select avatars, and reset access passwords</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        
        {/* Left Column: Avatar & Overview */}
        <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 shadow-sm flex flex-col items-center justify-center text-center gap-4">
          <img 
            src={avatar} 
            alt="Profile Avatar" 
            className="w-28 h-28 rounded-2xl object-cover border-4 border-primary-container shadow-lg"
          />
          <div>
            <h4 className="font-headline font-black text-primary text-base">{name}</h4>
            <p className="text-[10px] text-outline uppercase font-extrabold tracking-wider">{adminUser?.role || 'Super Admin'}</p>
            <p className="text-xs text-on-surface-variant mt-1">{adminUser?.email}</p>
          </div>

          <div className="w-full pt-4 border-t border-outline-variant/10">
            <span className="text-[9px] font-bold text-outline uppercase tracking-wider block mb-2">Select Avatar Profile</span>
            <div className="flex gap-3 justify-center">
              {AVATARS.map((av, idx) => (
                <button
                  key={idx}
                  onClick={() => setAvatar(av)}
                  className={`w-12 h-12 rounded-xl overflow-hidden border-2 cursor-pointer transition-all ${
                    avatar === av ? 'border-secondary-container scale-95 shadow-md' : 'border-outline-variant/20 hover:scale-95'
                  }`}
                >
                  <img src={av} alt="avatar option" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Center/Right: Profile Details Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Form 1: General Info */}
          <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 shadow-sm">
            <h4 className="text-sm font-headline font-bold text-primary border-b border-outline-variant/10 pb-2 mb-4">
              General Account Information
            </h4>
            
            <form onSubmit={handleSaveInfo} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-outline uppercase tracking-wider">Administrator Name</label>
                <input 
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-2.5 text-xs text-on-surface outline-none focus:border-secondary-container font-semibold"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-outline uppercase tracking-wider">Contact Phone</label>
                <input 
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-2.5 text-xs text-on-surface outline-none focus:border-secondary-container font-semibold"
                />
              </div>

              <div className="flex flex-col gap-1.5 sm:col-span-2 mt-2">
                <button 
                  type="submit"
                  className="bg-primary text-on-primary hover:bg-primary-container font-bold text-xs px-5 py-3 rounded-xl cursor-pointer shadow-md self-start"
                >
                  Save Profile Info
                </button>
              </div>
            </form>
          </div>

          {/* Form 2: Password Reset */}
          <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 shadow-sm">
            <h4 className="text-sm font-headline font-bold text-primary border-b border-outline-variant/10 pb-2 mb-4">
              Reset Security Password
            </h4>
            
            <form onSubmit={handleChangePassword} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-outline uppercase tracking-wider">Current Password</label>
                  <input 
                    type="password"
                    placeholder="••••••••"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-2.5 text-xs text-on-surface outline-none focus:border-secondary-container"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-outline uppercase tracking-wider">New Password</label>
                  <input 
                    type="password"
                    placeholder="••••••••"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-2.5 text-xs text-on-surface outline-none focus:border-secondary-container"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-outline uppercase tracking-wider">Confirm Password</label>
                  <input 
                    type="password"
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-2.5 text-xs text-on-surface outline-none focus:border-secondary-container"
                  />
                </div>
              </div>
              <button 
                type="submit"
                className="bg-secondary-container hover:bg-secondary text-on-secondary-container font-bold text-xs px-5 py-3 rounded-xl cursor-pointer shadow-md"
              >
                Update Password
              </button>
            </form>
          </div>
        </div>

      </div>

    </div>
  );
}

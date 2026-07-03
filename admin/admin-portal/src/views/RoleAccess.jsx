import React, { useState } from 'react';
import { useToast } from '../components/Toast';

const INITIAL_STAFF = [
  { id: 'ADM-01', name: 'Adegoke O.', role: 'Super Admin', email: 'admin@jlfdelivery.com', lastActive: 'Active now' },
  { id: 'ADM-02', name: 'Sherif A.', role: 'Dispatcher', email: 'sherif@jlfdelivery.com', lastActive: '10m ago' },
  { id: 'ADM-03', name: 'Mary F.', role: 'Support Agent', email: 'mary.f@jlfdelivery.com', lastActive: '2h ago' }
];

const INITIAL_LOGS = [
  { time: '2026-07-03 13:42', user: 'Adegoke O.', action: 'Dispatched Order JLF-9829 manually', ip: '197.210.8.29' },
  { time: '2026-07-03 13:30', user: 'Sherif A.', action: 'Modified tariff Base Fare for Oke-Fia', ip: '197.210.8.44' },
  { time: '2026-07-03 12:15', user: 'Adegoke O.', action: 'Approved Driver credentials for Segment D101', ip: '197.210.8.29' },
  { time: '2026-07-03 11:00', user: 'Mary F.', action: 'Issued Refund RFD-203 to Benson John', ip: '197.210.8.12' }
];

export default function RoleAccess() {
  const [staff, setStaff] = useState(INITIAL_STAFF);
  const [logs, setLogs] = useState(INITIAL_LOGS);
  
  // Roster parameters
  const [newStaffName, setNewStaffName] = useState('');
  const [newStaffRole, setNewStaffRole] = useState('Dispatcher');
  const [newStaffEmail, setNewStaffEmail] = useState('');

  const { addToast } = useToast();

  const handleAddStaff = (e) => {
    e.preventDefault();
    if (!newStaffName.trim() || !newStaffEmail.trim()) return;

    const newMember = {
      id: `ADM-0${staff.length + 1}`,
      name: newStaffName,
      role: newStaffRole,
      email: newStaffEmail,
      lastActive: 'Never'
    };

    setStaff((prev) => [...prev, newMember]);
    
    // Add to audit trail
    const audit = {
      time: new Date().toISOString().replace('T', ' ').slice(0, 16),
      user: 'Super Admin (You)',
      action: `Created admin profile ${newMember.id} (${newMember.name}) as ${newMember.role}`,
      ip: '127.0.0.1'
    };
    setLogs((prev) => [audit, ...prev]);
    
    addToast(`Admin profile created successfully for ${newStaffName}!`);
    setNewStaffName('');
    setNewStaffEmail('');
  };

  return (
    <div className="space-y-6 animate-toast-in">
      {/* Header Panel */}
      <div className="border-b border-outline-variant/10 pb-4">
        <h3 className="text-xl font-headline font-black text-primary uppercase">Role Access Control</h3>
        <p className="text-xs text-on-surface-variant">Manage administrator profiles, permission structures, and audit security log files</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        
        {/* Left Column: Create Profile */}
        <div className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/10 shadow-sm h-fit">
          <h4 className="text-sm font-headline font-bold text-primary mb-4">Add Staff Profile</h4>
          
          <form onSubmit={handleAddStaff} className="space-y-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-outline uppercase tracking-wider">Full Name</label>
              <input 
                type="text" 
                placeholder="e.g. Segun Coker"
                value={newStaffName}
                onChange={(e) => setNewStaffName(e.target.value)}
                required
                className="bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-2.5 text-xs text-on-surface outline-none focus:border-secondary-container"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-outline uppercase tracking-wider">Email Address</label>
              <input 
                type="email" 
                placeholder="e.g. segun.c@jlfdelivery.com"
                value={newStaffEmail}
                onChange={(e) => setNewStaffEmail(e.target.value)}
                required
                className="bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-2.5 text-xs text-on-surface outline-none focus:border-secondary-container"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-outline uppercase tracking-wider">Access Level Role</label>
              <select 
                value={newStaffRole}
                onChange={(e) => setNewStaffRole(e.target.value)}
                className="bg-surface-container-low border border-outline-variant/30 text-xs font-semibold text-on-surface rounded-xl px-3 py-2 outline-none w-full"
              >
                <option value="Super Admin">Super Admin</option>
                <option value="Dispatcher">Dispatcher</option>
                <option value="Support Agent">Support Agent</option>
                <option value="Financial Auditor">Financial Auditor</option>
              </select>
            </div>

            <button 
              type="submit"
              className="w-full bg-secondary-container hover:bg-secondary text-on-secondary-container font-bold text-xs py-3 rounded-xl transition-all cursor-pointer shadow-md mt-2 flex items-center justify-center gap-1.5"
            >
              <span className="material-symbols-outlined text-sm">person_add</span>
              Create Staff Profile
            </button>
          </form>
        </div>

        {/* Right Column: Roster list */}
        <div className="lg:col-span-2 bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/10 shadow-sm flex flex-col justify-between">
          <div className="mb-4">
            <h4 className="text-sm font-headline font-bold text-primary font-bold">Staff Directory</h4>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-high border-b border-outline-variant/15 text-[10px] font-bold text-outline uppercase tracking-wider">
                  <th className="p-3">Staff ID</th>
                  <th className="p-3">Profile Info</th>
                  <th className="p-3">Access Level</th>
                  <th className="p-3">Last Active</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/10 text-xs">
                {staff.map((member) => (
                  <tr key={member.id} className="hover:bg-surface-container-low transition-colors">
                    <td className="p-3 font-black text-primary">{member.id}</td>
                    <td className="p-3 font-semibold text-on-surface">
                      <p>{member.name}</p>
                      <span className="text-[10px] text-outline font-semibold">{member.email}</span>
                    </td>
                    <td className="p-3 text-secondary-container font-bold">{member.role}</td>
                    <td className="p-3 text-outline font-semibold">{member.lastActive}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* Audit Logs Trail */}
      <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 shadow-sm">
        <div className="mb-4 pb-3 border-b border-outline-variant/10">
          <h4 className="text-sm font-headline font-bold text-primary">System Activity Audit Trail</h4>
          <p className="text-xs text-on-surface-variant font-medium">Historical register of administrative actions logged</p>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-high border-b border-outline-variant/15 text-[10px] font-bold text-outline uppercase tracking-wider">
                <th className="p-3">Logged Date</th>
                <th className="p-3">Admin User</th>
                <th className="p-3">Action Description</th>
                <th className="p-3">IP Address</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/10 text-xs font-semibold text-on-surface-variant">
              {logs.map((log, idx) => (
                <tr key={idx} className="hover:bg-surface-container-low transition-colors">
                  <td className="p-3 text-outline font-semibold">{log.time}</td>
                  <td className="p-3 font-bold text-primary">{log.user}</td>
                  <td className="p-3 text-on-surface font-medium">{log.action}</td>
                  <td className="p-3 text-outline font-semibold">{log.ip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

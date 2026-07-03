import React, { useState } from 'react';
import { useToast } from '../components/Toast';

const INITIAL_ISSUES = [
  { id: 'TKT-102', orderId: 'JLF-9829', category: 'Cold Food / Delayed Delivery', severity: 'Medium', status: 'Open', customer: 'Bose Fadip', driver: 'Kabiru Alabi', description: 'Customer claims order arrived 45 minutes late and food was completely cold. Driver claims heavy traffic on Oke-Fia bridge.' },
  { id: 'TKT-103', orderId: 'JLF-9844', category: 'Incorrect Items / Missing Goods', severity: 'High', status: 'Open', customer: 'Samuel K.', driver: 'John Oye', description: 'Customer claims the whole bag of groceries was swapped. Shoprite claims they handed over the correct basket. Driver was offline.' },
  { id: 'TKT-104', orderId: 'JLF-9833', category: 'Rude Behavior dispute', severity: 'Low', status: 'Resolved', customer: 'Evelyn A.', driver: 'Tunde Bakare', description: 'Driver and customer had a verbal argument regarding delivery to the doorstep. Resolved with caution email to driver.' }
];

export default function IssueResolution() {
  const [issues, setIssues] = useState(INITIAL_ISSUES);
  const [selectedIssue, setSelectedIssue] = useState(null);
  const [chatMessage, setChatMessage] = useState('');
  const [chats, setChats] = useState([
    { sender: 'System', text: 'Dispute ticket opened.', time: '13:42' },
    { sender: 'Customer', text: 'The food is stone cold! I want a full refund immediately.', time: '13:44' },
    { sender: 'Driver', text: 'I was stuck in traffic at Oke-Fia. The bridge was closed.', time: '13:46' }
  ]);
  const { addToast } = useToast();

  const handleResolve = (id, actionType) => {
    setIssues((prev) => 
      prev.map((iss) => iss.id === id ? { ...iss, status: 'Resolved' } : iss)
    );
    if (selectedIssue && selectedIssue.id === id) {
      setSelectedIssue((prev) => ({ ...prev, status: 'Resolved' }));
    }
    
    if (actionType === 'refund') {
      addToast(`Ticket ${id} resolved: Issued full refund to customer.`);
    } else if (actionType === 'reprimand') {
      addToast(`Ticket ${id} resolved: Logged caution warning to Driver's profile.`);
    } else {
      addToast(`Ticket ${id} marked as resolved.`);
    }
  };

  const handleSendChat = (e) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;

    const newChat = {
      sender: 'Dispatcher (You)',
      text: chatMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChats((prev) => [...prev, newChat]);
    setChatMessage('');

    // Simulate driver typing back after 1.5 seconds
    setTimeout(() => {
      const driverReply = {
        sender: 'Driver',
        text: 'I understand, but please check the transit logs. It was not my fault.',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChats((prev) => [...prev, driverReply]);
    }, 1500);
  };

  return (
    <div className="space-y-6 animate-toast-in h-full flex flex-col">
      {/* Header Panel */}
      <div className="border-b border-outline-variant/10 pb-4">
        <h3 className="text-xl font-headline font-black text-primary uppercase">Issue Resolution Center</h3>
        <p className="text-xs text-on-surface-variant">Review flagged shipments, dispute tickets, and chat with customers & drivers</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch flex-1">
        
        {/* Left Column: Tickets Queue */}
        <div className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/10 shadow-sm flex flex-col h-[520px]">
          <div className="mb-4">
            <h4 className="text-sm font-headline font-bold text-primary font-bold">Dispute Tickets Queue</h4>
            <p className="text-[10px] text-on-surface-variant font-medium">Review customer complains and dispatch details</p>
          </div>

          <div className="flex-1 overflow-y-auto no-scrollbar space-y-3">
            {issues.map((iss) => (
              <div 
                key={iss.id}
                onClick={() => setSelectedIssue(iss)}
                className={`p-4 rounded-xl border transition-all cursor-pointer ${
                  selectedIssue?.id === iss.id 
                    ? 'bg-primary-container/10 border-secondary-container shadow-md' 
                    : 'bg-surface-container-low border-outline-variant/20 hover:border-outline'
                }`}
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-black text-primary">{iss.id}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[8px] font-black uppercase ${
                    iss.severity === 'High' ? 'bg-error-container/20 text-error' : 'bg-secondary-fixed text-secondary'
                  }`}>
                    {iss.severity} Severity
                  </span>
                </div>
                <h5 className="text-xs font-bold text-on-surface leading-tight">{iss.category}</h5>
                <div className="flex justify-between items-center mt-2.5 pt-2 border-t border-outline-variant/15 text-[9px] font-bold text-outline">
                  <span>Order: {iss.orderId}</span>
                  <span className={`uppercase font-black ${iss.status === 'Resolved' ? 'text-tertiary' : 'text-error'}`}>
                    {iss.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Center/Right: Issue Resolution Hub */}
        <div className="lg:col-span-2 bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/10 shadow-sm flex flex-col justify-between h-[520px]">
          {selectedIssue ? (
            <div className="flex flex-col h-full justify-between">
              
              {/* Ticket details */}
              <div className="pb-4 border-b border-outline-variant/10">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-sm font-headline font-bold text-primary">{selectedIssue.category}</h4>
                    <p className="text-[10px] text-on-surface-variant font-medium">Ticket {selectedIssue.id} • Customer: {selectedIssue.customer} • Courier: {selectedIssue.driver}</p>
                  </div>
                  <div className="flex gap-2">
                    {selectedIssue.status !== 'Resolved' && (
                      <>
                        <button 
                          onClick={() => handleResolve(selectedIssue.id, 'refund')}
                          className="bg-secondary-container hover:bg-secondary text-on-secondary-container font-bold text-[10px] px-3 py-1.5 rounded-xl cursor-pointer shadow-sm"
                        >
                          Refund Customer
                        </button>
                        <button 
                          onClick={() => handleResolve(selectedIssue.id, 'reprimand')}
                          className="border border-outline-variant hover:bg-surface-container-low text-primary font-bold text-[10px] px-3 py-1.5 rounded-xl cursor-pointer"
                        >
                          Warn Driver
                        </button>
                        <button 
                          onClick={() => handleResolve(selectedIssue.id, 'resolve')}
                          className="bg-primary text-on-primary hover:bg-primary-container font-bold text-[10px] px-3 py-1.5 rounded-xl cursor-pointer shadow-sm"
                        >
                          Close Ticket
                        </button>
                      </>
                    )}
                  </div>
                </div>
                <p className="text-xs text-on-surface-variant leading-relaxed mt-3 bg-surface-container-low p-3 rounded-xl border border-outline-variant/10">
                  <b>Case Details:</b> {selectedIssue.description}
                </p>
              </div>

              {/* Live Chat Simulator */}
              <div className="flex-1 overflow-y-auto no-scrollbar py-4 space-y-3">
                {chats.map((chat, idx) => {
                  const isYou = chat.sender.startsWith('Dispatcher');
                  const isSystem = chat.sender === 'System';
                  return (
                    <div 
                      key={idx} 
                      className={`flex flex-col ${
                        isYou ? 'items-end' : isSystem ? 'items-center' : 'items-start'
                      }`}
                    >
                      <span className="text-[8px] font-bold text-outline mb-0.5">{chat.sender} • {chat.time}</span>
                      <div className={`px-3 py-2 rounded-xl text-xs max-w-sm font-semibold leading-relaxed ${
                        isYou 
                          ? 'bg-secondary-container text-on-secondary-container rounded-tr-none' 
                          : isSystem 
                          ? 'bg-outline-variant/20 text-outline border border-outline-variant/30 font-medium'
                          : 'bg-surface-container-low text-on-surface rounded-tl-none border border-outline-variant/10'
                      }`}>
                        {chat.text}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Chat Input */}
              <form onSubmit={handleSendChat} className="flex gap-2 pt-4 border-t border-outline-variant/10">
                <input 
                  type="text"
                  placeholder="Type message to driver & customer..."
                  className="flex-1 bg-surface-container-low border border-outline-variant/20 rounded-xl px-4 py-2.5 text-xs text-on-surface outline-none focus:border-secondary-container"
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  disabled={selectedIssue.status === 'Resolved'}
                />
                <button 
                  type="submit"
                  className="bg-primary text-on-primary font-bold text-xs px-4 py-2.5 rounded-xl hover:bg-primary-container transition-all cursor-pointer shadow-md disabled:opacity-50"
                  disabled={selectedIssue.status === 'Resolved'}
                >
                  Send
                </button>
              </form>

            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center text-outline py-20">
              <span className="material-symbols-outlined text-4xl mb-2 text-outline-variant">forum</span>
              <p className="text-xs font-semibold">Select a dispute ticket to open the Resolution Hub chat console</p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}

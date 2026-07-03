import React, { useState, useEffect, useRef } from 'react';

function ChatWithDriver({ onNavigate }) {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! I've picked up your order from Osun Kitchen & Grill and I'm heading towards Alekuwodo now.", sender: 'driver', time: '12:02 PM' }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    // Auto-scroll to bottom of chat
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (e) => {
    e.preventDefault();
    if (inputText.trim() === '') return;

    const userMsg = {
      id: Date.now(),
      text: inputText,
      sender: 'user',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');

    // Trigger mock driver reply after 2 seconds
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      const driverReply = {
        id: Date.now() + 1,
        text: "Got it! I'm passing by the Technical College landmark now. I will call you when I reach your gate.",
        sender: 'driver',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, driverReply]);
    }, 2500);
  };

  return (
    <div className="bg-background text-on-surface font-body w-full relative h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 bg-primary-container z-40 flex justify-between items-center px-4 h-16 shadow-md shrink-0">
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('live_tracking')}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-on-primary hover:opacity-85 active:scale-95 cursor-pointer"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full overflow-hidden bg-surface-container-high border border-white/20">
              <img
                className="w-full h-full object-cover"
                alt="driver profile"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCR9WFJaJkYLBhBPQcDoAeCgUIVC0inI0xbXol-7LXVxuaisewV4jWItqz3UiI_IKI5aggCeLTleTrmFA2Ce-p20drraYOsLDueS6xygEcq7DM45Si8t6aTS2GxiR4zgKvr6GJNkn4Y37YJT2g2vTBvJERHKGlcVCHnCmakO5sTPOM__1_BtxZ4JyFYuoWuw7mKJk-Z4jnPd2k4aEjXciLrlr3MKqRwK_-x5MDfs7BBXODUlOdPhkxIdGHsrhg4oAbn0JkzYwMf4tD4"
              />
            </div>
            <div>
              <h2 className="font-headline font-bold text-on-primary text-sm leading-tight">Osun Rider</h2>
              <span className="text-[10px] text-secondary-fixed-dim font-bold tracking-widest uppercase">Active Delivery</span>
            </div>
          </div>
        </div>
        <button
          onClick={() => onNavigate('call_driver')}
          className="text-on-primary hover:opacity-85 active:scale-95 transition-transform w-10 h-10 flex items-center justify-center rounded-full bg-white/10 cursor-pointer"
        >
          <span className="material-symbols-outlined">call</span>
        </button>
      </header>

      {/* Chat Area */}
      <main className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div
              key={msg.id}
              className={`flex flex-col max-w-[75%] ${isUser ? 'ml-auto items-end' : 'mr-auto items-start'}`}
            >
              <div
                className={`p-4 rounded-2xl shadow-sm leading-relaxed text-sm font-medium ${
                  isUser
                    ? 'bg-secondary-container text-on-secondary-container rounded-tr-none'
                    : 'bg-surface-container-lowest text-primary border border-outline-variant/10 rounded-tl-none'
                }`}
              >
                {msg.text}
              </div>
              <span className="text-[9px] text-on-surface-variant/50 font-bold mt-1 px-1">{msg.time}</span>
            </div>
          );
        })}

        {isTyping && (
          <div className="flex flex-col items-start mr-auto max-w-[75%]">
            <div className="bg-surface-container-lowest text-primary border border-outline-variant/10 p-3 rounded-2xl rounded-tl-none flex items-center gap-1">
              <div className="w-1.5 h-1.5 bg-outline rounded-full animate-bounce"></div>
              <div className="w-1.5 h-1.5 bg-outline rounded-full animate-bounce [animation-delay:0.2s]"></div>
              <div className="w-1.5 h-1.5 bg-outline rounded-full animate-bounce [animation-delay:0.4s]"></div>
            </div>
          </div>
        )}
        <div ref={scrollRef} />
      </main>

      {/* Input Section */}
      <form onSubmit={handleSend} className="p-4 bg-surface-container-lowest border-t border-outline-variant/15 flex gap-3 shrink-0">
        <input
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          className="flex-grow bg-surface-container-high border-none rounded-xl h-12 px-4 text-sm font-semibold text-primary outline-none focus:ring-2 focus:ring-secondary transition-all"
          placeholder="Send coordinates or instructions to rider..."
          type="text"
        />
        <button
          type="submit"
          className="w-12 h-12 bg-primary text-on-primary rounded-xl flex items-center justify-center cursor-pointer hover:bg-primary-container active:scale-95 transition-transform"
        >
          <span className="material-symbols-outlined text-lg font-bold">send</span>
        </button>
      </form>
    </div>
  );
}

export default ChatWithDriver;

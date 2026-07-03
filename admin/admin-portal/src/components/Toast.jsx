import React, { createContext, useContext, useState, useCallback } from 'react';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    
    // Auto-remove after 4 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, 4000);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      {/* Toast container overlay */}
      <div className="fixed top-5 right-5 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto p-4 rounded-xl shadow-2xl flex items-start gap-3 border transition-all duration-300 animate-toast-in ${
              toast.type === 'error'
                ? 'bg-error-container text-on-error-container border-error/20'
                : toast.type === 'warning'
                ? 'bg-secondary-fixed text-on-secondary-fixed border-secondary-container/20'
                : 'bg-surface-container-lowest text-on-surface border-outline-variant/30'
            }`}
          >
            <span className={`material-symbols-outlined ${
              toast.type === 'error' ? 'text-error' : toast.type === 'warning' ? 'text-secondary-container' : 'text-primary'
            }`}>
              {toast.type === 'error' ? 'cancel' : toast.type === 'warning' ? 'warning' : 'check_circle'}
            </span>
            <div className="flex-1 text-xs font-semibold leading-relaxed">
              {toast.message}
            </div>
            <button 
              onClick={() => removeToast(toast.id)}
              className="text-outline hover:text-primary transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm">close</span>
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}

import React, { createContext, useContext, useState, useCallback } from 'react';

const ToastContext = createContext(null);

// Toast type config
const TOAST_STYLES = {
  success: {
    icon: 'check_circle',
    bar: 'bg-green-500',
    iconColor: 'text-green-400',
    bg: 'bg-surface-container-lowest dark:bg-surface-container border-green-500/30',
  },
  error: {
    icon: 'cancel',
    bar: 'bg-red-500',
    iconColor: 'text-red-400',
    bg: 'bg-surface-container-lowest dark:bg-surface-container border-red-500/30',
  },
  info: {
    icon: 'info',
    bar: 'bg-[#89a7dd]',
    iconColor: 'text-[#89a7dd]',
    bg: 'bg-surface-container-lowest dark:bg-surface-container border-[#89a7dd]/30',
  },
  warning: {
    icon: 'warning',
    bar: 'bg-[#fc820c]',
    iconColor: 'text-[#fc820c]',
    bg: 'bg-surface-container-lowest dark:bg-surface-container border-[#fc820c]/30',
  },
};

let toastIdCounter = 0;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = 'info', duration = 3500) => {
    const id = ++toastIdCounter;
    setToasts((prev) => [...prev.slice(-2), { id, message, type, exiting: false }]);

    // Auto-dismiss
    setTimeout(() => {
      setToasts((prev) =>
        prev.map((t) => (t.id === id ? { ...t, exiting: true } : t))
      );
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 350);
    }, duration);
  }, []);

  const dismiss = useCallback((id) => {
    setToasts((prev) =>
      prev.map((t) => (t.id === id ? { ...t, exiting: true } : t))
    );
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 350);
  }, []);

  return (
    <ToastContext.Provider value={showToast}>
      {children}

      {/* Toast Container — top-center, above everything */}
      <div
        className="fixed top-4 left-1/2 -translate-x-1/2 z-[99999] flex flex-col gap-2 w-full max-w-sm px-4 pointer-events-none"
        aria-live="polite"
        aria-label="Notifications"
      >
        {toasts.map((toast) => {
          const s = TOAST_STYLES[toast.type] || TOAST_STYLES.info;
          return (
            <div
              key={toast.id}
              className={`
                pointer-events-auto
                flex items-start gap-3
                rounded-xl shadow-2xl
                border ${s.bg}
                px-4 py-3
                overflow-hidden
                ${toast.exiting ? 'animate-toast-out' : 'animate-toast-in'}
              `}
              role="alert"
            >
              {/* Left color bar */}
              <div className={`absolute left-0 top-0 bottom-0 w-1 ${s.bar} rounded-l-xl`} />

              {/* Icon */}
              <span
                className={`material-symbols-outlined text-xl mt-0.5 flex-shrink-0 ${s.iconColor} ml-1`}
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                {s.icon}
              </span>

              {/* Message */}
              <p className="text-sm font-body font-medium text-on-surface leading-snug flex-1">
                {toast.message}
              </p>

              {/* Dismiss button */}
              <button
                onClick={() => dismiss(toast.id)}
                className="text-on-surface-variant hover:text-on-surface transition-colors flex-shrink-0 ml-1 cursor-pointer active:scale-90"
              >
                <span className="material-symbols-outlined text-base">close</span>
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

/** Hook — call anywhere inside the app */
export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used inside <ToastProvider>');
  return ctx;
}

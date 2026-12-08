import React from 'react';
import { useApp } from '../../context/AppContext';

export const Toast: React.FC = () => {
  const { toasts } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-2 pointer-events-none w-full max-w-xs px-4">
      {toasts.map(toast => (
        <div
          key={toast.id}
          className="flex items-center gap-2.5 bg-zinc-900 dark:bg-zinc-800 text-white text-xs font-semibold px-4 py-3 rounded-2xl shadow-xl border border-zinc-700/60 dark:border-zinc-700 pointer-events-auto animate-slideUp"
        >
          {toast.icon && <span className="text-base">{toast.icon}</span>}
          <span>{toast.message}</span>
        </div>
      ))}
    </div>
  );
};

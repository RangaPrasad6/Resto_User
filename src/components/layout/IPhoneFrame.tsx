import React from 'react';
import { useApp } from '../../context/AppContext';

export const IPhoneFrame: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { deviceMode, activeOrder, openTrackingModal } = useApp();

  const isOrderActive = activeOrder && activeOrder.step < 4;

  if (deviceMode === 'fullscreen') {
    return (
      <div className="w-full max-w-2xl min-h-[92vh] rounded-3xl bg-[#F7F8F9] dark:bg-zinc-900 shadow-2xl border border-gray-200 dark:border-zinc-800 relative flex flex-col overflow-hidden my-4 transition-all duration-300">
        <div className="w-full h-full flex flex-col relative overflow-hidden">
          {children}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[420px] h-[890px] rounded-[52px] bg-black p-3.5 shadow-[0_25px_70px_rgba(0,0,0,0.45)] border-[8px] border-zinc-800 relative flex flex-col overflow-hidden my-2 sm:my-4 transition-all duration-300">
      {/* Dynamic Island */}
      <div
        className={`absolute top-2.5 left-1/2 -translate-x-1/2 rounded-full flex items-center justify-between px-3 text-[10px] text-white font-semibold transition-all duration-300 z-50 ${
          isOrderActive
            ? 'w-48 h-7 bg-black shadow-lg cursor-pointer ring-1 ring-emerald-500/50'
            : 'w-28 h-6 bg-black justify-center shadow-md cursor-default'
        }`}
        onClick={isOrderActive ? openTrackingModal : undefined}
      >
        {isOrderActive ? (
          <>
            <div className="flex items-center gap-1.5 text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>🛵 Foodie Live</span>
            </div>
            <span className="text-zinc-300 font-bold">{activeOrder.etaMinutes}m ETA</span>
          </>
        ) : (
          <div className="w-2.5 h-2.5 rounded-full bg-zinc-800/80" />
        )}
      </div>

      {/* Screen Surface */}
      <div className="w-full h-full bg-[#F7F8F9] dark:bg-zinc-900 rounded-[42px] overflow-hidden flex flex-col relative transition-colors duration-200">
        {/* iOS Status Bar */}
        <div className="w-full h-11 pt-2.5 px-7 flex items-center justify-between text-white z-40 bg-gradient-to-b from-[#257741] to-[#2B8449]">
          <span className="text-xs font-bold tracking-tight">9:41</span>
          <div className="flex items-center gap-1.5 text-xs">
            {/* Cellular Signal bars */}
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
              <rect x="2" y="16" width="3" height="6" rx="1" />
              <rect x="7" y="12" width="3" height="10" rx="1" />
              <rect x="12" y="8" width="3" height="14" rx="1" />
              <rect x="17" y="4" width="3" height="18" rx="1" />
            </svg>
            {/* WiFi */}
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
              <path d="M12 4C7.31 4 3.07 5.9 0 8.98L12 21L24 8.98C20.93 5.9 16.69 4 12 4Z" />
            </svg>
            {/* Battery */}
            <div className="w-5 h-2.5 border border-white rounded-[3px] p-0.5 flex items-center">
              <div className="h-full w-full bg-white rounded-[1.5px]" />
            </div>
          </div>
        </div>

        {/* Content Children */}
        {children}

        {/* iOS Bottom Home Indicator Bar */}
        <div className="w-full h-4 bg-white dark:bg-zinc-900 flex items-center justify-center absolute bottom-0 left-0 right-0 z-50 pointer-events-none transition-colors">
          <div className="w-32 h-1 bg-gray-900/30 dark:bg-white/30 rounded-full" />
        </div>
      </div>
    </div>
  );
};

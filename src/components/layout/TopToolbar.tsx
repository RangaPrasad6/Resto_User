import React from 'react';
import { useApp } from '../../context/AppContext';
import { useTheme } from '../../context/ThemeContext';

export const TopToolbar: React.FC = () => {
  const { deviceMode, setDeviceMode, soundEnabled, toggleSound, cart } = useApp();
  const { theme, toggleTheme } = useTheme();

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="w-full max-w-4xl px-4 py-2.5 flex items-center justify-between text-xs text-zinc-400 z-50 transition-colors">
      <div className="flex items-center gap-2">
        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
        <span className="font-extrabold text-white text-sm tracking-tight flex items-center gap-1.5">
          <span>🥗</span> Foodie App
        </span>
        <span className="hidden sm:inline-block bg-emerald-950 text-emerald-400 text-[10px] font-bold px-2 py-0.5 rounded-md border border-emerald-800">
          React + Tailwind Clean UI
        </span>
      </div>

      <div className="flex items-center gap-2">
        {/* Device View Toggle */}
        <div className="bg-zinc-900/90 p-1 rounded-2xl border border-zinc-800 flex items-center gap-1 shadow-sm">
          <button
            onClick={() => setDeviceMode('mobile')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              deviceMode === 'mobile'
                ? 'bg-[#23A056] text-white shadow-sm'
                : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
            }`}
            title="Simulator View (iPhone 17 Pro Max Frame)"
          >
            <span>📱</span> <span className="hidden sm:inline">iPhone Frame</span>
          </button>
          <button
            onClick={() => setDeviceMode('fullscreen')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              deviceMode === 'fullscreen'
                ? 'bg-[#23A056] text-white shadow-sm'
                : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
            }`}
            title="Full Screen Responsive View"
          >
            <span>🖥️</span> <span className="hidden sm:inline">Full Width</span>
          </button>
        </div>

        {/* Dark / Light Mode Switcher */}
        <button
          onClick={toggleTheme}
          className="w-8 h-8 rounded-xl bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-200 flex items-center justify-center text-sm transition-all"
          title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>

        {/* Sound Toggle Button */}
        <button
          onClick={toggleSound}
          className="w-8 h-8 rounded-xl bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-200 flex items-center justify-center text-sm transition-all"
          title={soundEnabled ? 'Mute Sound Effects' : 'Enable Sound Effects'}
        >
          {soundEnabled ? '🔊' : '🔇'}
        </button>

        {/* Quick Cart Pill */}
        {totalItems > 0 && (
          <div className="hidden md:flex items-center gap-1.5 bg-emerald-950/70 border border-emerald-800/80 px-2.5 py-1 rounded-xl text-emerald-300 font-bold text-xs">
            <span>🛒</span>
            <span>{totalItems} items</span>
          </div>
        )}
      </div>
    </header>
  );
};

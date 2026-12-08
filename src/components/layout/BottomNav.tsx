import React from 'react';
import { useApp } from '../../context/AppContext';

export const BottomNav: React.FC = () => {
  const { currentTab, selectTab, favorites, cart } = useApp();

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const favCount = favorites.length;

  return (
    <nav className="absolute bottom-0 left-0 right-0 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md border-t border-gray-100 dark:border-zinc-800 px-3 pt-2 pb-5 z-40 flex items-center justify-around shadow-[0_-4px_20px_rgba(0,0,0,0.03)] transition-colors duration-200">
      {/* 1. Home */}
      <button
        onClick={() => selectTab('home')}
        className={`flex flex-col items-center gap-0.5 transition-colors focus:outline-none relative group ${
          currentTab === 'home' ? 'text-[#23A056]' : 'text-gray-400 dark:text-zinc-500 hover:text-gray-600 dark:hover:text-zinc-300'
        }`}
      >
        <div
          className={`w-5 h-0.5 bg-[#23A056] rounded-full absolute -top-2 transition-opacity ${
            currentTab === 'home' ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
        </svg>
        <span className="text-[10px] font-extrabold">Home</span>
      </button>

      {/* 2. Saved */}
      <button
        onClick={() => selectTab('saved')}
        className={`flex flex-col items-center gap-0.5 transition-colors focus:outline-none relative group ${
          currentTab === 'saved' ? 'text-[#23A056]' : 'text-gray-400 dark:text-zinc-500 hover:text-gray-600 dark:hover:text-zinc-300'
        }`}
      >
        <div
          className={`w-5 h-0.5 bg-[#23A056] rounded-full absolute -top-2 transition-opacity ${
            currentTab === 'saved' ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <div className="relative">
          <svg className="w-5 h-5 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
            />
          </svg>
          {favCount > 0 && (
            <span className="absolute -top-1 -right-2 w-3.5 h-3.5 rounded-full bg-rose-500 text-white text-[8px] font-bold flex items-center justify-center">
              {favCount}
            </span>
          )}
        </div>
        <span className="text-[10px] font-bold">Saved</span>
      </button>

      {/* 3. Cart */}
      <button
        onClick={() => selectTab('cart')}
        className={`flex flex-col items-center gap-0.5 transition-colors focus:outline-none relative group ${
          currentTab === 'cart' ? 'text-[#23A056]' : 'text-gray-400 dark:text-zinc-500 hover:text-gray-600 dark:hover:text-zinc-300'
        }`}
      >
        <div
          className={`w-5 h-0.5 bg-[#23A056] rounded-full absolute -top-2 transition-opacity ${
            currentTab === 'cart' ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <div className="relative">
          <svg className="w-5 h-5 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119.993z"
            />
          </svg>
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-2 w-4 h-4 rounded-full bg-[#23A056] text-white text-[9px] font-bold flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </div>
        <span className="text-[10px] font-bold">Cart</span>
      </button>

      {/* 4. Offers */}
      <button
        onClick={() => selectTab('offers')}
        className={`flex flex-col items-center gap-0.5 transition-colors focus:outline-none relative group ${
          currentTab === 'offers' ? 'text-[#23A056]' : 'text-gray-400 dark:text-zinc-500 hover:text-gray-600 dark:hover:text-zinc-300'
        }`}
      >
        <div
          className={`w-5 h-0.5 bg-[#23A056] rounded-full absolute -top-2 transition-opacity ${
            currentTab === 'offers' ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <svg className="w-5 h-5 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z"
          />
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6z" />
        </svg>
        <span className="text-[10px] font-bold">Offers</span>
      </button>

      {/* 5. Profile */}
      <button
        onClick={() => selectTab('profile')}
        className={`flex flex-col items-center gap-0.5 transition-colors focus:outline-none relative group ${
          currentTab === 'profile' ? 'text-[#23A056]' : 'text-gray-400 dark:text-zinc-500 hover:text-gray-600 dark:hover:text-zinc-300'
        }`}
      >
        <div
          className={`w-5 h-0.5 bg-[#23A056] rounded-full absolute -top-2 transition-opacity ${
            currentTab === 'profile' ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <svg className="w-5 h-5 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
          />
        </svg>
        <span className="text-[10px] font-bold">Profile</span>
      </button>
    </nav>
  );
};

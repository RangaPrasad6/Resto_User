import React from 'react';
import { useApp } from '../../context/AppContext';
import { sounds } from '../../utils/sound';

export const Header: React.FC = () => {
  const {
    selectedAddress,
    openAddressModal,
    openNotificationsModal,
    selectTab,
    dineoutMode,
    setDineoutMode,
  } = useApp();

  return (
    <div className="bg-gradient-to-b from-[#2B8449] via-[#359B57] to-[#42B068] px-5 pt-2 pb-6 text-white rounded-b-[34px] shadow-sm relative transition-all">
      <div className="flex items-center justify-between gap-2.5">
        {/* User Profile Avatar */}
        <div
          onClick={() => selectTab('profile')}
          className="w-10 h-10 rounded-full bg-white/20 p-0.5 border-2 border-white/60 shadow-sm cursor-pointer flex-shrink-0 hover:scale-105 transition-transform"
          title="View Profile"
        >
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
            alt="User avatar"
            className="w-full h-full object-cover rounded-full"
          />
        </div>

        {/* Location Dropdown Selector */}
        <div
          onClick={openAddressModal}
          className="flex-1 min-w-0 cursor-pointer text-left group"
          title="Change Delivery Location"
        >
          <p className="text-[11px] text-emerald-100 flex items-center gap-1 font-semibold">
            <span>📍</span> {dineoutMode ? 'Dining near' : 'Deliver to'}
          </p>
          <h2 className="text-xs font-bold text-white truncate flex items-center gap-1">
            <span className="font-black">{selectedAddress.label}</span>
            <span className="text-emerald-100 font-normal truncate max-w-[125px] inline-block align-bottom">
              {selectedAddress.full}
            </span>
            <span className="text-xs opacity-80 group-hover:translate-y-0.5 transition-transform">⌵</span>
          </h2>
        </div>

        {/* Dineout / Delivery Mode Pill */}
        <button
          onClick={() => {
            sounds.playTap();
            setDineoutMode(!dineoutMode);
          }}
          className={`px-2.5 py-1.5 rounded-full text-[10px] font-black border transition-all active:scale-95 flex-shrink-0 flex items-center gap-1 ${
            dineoutMode
              ? 'bg-white text-emerald-800 border-white shadow-sm'
              : 'bg-white/15 hover:bg-white/25 text-white border-white/25'
          }`}
          title={dineoutMode ? 'Switch back to Delivery' : 'Open Foodie Dineout'}
        >
          <span>{dineoutMode ? '🛵' : '🍽️'}</span>
          <span>{dineoutMode ? 'Delivery' : 'Dineout'}</span>
        </button>

        {/* Notification Bell Button */}
        <button
          onClick={openNotificationsModal}
          className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 flex items-center justify-center text-white relative transition-all active:scale-95 flex-shrink-0"
          title="Notifications"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
            />
          </svg>
          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-rose-500 border border-white" />
        </button>
      </div>
    </div>
  );
};

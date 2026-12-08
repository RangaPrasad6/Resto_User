import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { sounds } from '../../utils/sound';

export const AddressModal: React.FC = () => {
  const { isAddressModalOpen, closeAddressModal, savedAddresses, selectAddress, addNewAddress, showToast } = useApp();
  const [label, setLabel] = useState('');
  const [full, setFull] = useState('');

  if (!isAddressModalOpen) return null;

  const handleSave = () => {
    if (!full.trim()) {
      showToast('Please enter full address', '⚠️');
      return;
    }
    sounds.playTap();
    addNewAddress(label.trim() || 'Other', full.trim());
    setLabel('');
    setFull('');
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-zinc-800 rounded-3xl max-w-sm w-full p-5 shadow-2xl space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-extrabold text-gray-900 dark:text-zinc-100">Select Delivery Location</h3>
          <button
            onClick={closeAddressModal}
            className="w-6 h-6 rounded-full bg-gray-100 dark:bg-zinc-700 hover:bg-gray-200 dark:hover:bg-zinc-600 text-gray-500 dark:text-zinc-300 font-bold text-xs flex items-center justify-center"
          >
            ✕
          </button>
        </div>

        {/* Saved Addresses list */}
        <div className="space-y-2">
          {savedAddresses.map(addr => (
            <div
              key={addr.id}
              onClick={() => selectAddress(addr)}
              className={`p-3 rounded-2xl border transition-all flex items-center justify-between cursor-pointer ${
                addr.default
                  ? 'border-[#23A056] bg-emerald-50/50 dark:bg-emerald-950/40'
                  : 'border-gray-200 dark:border-zinc-700 hover:border-gray-300 dark:hover:border-zinc-600'
              }`}
            >
              <div>
                <h5 className="text-xs font-bold text-gray-900 dark:text-zinc-100">{addr.label}</h5>
                <p className="text-[11px] text-gray-500 dark:text-zinc-400 mt-0.5">{addr.full}</p>
              </div>
              <div
                className={`w-5 h-5 rounded-full border flex items-center justify-center text-white text-[10px] ${
                  addr.default
                    ? 'border-[#23A056] bg-[#23A056]'
                    : 'border-gray-300 dark:border-zinc-600'
                }`}
              >
                {addr.default ? '✓' : ''}
              </div>
            </div>
          ))}
        </div>

        {/* Add New Address Form */}
        <div className="pt-3 border-t border-gray-100 dark:border-zinc-700 space-y-2">
          <span className="text-xs font-bold text-gray-700 dark:text-zinc-200 block">Add New Location</span>
          <input
            type="text"
            value={label}
            onChange={e => setLabel(e.target.value)}
            placeholder="Label (e.g. Partner's House, Studio)"
            className="w-full text-xs p-2.5 border border-gray-200 dark:border-zinc-700 rounded-xl outline-none focus:border-[#23A056] bg-white dark:bg-zinc-750 text-gray-900 dark:text-zinc-100 placeholder-gray-400 dark:placeholder-zinc-500"
          />
          <input
            type="text"
            value={full}
            onChange={e => setFull(e.target.value)}
            placeholder="Address (e.g. 50 Bangsar Baru, KL)"
            className="w-full text-xs p-2.5 border border-gray-200 dark:border-zinc-700 rounded-xl outline-none focus:border-[#23A056] bg-white dark:bg-zinc-750 text-gray-900 dark:text-zinc-100 placeholder-gray-400 dark:placeholder-zinc-500"
          />
          <button
            onClick={handleSave}
            className="w-full bg-[#23A056] text-white text-xs font-bold py-2.5 rounded-xl hover:bg-emerald-600 active:scale-95 transition-all shadow-sm"
          >
            Save Address
          </button>
        </div>
      </div>
    </div>
  );
};

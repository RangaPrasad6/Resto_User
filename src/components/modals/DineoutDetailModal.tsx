import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { sounds } from '../../utils/sound';

export const DineoutDetailModal: React.FC = () => {
  const {
    selectedDineoutRestaurant,
    closeDineoutDetail,
    openBookingModal,
    openPayBillModal,
    showToast,
  } = useApp();

  const [activePhoto, setActivePhoto] = useState<string>('');

  useEffect(() => {
    if (selectedDineoutRestaurant) {
      setActivePhoto(selectedDineoutRestaurant.image);
    }
  }, [selectedDineoutRestaurant]);

  if (!selectedDineoutRestaurant) return null;

  const rest = selectedDineoutRestaurant;

  return (
    <div className="fixed inset-0 bg-black/65 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fadeIn">
      <div className="bg-white dark:bg-zinc-800 rounded-t-[36px] sm:rounded-3xl max-w-sm w-full overflow-hidden shadow-2xl max-h-[92vh] flex flex-col">
        {/* Top Photo Hero */}
        <div className="relative h-48 w-full bg-zinc-200 dark:bg-zinc-700 flex-shrink-0">
          <img
            src={activePhoto || rest.image}
            alt={rest.name}
            className="w-full h-full object-cover transition-all duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/30" />

          <button
            onClick={closeDineoutDetail}
            className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-black/50 backdrop-blur-md text-white font-bold text-xs flex items-center justify-center hover:bg-black/70"
          >
            ✕
          </button>

          <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1 text-[10px] font-black px-2.5 py-1 rounded-full bg-gradient-to-r from-emerald-600 to-green-500 text-white shadow">
            <span>⚡</span> {rest.offerText}
          </span>

          <div className="absolute bottom-3 left-4 right-4 text-white">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-lg font-black leading-tight drop-shadow">{rest.name}</h3>
              <span className="text-xs font-extrabold bg-emerald-600 px-2 py-0.5 rounded-lg flex items-center gap-1">
                ★ {rest.rating}
              </span>
            </div>
            <p className="text-[11px] text-zinc-200 mt-0.5">
              {rest.cuisines} · ${rest.costForTwo} for two · {rest.reviewCount.toLocaleString()} reviews
            </p>
          </div>
        </div>

        {/* Scrollable Details Body */}
        <div className="p-4 space-y-4 overflow-y-auto flex-1">
          {/* Photo Gallery Thumbnails */}
          <div className="space-y-1.5">
            <span className="text-[10px] font-bold text-gray-500 dark:text-zinc-400 uppercase tracking-wider">
              Photos & Ambience
            </span>
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {rest.gallery.map((imgUrl, idx) => {
                const isSelected = (activePhoto || rest.image) === imgUrl;
                return (
                  <button
                    type="button"
                    key={idx}
                    onClick={() => {
                      sounds.playTap();
                      setActivePhoto(imgUrl);
                    }}
                    className={`w-16 h-12 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all ${
                      isSelected
                        ? 'border-[#23A056] ring-2 ring-emerald-500/30 scale-105'
                        : 'border-transparent opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img src={imgUrl} alt={`${rest.name} ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Description */}
          <p className="text-xs text-gray-600 dark:text-zinc-300 leading-relaxed">
            {rest.description}
          </p>

          {/* Info Grid: Address, Hours, Phone */}
          <div className="bg-gray-50 dark:bg-zinc-750 rounded-2xl p-3 border border-gray-100 dark:border-zinc-700 space-y-2 text-xs">
            <div className="flex items-start gap-2">
              <span>📍</span>
              <span className="text-gray-700 dark:text-zinc-200 font-medium">{rest.address}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-gray-700 dark:text-zinc-200 font-medium">
                <span>🕒</span> {rest.openHours}
              </span>
              <span className="text-[10px] font-extrabold text-[#23A056] bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full">
                Open Now
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-gray-700 dark:text-zinc-200 font-medium">
                <span>📞</span> {rest.phone}
              </span>
              <button
                onClick={() => showToast(`Calling ${rest.name}...`, '📞')}
                className="text-[11px] font-bold text-[#23A056] hover:underline"
              >
                Call
              </button>
            </div>
          </div>

          {/* Signature Dishes */}
          <div className="space-y-1.5">
            <span className="text-[10px] font-bold text-gray-500 dark:text-zinc-400 uppercase tracking-wider">
              Must-Try Signature Dishes
            </span>
            <div className="flex flex-wrap gap-1.5">
              {rest.signatureDishes.map(dish => (
                <span
                  key={dish}
                  className="text-[11px] font-bold px-2.5 py-1 rounded-xl bg-amber-50 dark:bg-amber-950/30 text-amber-900 dark:text-amber-300 border border-amber-200/70 dark:border-amber-900/50"
                >
                  🍽️ {dish}
                </span>
              ))}
            </div>
          </div>

          {/* Amenities */}
          <div className="space-y-1.5">
            <span className="text-[10px] font-bold text-gray-500 dark:text-zinc-400 uppercase tracking-wider">
              Facilities & Vibe
            </span>
            <div className="flex flex-wrap gap-1.5">
              {rest.amenities.map(am => (
                <span
                  key={am}
                  className="text-[10px] font-semibold px-2.5 py-1 rounded-lg bg-gray-100 dark:bg-zinc-700 text-gray-700 dark:text-zinc-200"
                >
                  ✓ {am}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Sticky Bottom CTAs */}
        <div className="p-4 border-t border-gray-100 dark:border-zinc-700 bg-white dark:bg-zinc-800 grid grid-cols-2 gap-2.5 flex-shrink-0">
          <button
            onClick={() => {
              closeDineoutDetail();
              openBookingModal(rest);
            }}
            className="py-3 rounded-2xl border border-[#23A056] text-[#23A056] dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 text-xs font-extrabold transition-colors active:scale-95"
          >
            🪑 Book a Table
          </button>
          <button
            onClick={() => {
              closeDineoutDetail();
              openPayBillModal(rest);
            }}
            className="py-3 rounded-2xl bg-[#23A056] hover:bg-[#1E8A49] text-white text-xs font-extrabold shadow-md active:scale-95 transition-all"
          >
            💳 Pay Bill & Save
          </button>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { sounds } from '../../utils/sound';

const DINEOUT_FILTERS = ['All', '30%+ Off', 'Outdoor', 'Top Rated 4.8+'] as const;

export const DineoutView: React.FC = () => {
  const {
    dineoutRestaurants,
    openBookingModal,
    openPayBillModal,
    openDineoutDetail,
    setDineoutMode,
  } = useApp();
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [query, setQuery] = useState<string>('');

  const filtered = dineoutRestaurants.filter(rest => {
    if (query.trim()) {
      const q = query.toLowerCase();
      const matches =
        rest.name.toLowerCase().includes(q) ||
        rest.cuisines.toLowerCase().includes(q) ||
        rest.locality.toLowerCase().includes(q) ||
        rest.address.toLowerCase().includes(q);
      if (!matches) return false;
    }

    if (activeFilter === '30%+ Off') return rest.discountPercent >= 30;
    if (activeFilter === 'Outdoor') {
      return rest.amenities.some(
        a => a.toLowerCase().includes('outdoor') || a.toLowerCase().includes('rooftop')
      );
    }
    if (activeFilter === 'Top Rated 4.8+') return rest.rating >= 4.8;
    return true;
  });

  return (
    <div className="space-y-4 pb-8 animate-fadeIn">
      {/* Dineout Hero Banner */}
      <div className="px-4 -mt-4">
        <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#1B1238] via-[#2C1B54] to-[#123D28] text-white p-4 shadow-[0_8px_25px_rgba(27,18,56,0.3)] border border-purple-900/40">
          <div className="absolute -right-6 -bottom-6 w-36 h-36 rounded-full bg-purple-500/20 filter blur-xl pointer-events-none" />
          <div className="relative z-10 flex items-center justify-between gap-2">
            <div className="space-y-1.5 max-w-[220px]">
              <span className="inline-block text-[9px] font-black tracking-wider uppercase px-2 py-0.5 rounded-full border border-amber-400/60 text-amber-300 bg-amber-950/40">
                FOODIE DINEOUT
              </span>
              <h3 className="text-lg font-black text-white leading-tight">
                Up to 35% OFF on Dining Bills
              </h3>
              <p className="text-[11px] text-purple-100/90 font-medium">
                Book tables free & pay bills via app for instant savings.
              </p>
              <div className="pt-1.5 flex items-center gap-2">
                <button
                  onClick={() => openBookingModal()}
                  className="px-3 py-1 rounded-full bg-white text-gray-900 text-xs font-bold shadow-md active:scale-95 transition-all"
                >
                  Book a Table →
                </button>
                <button
                  onClick={() => {
                    sounds.playTap();
                    setDineoutMode(false);
                  }}
                  className="px-2.5 py-1 rounded-full bg-white/10 text-white text-[11px] font-bold border border-white/15 hover:bg-white/20"
                >
                  Back to Delivery
                </button>
              </div>
            </div>
            <div className="text-5xl select-none pr-1">🍽️</div>
          </div>
        </div>
      </div>

      {/* Dineout Search Bar */}
      <div className="px-4">
        <div className="relative flex items-center">
          <span className="absolute left-3.5 text-gray-400 dark:text-zinc-500 text-sm">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.5"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </span>
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search dineout spots, cuisines, areas..."
            className="w-full bg-white dark:bg-zinc-800 text-xs font-semibold text-gray-800 dark:text-zinc-100 placeholder-gray-400 dark:placeholder-zinc-500 pl-10 pr-8 py-3 rounded-2xl shadow-[0_2px_12px_rgba(0,0,0,0.04)] border border-gray-100 dark:border-zinc-700/80 outline-none focus:border-[#23A056]"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute right-3 w-5 h-5 rounded-full bg-gray-100 dark:bg-zinc-700 text-gray-500 dark:text-zinc-300 text-[10px] font-bold flex items-center justify-center"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Filter Pills */}
      <div className="flex items-center gap-2 px-4 overflow-x-auto pb-1">
        {DINEOUT_FILTERS.map(filter => {
          const isActive = activeFilter === filter;
          return (
            <button
              key={filter}
              onClick={() => {
                sounds.playTap();
                setActiveFilter(filter);
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold flex-shrink-0 border transition-all ${
                isActive
                  ? 'bg-[#23A056] text-white border-[#23A056] shadow-sm'
                  : 'bg-white dark:bg-zinc-800 text-gray-700 dark:text-zinc-300 border-gray-200 dark:border-zinc-700'
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      {/* Dineout Restaurants List */}
      <div className="px-4 space-y-3.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-4 bg-[#23A056] rounded-full inline-block" />
            <h3 className="text-sm font-extrabold text-gray-900 dark:text-zinc-100 tracking-tight">
              Trending Dineout Spots ({filtered.length})
            </h3>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-10 bg-white dark:bg-zinc-800 rounded-3xl border border-dashed border-gray-200 dark:border-zinc-700">
            <span className="text-3xl block mb-2">🍽️</span>
            <p className="text-xs font-bold text-gray-700 dark:text-zinc-200">
              No dining spots match this filter
            </p>
            <button
              onClick={() => {
                setActiveFilter('All');
                setQuery('');
              }}
              className="mt-3 px-3 py-1.5 bg-[#23A056] text-white text-xs font-bold rounded-xl"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          filtered.map(rest => (
            <div
              key={rest.id}
              className="bg-white dark:bg-zinc-800 rounded-3xl overflow-hidden border border-gray-100 dark:border-zinc-700/70 shadow-[0_2px_16px_rgba(0,0,0,0.05)] group"
            >
              {/* Cover Image with Overlay Badges */}
              <div
                onClick={() => openDineoutDetail(rest)}
                className="relative h-36 w-full overflow-hidden cursor-pointer bg-zinc-200 dark:bg-zinc-700"
              >
                <img
                  src={rest.image}
                  alt={rest.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-black/20" />

                {/* Top Left Offer Pill */}
                <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 text-[10px] font-black px-2.5 py-1 rounded-full bg-gradient-to-r from-emerald-600 to-green-500 text-white shadow-md">
                  <span>⚡</span> {rest.offerText}
                </span>

                {/* Top Right Rating Pill */}
                <span className="absolute top-2.5 right-2.5 text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-white flex items-center gap-1">
                  <span className="text-amber-400">★</span> {rest.rating}
                  <span className="text-[10px] text-zinc-300 font-normal">
                    ({rest.reviewCount >= 1000 ? `${(rest.reviewCount / 1000).toFixed(1)}k` : rest.reviewCount})
                  </span>
                </span>

                {/* Bottom Overlay Info */}
                <div className="absolute bottom-2.5 left-3 right-3 flex items-end justify-between text-white">
                  <div>
                    <h4 className="text-sm font-black tracking-tight leading-tight drop-shadow">
                      {rest.name}
                    </h4>
                    <p className="text-[10px] text-zinc-200 font-medium">
                      🕒 {rest.openHours}
                    </p>
                  </div>
                  <span className="text-[10px] font-bold bg-white/20 backdrop-blur-md px-2 py-0.5 rounded-lg border border-white/20">
                    {rest.gallery.length} Photos ›
                  </span>
                </div>
              </div>

              {/* Card Body Details */}
              <div className="p-3.5 space-y-2.5">
                <div
                  onClick={() => openDineoutDetail(rest)}
                  className="cursor-pointer space-y-1"
                >
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-bold text-gray-700 dark:text-zinc-200">
                      {rest.cuisines}
                    </span>
                    <span className="font-extrabold text-[#23A056]">
                      ${rest.costForTwo} for two
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-500 dark:text-zinc-400 truncate">
                    📍 {rest.address} · {rest.distance}
                  </p>
                  <p className="text-[11px] text-gray-500 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                    {rest.description}
                  </p>
                </div>

                {/* Amenities */}
                <div className="flex items-center gap-1.5 flex-wrap">
                  {rest.amenities.map(am => (
                    <span
                      key={am}
                      className="text-[10px] font-semibold px-2 py-0.5 rounded-lg bg-gray-100 dark:bg-zinc-750 text-gray-600 dark:text-zinc-300"
                    >
                      {am}
                    </span>
                  ))}
                </div>

                {/* Action Buttons: Details, Book Table & Pay Bill */}
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-gray-100 dark:border-zinc-700/60">
                  <button
                    onClick={() => openBookingModal(rest)}
                    className="py-2 rounded-xl border border-[#23A056] text-[#23A056] dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 text-xs font-extrabold transition-colors active:scale-95"
                  >
                    🪑 Book Table
                  </button>
                  <button
                    onClick={() => openPayBillModal(rest)}
                    className="py-2 rounded-xl bg-[#23A056] hover:bg-[#1E8A49] text-white text-xs font-extrabold shadow-sm transition-all active:scale-95"
                  >
                    💳 Pay Bill & Save
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

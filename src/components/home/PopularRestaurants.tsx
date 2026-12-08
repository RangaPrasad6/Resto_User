import React from 'react';
import { useApp } from '../../context/AppContext';
import { FoodSVG } from '../../assets/FoodSVGs';

export const PopularRestaurants: React.FC = () => {
  const { restaurants, openBookingModal } = useApp();

  return (
    <div className="space-y-2.5">
      <div className="px-4 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-4 bg-[#23A056] rounded-full inline-block" />
          <h3 className="text-sm font-extrabold text-gray-900 dark:text-zinc-100 tracking-tight">
            Popular restaurants near you
          </h3>
        </div>
        <button
          onClick={() => openBookingModal()}
          className="text-xs font-bold text-[#23A056] hover:underline"
        >
          Book Table
        </button>
      </div>

      <div className="flex items-center gap-3.5 px-4 overflow-x-auto smooth-scroll pb-1">
        {restaurants.map(rest => (
          <div
            key={rest.id}
            onClick={() => openBookingModal(rest)}
            title={`Reserve a table at ${rest.name}`}
            className="min-w-[210px] sm:min-w-[230px] bg-white dark:bg-zinc-800 rounded-3xl p-3.5 border border-gray-100 dark:border-zinc-700/70 shadow-[0_2px_12px_rgba(0,0,0,0.03)] flex flex-col justify-between flex-shrink-0 hover:shadow-md transition-all cursor-pointer group"
          >
            {/* Image & Badge Container */}
            <div
              className={`relative w-full h-28 rounded-2xl ${rest.bgColor} dark:${rest.darkBgColor || 'bg-zinc-700/40'} flex items-center justify-center p-3 mb-2.5 overflow-hidden transition-colors`}
            >
              <span
                className={`absolute top-2 left-2 text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${rest.badgeColor} dark:${rest.darkBadgeColor || 'bg-zinc-800 text-zinc-300 border-zinc-700'} z-10`}
              >
                {rest.badge}
              </span>
              <div className="w-20 h-20 transform group-hover:scale-105 transition-transform">
                <FoodSVG name={rest.svg} />
              </div>
            </div>

            {/* Info */}
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-gray-900 dark:text-zinc-100 group-hover:text-[#23A056] transition-colors">
                  {rest.name}
                </h4>
                <span className="text-xs font-bold text-amber-500 flex items-center gap-0.5">
                  ★ <span className="text-gray-800 dark:text-zinc-200">{rest.rating}</span>
                </span>
              </div>
              <p className="text-[11px] text-gray-400 dark:text-zinc-400 font-medium">{rest.cuisines}</p>
              <p className="text-[11px] text-gray-500 dark:text-zinc-300 font-semibold">
                {rest.deliveryTime} · {rest.distance}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

import React from 'react';
import { useApp } from '../../context/AppContext';
import { FoodSVG } from '../../assets/FoodSVGs';

export const PopularDishes: React.FC = () => {
  const {
    popularDishes,
    activeCategory,
    searchQuery,
    favorites,
    toggleFavorite,
    addToCart,
    openDishModal,
    selectCategory
  } = useApp();

  let filtered = popularDishes;

  // Filter by category
  if (activeCategory !== 'All') {
    filtered = filtered.filter(d => d.category === activeCategory);
  }

  // Filter by search query
  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(
      d =>
        d.name.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q)
    );
  }

  return (
    <div id="section-popular-dishes" className="space-y-2.5 px-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-4 bg-[#23A056] rounded-full inline-block" />
          <h3 className="text-sm font-extrabold text-gray-900 dark:text-zinc-100 tracking-tight">
            Popular right now
          </h3>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-10 bg-white dark:bg-zinc-800 rounded-3xl border border-dashed border-gray-200 dark:border-zinc-700">
          <span className="text-3xl block mb-2">🍽️</span>
          <h4 className="text-sm font-bold text-gray-700 dark:text-zinc-200">No dishes found</h4>
          <p className="text-xs text-gray-400 dark:text-zinc-400 mt-1">Try another category or search keyword</p>
          <button
            onClick={() => selectCategory('All')}
            className="mt-3 px-3 py-1.5 bg-[#23A056] text-white text-xs font-bold rounded-xl shadow-sm"
          >
            View All Dishes
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 pb-6">
          {filtered.map(dish => {
            const isFav = favorites.includes(dish.id);
            return (
              <div
                key={dish.id}
                className="bg-white dark:bg-zinc-800 rounded-3xl p-3 border border-gray-100 dark:border-zinc-700/70 shadow-[0_2px_14px_rgba(0,0,0,0.03)] flex flex-col justify-between hover:shadow-md transition-all group"
              >
                {/* Top header with title, price and favorite */}
                <div className="flex items-start justify-between gap-1 mb-1">
                  <div className="min-w-0 flex-1">
                    <h4
                      className="text-xs font-bold text-gray-900 dark:text-zinc-100 leading-snug truncate"
                      title={dish.name}
                    >
                      {dish.name}
                    </h4>
                    <p className="text-xs font-extrabold text-gray-900 dark:text-zinc-100 mt-0.5">
                      ${dish.price.toFixed(2)}
                    </p>
                  </div>
                  <button
                    onClick={() => toggleFavorite(dish.id)}
                    title={isFav ? 'Remove from favorites' : 'Save dish'}
                    className="text-gray-300 dark:text-zinc-600 hover:text-rose-500 transition-colors p-1 -mr-1 -mt-1 active:scale-125"
                  >
                    <svg
                      className={`w-4 h-4 ${
                        isFav ? 'fill-rose-500 text-rose-500' : 'fill-none stroke-current'
                      }`}
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
                      />
                    </svg>
                  </button>
                </div>

                {/* Center 3D Food Illustration */}
                <div
                  onClick={() => openDishModal(dish)}
                  className={`w-full h-28 rounded-2xl ${dish.bgColor} dark:${dish.darkBgColor || 'bg-zinc-700/40'} flex items-center justify-center p-3 my-2 cursor-pointer relative overflow-hidden group-hover:scale-[1.02] transition-all`}
                >
                  <div className="w-20 h-20 transform group-hover:scale-105 transition-transform">
                    <FoodSVG name={dish.svg} />
                  </div>
                </div>

                {/* Bottom Stats & Add Button */}
                <div className="flex items-center justify-between pt-1">
                  <div className="space-y-0.5 text-[10px] text-gray-400 dark:text-zinc-400 font-medium">
                    <p className="flex items-center gap-1">
                      <span>🔥</span>{' '}
                      <span className="font-semibold text-gray-600 dark:text-zinc-300">{dish.calories} Cal</span>
                    </p>
                    <p className="flex items-center gap-1">
                      <span>⏱</span> <span>{dish.prepTime}</span>
                    </p>
                  </div>
                  <button
                    onClick={() => addToCart(dish)}
                    title="Add to cart"
                    className="w-8 h-8 rounded-full bg-[#23A056] hover:bg-[#1E8A49] text-white flex items-center justify-center text-base font-bold shadow-md active:scale-90 transition-transform"
                  >
                    +
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

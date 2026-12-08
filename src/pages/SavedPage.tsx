import React from 'react';
import { useApp } from '../context/AppContext';
import { FoodSVG } from '../assets/FoodSVGs';

export const SavedPage: React.FC = () => {
  const { popularDishes, favorites, toggleFavorite, addToCart, selectTab } = useApp();

  const savedDishes = popularDishes.filter(d => favorites.includes(d.id));

  return (
    <div className="px-4 pt-4 space-y-4 pb-24">
      <div className="flex items-center justify-between border-b border-gray-100 dark:border-zinc-800 pb-3">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-4 bg-[#23A056] rounded-full inline-block" />
          <h3 className="text-base font-extrabold text-gray-900 dark:text-zinc-100">Your Saved Favorites</h3>
        </div>
        <span className="text-xs font-bold text-gray-400 dark:text-zinc-500">Tap dish to reorder</span>
      </div>

      {savedDishes.length === 0 ? (
        <div className="text-center py-16 px-4">
          <span className="text-4xl block mb-3">🤍</span>
          <h3 className="text-base font-bold text-gray-800 dark:text-zinc-200">Your saved list is empty</h3>
          <p className="text-xs text-gray-400 dark:text-zinc-400 mt-1 max-w-xs mx-auto">
            Tap the heart icon on any mouth-watering dish to save it here for fast ordering!
          </p>
          <button
            onClick={() => selectTab('home')}
            className="mt-4 px-4 py-2 bg-[#23A056] text-white text-xs font-bold rounded-xl shadow-md"
          >
            Explore Menu
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {savedDishes.map(dish => (
            <div
              key={dish.id}
              className="bg-white dark:bg-zinc-800 rounded-3xl p-3.5 border border-gray-100 dark:border-zinc-700/70 shadow-[0_2px_12px_rgba(0,0,0,0.03)] flex items-center justify-between gap-3"
            >
              <div
                className={`w-16 h-16 rounded-2xl ${dish.bgColor} dark:${dish.darkBgColor || 'bg-zinc-700/50'} p-2 flex items-center justify-center flex-shrink-0`}
              >
                <FoodSVG name={dish.svg} />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-xs font-bold text-gray-900 dark:text-zinc-100 truncate">{dish.name}</h4>
                <p className="text-[11px] text-gray-400 dark:text-zinc-400 mt-0.5">
                  {dish.calories} Cal · {dish.prepTime}
                </p>
                <p className="text-xs font-extrabold text-[#23A056] mt-1">${dish.price.toFixed(2)}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => toggleFavorite(dish.id)}
                  className="p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-xl transition-colors"
                  title="Remove from saved"
                >
                  ✕
                </button>
                <button
                  onClick={() => addToCart(dish)}
                  className="px-3 py-1.5 bg-[#23A056] hover:bg-[#1E8A49] text-white text-xs font-bold rounded-xl shadow-sm active:scale-95 transition-transform"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

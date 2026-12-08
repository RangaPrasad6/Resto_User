import React from 'react';
import { useApp } from '../../context/AppContext';
import { FoodSVG } from '../../assets/FoodSVGs';

export const Categories: React.FC = () => {
  const { categories, activeCategory, selectCategory } = useApp();

  return (
    <div className="space-y-2.5">
      <div className="px-4 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-4 bg-[#23A056] rounded-full inline-block" />
          <h3 className="text-sm font-extrabold text-gray-900 dark:text-zinc-100 tracking-tight">Categories</h3>
        </div>
        <button
          onClick={() => selectCategory('All')}
          className="text-xs font-bold text-[#23A056] hover:underline"
        >
          See All
        </button>
      </div>

      {/* Horizontal Scroll of Category Circles */}
      <div className="flex items-center gap-3.5 px-4 overflow-x-auto smooth-scroll pb-1">
        {categories.map(cat => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => selectCategory(cat.id)}
              className="flex flex-col items-center gap-1.5 flex-shrink-0 group focus:outline-none transition-transform active:scale-95"
            >
              <div
                className={`w-14 h-14 rounded-full flex items-center justify-center p-2.5 transition-all duration-200 ${
                  isActive
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 border-2 border-[#23A056] shadow-sm ring-4 ring-emerald-500/10'
                    : 'bg-white dark:bg-zinc-800 border border-gray-100 dark:border-zinc-700/80 shadow-sm hover:border-gray-200'
                }`}
              >
                <div className="w-8 h-8">
                  <FoodSVG name={cat.svg} />
                </div>
              </div>
              <span
                className={`text-xs font-semibold ${
                  isActive
                    ? 'text-[#23A056] font-bold'
                    : 'text-gray-600 dark:text-zinc-400 group-hover:text-gray-900 dark:group-hover:text-zinc-200'
                }`}
              >
                {cat.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

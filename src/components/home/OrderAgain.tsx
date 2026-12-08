import React from 'react';
import { useApp } from '../../context/AppContext';
import { FoodSVG } from '../../assets/FoodSVGs';
import { sounds } from '../../utils/sound';

export const OrderAgain: React.FC = () => {
  const { orderAgain, addToCart, popularDishes } = useApp();

  const handleReorder = (dishId: string, name: string, price: number, svg: string) => {
    sounds.playAddToCart();
    const dish = popularDishes.find(d => d.id === dishId) || {
      id: dishId,
      name,
      price,
      calories: 500,
      prepTime: '20 min',
      svg,
      category: 'Burger',
      bgColor: 'bg-amber-50',
      rating: 4.8,
      description: name
    };
    addToCart(dish);
  };

  return (
    <div className="space-y-2.5">
      <div className="px-4 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-4 bg-[#23A056] rounded-full inline-block" />
          <h3 className="text-sm font-extrabold text-gray-900 dark:text-zinc-100 tracking-tight">Order again</h3>
        </div>
      </div>

      {/* Horizontal Scroll Cards */}
      <div className="flex items-center gap-3 px-4 overflow-x-auto smooth-scroll pb-1">
        {orderAgain.map(item => (
          <div
            key={item.id}
            className="min-w-[210px] sm:min-w-[230px] bg-white dark:bg-zinc-800 rounded-2xl p-3 border border-gray-100 dark:border-zinc-700/70 shadow-[0_2px_10px_rgba(0,0,0,0.03)] flex items-center justify-between gap-3 flex-shrink-0 hover:shadow-md transition-all"
          >
            <div className="w-12 h-12 rounded-xl bg-amber-50/70 dark:bg-zinc-700/50 p-1 flex items-center justify-center flex-shrink-0">
              <FoodSVG name={item.svg} />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-xs font-bold text-gray-900 dark:text-zinc-100 truncate">{item.name}</h4>
              <p className="text-[11px] text-gray-400 dark:text-zinc-400 mt-0.5">
                {item.timeAgo} · <span className="font-bold text-gray-700 dark:text-zinc-200">${item.price.toFixed(2)}</span>
              </p>
            </div>
            <button
              onClick={() => handleReorder(item.dishId, item.name, item.price, item.svg)}
              title={`Reorder ${item.name}`}
              className="w-8 h-8 rounded-full bg-[#23A056] hover:bg-[#1E8A49] text-white flex items-center justify-center shadow-md active:scale-90 transition-all flex-shrink-0"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

import React from 'react';
import { useApp } from '../../context/AppContext';
import { FoodSVG } from '../../assets/FoodSVGs';
import { sounds } from '../../utils/sound';

export const FastDelivery: React.FC = () => {
  const { fastDelivery, addToCart, popularDishes } = useApp();

  const handleAddFastItem = (dishId: string, name: string, price: number, svg: string) => {
    sounds.playAddToCart();
    const dish = popularDishes.find(d => d.id === dishId) || {
      id: dishId,
      name,
      price,
      calories: 200,
      prepTime: '10 min',
      svg,
      category: 'Drinks',
      bgColor: 'bg-rose-50',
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
          <h3 className="text-sm font-extrabold text-gray-900 dark:text-zinc-100 tracking-tight">
            Fast delivery · 15 min or less
          </h3>
        </div>
      </div>

      <div className="flex items-center gap-3 px-4 overflow-x-auto smooth-scroll pb-1">
        {fastDelivery.map(item => (
          <div
            key={item.id}
            className="min-w-[140px] sm:min-w-[150px] bg-white dark:bg-zinc-800 rounded-3xl p-3 border border-gray-100 dark:border-zinc-700/70 shadow-[0_2px_10px_rgba(0,0,0,0.03)] flex flex-col justify-between flex-shrink-0 hover:shadow-md transition-all"
          >
            <div
              className={`w-full h-24 rounded-2xl ${item.bgColor} dark:${item.darkBgColor || 'bg-zinc-700/40'} flex items-center justify-center p-2 mb-2 transition-colors`}
            >
              <div className="w-16 h-16">
                <FoodSVG name={item.svg} />
              </div>
            </div>
            <div className="space-y-0.5">
              <h5
                className="text-xs font-bold text-gray-900 dark:text-zinc-100 truncate"
                title={item.fullName || item.name}
              >
                {item.name}
              </h5>
              <p className="text-xs font-bold text-gray-800 dark:text-zinc-200">${item.price.toFixed(2)}</p>
            </div>
            <div className="flex items-center justify-end mt-1.5">
              <button
                onClick={() =>
                  handleAddFastItem(item.dishId, item.fullName || item.name, item.price, item.svg)
                }
                title="Add to cart"
                className="w-7 h-7 rounded-full bg-[#23A056] hover:bg-[#1E8A49] text-white flex items-center justify-center text-sm font-bold shadow-md active:scale-90 transition-transform"
              >
                +
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { FoodSVG } from '../../assets/FoodSVGs';
import { sounds } from '../../utils/sound';

export const DishDetailModal: React.FC = () => {
  const { isDishModalOpen, activeModalDish, closeDishModal, addToCart } = useApp();
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (isDishModalOpen) {
      setQuantity(1);
    }
  }, [isDishModalOpen]);

  if (!isDishModalOpen || !activeModalDish) return null;

  const handleAdd = () => {
    sounds.playAddToCart();
    for (let i = 0; i < quantity; i++) {
      addToCart(activeModalDish);
    }
    closeDishModal();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 transition-all animate-fadeIn">
      <div className="bg-white dark:bg-zinc-800 rounded-t-[36px] sm:rounded-3xl max-w-sm w-full p-5 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
            Foodie Signature
          </span>
          <button
            onClick={closeDishModal}
            className="w-7 h-7 rounded-full bg-gray-100 dark:bg-zinc-700 hover:bg-gray-200 dark:hover:bg-zinc-600 text-gray-500 dark:text-zinc-300 font-bold flex items-center justify-center"
          >
            ✕
          </button>
        </div>

        {/* Dish Image Showcase */}
        <div
          className={`w-full h-36 rounded-2xl ${activeModalDish.bgColor} dark:${activeModalDish.darkBgColor || 'bg-zinc-700/50'} p-4 flex items-center justify-center shadow-inner transition-colors`}
        >
          <div className="w-28 h-28">
            <FoodSVG name={activeModalDish.svg} />
          </div>
        </div>

        <div>
          <div className="flex items-start justify-between">
            <h3 className="text-base font-extrabold text-gray-900 dark:text-zinc-100">{activeModalDish.name}</h3>
            <span className="text-base font-black text-[#23A056]">${activeModalDish.price.toFixed(2)}</span>
          </div>
          <p className="text-xs text-gray-500 dark:text-zinc-400 mt-1 leading-relaxed">
            {activeModalDish.description}
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs font-semibold text-gray-600 dark:text-zinc-400 py-1 border-y border-gray-100 dark:border-zinc-700">
          <span className="flex items-center gap-1">
            <span>🔥</span> <span>{activeModalDish.calories} Calories</span>
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <span>⏱</span> <span>{activeModalDish.prepTime}</span>
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <span>⭐</span> {activeModalDish.rating} (500+ reviews)
          </span>
        </div>

        {/* Quantity Counter & Add To Cart Button */}
        <div className="pt-2 flex items-center gap-3">
          <div className="flex items-center gap-3 bg-gray-100 dark:bg-zinc-700 px-3 py-2 rounded-2xl">
            <button
              onClick={() => {
                sounds.playTap();
                setQuantity(q => Math.max(1, q - 1));
              }}
              className="text-sm font-bold text-gray-600 dark:text-zinc-300 hover:text-black dark:hover:text-white w-5 h-5 flex items-center justify-center"
            >
              -
            </button>
            <span className="text-xs font-bold text-gray-900 dark:text-zinc-100 min-w-[14px] text-center">
              {quantity}
            </span>
            <button
              onClick={() => {
                sounds.playTap();
                setQuantity(q => q + 1);
              }}
              className="text-sm font-bold text-gray-600 dark:text-zinc-300 hover:text-black dark:hover:text-white w-5 h-5 flex items-center justify-center"
            >
              +
            </button>
          </div>
          <button
            onClick={handleAdd}
            className="flex-1 py-3 bg-[#23A056] hover:bg-[#1E8A49] text-white text-xs font-bold rounded-2xl shadow-md active:scale-95 transition-all text-center"
          >
            Add to Cart • ${(activeModalDish.price * quantity).toFixed(2)}
          </button>
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { useApp } from '../context/AppContext';
import { FoodSVG } from '../assets/FoodSVGs';

export const OffersPage: React.FC = () => {
  const { applyCoupon, selectTab } = useApp();

  const handleApplyAndGoToCart = (code: string) => {
    applyCoupon(code);
    selectTab('cart');
  };

  return (
    <div className="px-4 pt-4 space-y-4 pb-24">
      <div className="flex items-center gap-2 border-b border-gray-100 dark:border-zinc-800 pb-3">
        <span className="w-1.5 h-4 bg-[#23A056] rounded-full inline-block" />
        <h3 className="text-base font-extrabold text-gray-900 dark:text-zinc-100">
          Available Deals & Vouchers
        </h3>
      </div>

      <div className="space-y-4">
        {/* Promo 1: 30% OFF */}
        <div className="bg-gradient-to-r from-emerald-600 to-green-700 text-white rounded-3xl p-5 shadow-lg relative overflow-hidden">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-200">
            Exclusive Promo
          </span>
          <h3 className="text-2xl font-black mt-1">30% OFF Your Order</h3>
          <p className="text-xs text-emerald-100 mt-1">
            Valid across all restaurants today. Code: FOODIE30
          </p>
          <button
            onClick={() => handleApplyAndGoToCart('FOODIE30')}
            className="mt-4 px-4 py-2 bg-white text-emerald-800 text-xs font-black rounded-xl shadow-md hover:bg-emerald-50 active:scale-95"
          >
            Apply & Checkout
          </button>
          <div className="w-24 h-24 absolute -right-2 -bottom-2 opacity-80 pointer-events-none">
            <FoodSVG name="pizza" />
          </div>
        </div>

        {/* Promo 2: Free Delivery */}
        <div className="bg-zinc-900 text-white rounded-3xl p-5 shadow-lg relative overflow-hidden border border-zinc-800">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-lime-400">
            Zero Delivery Fee
          </span>
          <h3 className="text-2xl font-black mt-1">Free Delivery Every Order</h3>
          <p className="text-xs text-zinc-400 mt-1">
            Enjoy lightning-fast courier delivery on us. Code: FREESHIP
          </p>
          <button
            onClick={() => handleApplyAndGoToCart('FREESHIP')}
            className="mt-4 px-4 py-2 bg-[#23A056] text-white text-xs font-black rounded-xl shadow-md hover:bg-emerald-600 active:scale-95"
          >
            Apply Voucher
          </button>
          <div className="w-24 h-24 absolute -right-2 -bottom-2 opacity-80 pointer-events-none">
            <FoodSVG name="rider" />
          </div>
        </div>
      </div>
    </div>
  );
};

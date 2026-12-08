import React from 'react';
import { useApp } from '../context/AppContext';
import { FoodSVG } from '../assets/FoodSVGs';

export const CartPage: React.FC = () => {
  const {
    cart,
    updateCartQty,
    appliedCoupon,
    removeCoupon,
    driverTip,
    setDriverTip,
    totals,
    placeOrder,
    openAddressModal,
    selectTab
  } = useApp();

  return (
    <div className="px-4 pt-4 space-y-4 pb-24">
      <div className="flex items-center justify-between border-b border-gray-100 dark:border-zinc-800 pb-3">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-4 bg-[#23A056] rounded-full inline-block" />
          <h3 className="text-base font-extrabold text-gray-900 dark:text-zinc-100">Your Order Cart</h3>
        </div>
        <button onClick={openAddressModal} className="text-xs text-[#23A056] font-bold">
          Change Address
        </button>
      </div>

      {cart.length === 0 ? (
        <div className="text-center py-16 px-4">
          <span className="text-4xl block mb-3">🛍️</span>
          <h4 className="text-base font-bold text-gray-800 dark:text-zinc-200">Your cart is hungry</h4>
          <p className="text-xs text-gray-400 dark:text-zinc-400 mt-1 max-w-xs mx-auto">
            Browse our delicious dishes and add your favorites to checkout.
          </p>
          <button
            onClick={() => selectTab('home')}
            className="mt-4 px-4 py-2 bg-[#23A056] text-white text-xs font-bold rounded-xl shadow-md"
          >
            Browse Menu
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Cart Items */}
          <div className="space-y-2.5">
            {cart.map(item => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 p-3 bg-gray-50/80 dark:bg-zinc-800/80 rounded-2xl border border-gray-100 dark:border-zinc-700/70"
              >
                <div className="w-12 h-12 rounded-xl bg-white dark:bg-zinc-700 p-1 flex items-center justify-center shadow-xs flex-shrink-0">
                  <FoodSVG name={item.svg} />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-gray-900 dark:text-zinc-100 truncate">{item.name}</h4>
                  <p className="text-[11px] text-[#23A056] font-bold mt-0.5">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                  {item.options && item.options.length > 0 && (
                    <p className="text-[9px] text-gray-400 dark:text-zinc-400 truncate">
                      {item.options.join(', ')}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-2 bg-white dark:bg-zinc-700 px-2 py-1 rounded-xl border border-gray-200/80 dark:border-zinc-600 shadow-xs">
                  <button
                    onClick={() => updateCartQty(item.id, -1)}
                    className="w-5 h-5 rounded-md hover:bg-gray-100 dark:hover:bg-zinc-600 text-gray-600 dark:text-zinc-200 font-bold text-xs flex items-center justify-center"
                  >
                    -
                  </button>
                  <span className="text-xs font-bold text-gray-800 dark:text-zinc-100 min-w-[14px] text-center">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateCartQty(item.id, 1)}
                    className="w-5 h-5 rounded-md hover:bg-gray-100 dark:hover:bg-zinc-600 text-gray-600 dark:text-zinc-200 font-bold text-xs flex items-center justify-center"
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Applied Coupon Pill */}
          {appliedCoupon && (
            <div className="bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 px-3 py-2 rounded-2xl text-xs font-bold flex items-center justify-between">
              <span className="font-mono">
                {appliedCoupon.code} (
                {appliedCoupon.discountPercent ? `${appliedCoupon.discountPercent}% OFF` : 'Free Delivery'}
                )
              </span>
              <button
                onClick={removeCoupon}
                className="ml-1 text-emerald-800 dark:text-emerald-400 hover:text-black dark:hover:text-white"
              >
                ✕
              </button>
            </div>
          )}

          {/* Quick Tip Driver Options */}
          <div className="bg-white dark:bg-zinc-800 rounded-2xl p-3 border border-gray-100 dark:border-zinc-700 shadow-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-gray-800 dark:text-zinc-200 flex items-center gap-1">
                <span>🛵</span> Tip your Courier
              </span>
              <span className="text-[11px] text-gray-400 dark:text-zinc-400 font-medium">100% goes to driver</span>
            </div>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 5].map(val => (
                <button
                  key={val}
                  onClick={() => setDriverTip(val)}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-xl transition-all ${
                    driverTip === val
                      ? 'bg-[#23A056] text-white shadow-xs'
                      : 'bg-gray-100 dark:bg-zinc-700 text-gray-700 dark:text-zinc-300 hover:bg-gray-200 dark:hover:bg-zinc-600'
                  }`}
                >
                  ${val}
                </button>
              ))}
            </div>
          </div>

          {/* Summary Breakdown */}
          <div className="bg-white dark:bg-zinc-800 rounded-3xl p-4 border border-gray-100 dark:border-zinc-700 shadow-xs space-y-2 text-xs">
            <div className="flex justify-between text-gray-500 dark:text-zinc-400">
              <span>Subtotal</span>
              <span className="font-bold text-gray-800 dark:text-zinc-200">${totals.subtotal.toFixed(2)}</span>
            </div>
            {totals.discount > 0 && (
              <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-bold">
                <span>Promo Discount</span>
                <span>-${totals.discount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-gray-500 dark:text-zinc-400">
              <span>Delivery Fee</span>
              <span className="font-bold text-gray-800 dark:text-zinc-200">
                {totals.deliveryFee === 0 ? 'FREE' : `$${totals.deliveryFee.toFixed(2)}`}
              </span>
            </div>
            <div className="flex justify-between text-gray-500 dark:text-zinc-400">
              <span>Govt Tax (6%)</span>
              <span className="font-bold text-gray-800 dark:text-zinc-200">${totals.tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-500 dark:text-zinc-400">
              <span>Driver Tip</span>
              <span className="font-bold text-gray-800 dark:text-zinc-200">${totals.tip.toFixed(2)}</span>
            </div>
            <div className="border-t border-gray-100 dark:border-zinc-700 pt-2 flex justify-between text-sm font-extrabold text-gray-900 dark:text-zinc-100">
              <span>Total Amount</span>
              <span className="text-base text-[#23A056] font-black">${totals.total.toFixed(2)}</span>
            </div>
          </div>

          {/* Place Order Button */}
          <button
            onClick={placeOrder}
            className="w-full py-3.5 rounded-2xl bg-[#23A056] hover:bg-[#1E8A49] text-white text-sm font-black shadow-lg shadow-emerald-600/30 active:scale-98 transition-all flex items-center justify-center gap-2"
          >
            <span>Slide to Place Order</span>
            <span>→</span>
          </button>
        </div>
      )}
    </div>
  );
};

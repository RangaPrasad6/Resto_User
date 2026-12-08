import React from 'react';
import { useApp } from '../../context/AppContext';

export const NotificationsModal: React.FC = () => {
  const { isNotificationsModalOpen, closeNotificationsModal } = useApp();

  if (!isNotificationsModalOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-zinc-800 rounded-3xl max-w-sm w-full p-5 shadow-2xl space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-extrabold text-gray-900 dark:text-zinc-100 flex items-center gap-2">
            <span>🔔</span> Notifications
          </h3>
          <button
            onClick={closeNotificationsModal}
            className="w-6 h-6 rounded-full bg-gray-100 dark:bg-zinc-700 hover:bg-gray-200 dark:hover:bg-zinc-600 text-gray-500 dark:text-zinc-300 font-bold text-xs flex items-center justify-center"
          >
            ✕
          </button>
        </div>

        <div className="space-y-2.5 text-xs">
          <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-800/80 space-y-1">
            <div className="flex items-center justify-between font-bold text-emerald-900 dark:text-emerald-300">
              <span>🎉 Special Welcome Voucher</span>
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400">Just now</span>
            </div>
            <p className="text-emerald-800 dark:text-emerald-200 text-[11px]">
              Use promo code FOODIE30 to get 30% discount on your meal today!
            </p>
          </div>

          <div className="p-3 rounded-2xl bg-gray-50 dark:bg-zinc-750 border border-gray-100 dark:border-zinc-700 space-y-1">
            <div className="flex items-center justify-between font-bold text-gray-800 dark:text-zinc-200">
              <span>🛵 Free Shipping Active</span>
              <span className="text-[10px] text-gray-400 dark:text-zinc-500">10m ago</span>
            </div>
            <p className="text-gray-500 dark:text-zinc-400 text-[11px]">
              Zero delivery charges for orders within 5km radius this afternoon.
            </p>
          </div>

          <div className="p-3 rounded-2xl bg-gray-50 dark:bg-zinc-750 border border-gray-100 dark:border-zinc-700 space-y-1">
            <div className="flex items-center justify-between font-bold text-gray-800 dark:text-zinc-200">
              <span>⭐ Burger Hunt Trending</span>
              <span className="text-[10px] text-gray-400 dark:text-zinc-500">1h ago</span>
            </div>
            <p className="text-gray-500 dark:text-zinc-400 text-[11px]">
              Burger Hunt is voted #1 Best Smashed Cheeseburger this week.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

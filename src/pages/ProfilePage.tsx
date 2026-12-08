import React from 'react';
import { useApp } from '../context/AppContext';

export const ProfilePage: React.FC = () => {
  const {
    savedAddresses,
    selectAddress,
    openAddressModal,
    showToast,
    tableBookings,
    openBookingModal,
    openBookingTicket,
    dineoutPayments,
    setDineoutMode,
    selectTab,
  } = useApp();

  return (
    <div className="px-4 pt-4 space-y-4 pb-24">
      <div className="flex items-center gap-2 border-b border-gray-100 dark:border-zinc-800 pb-3">
        <span className="w-1.5 h-4 bg-[#23A056] rounded-full inline-block" />
        <h3 className="text-base font-extrabold text-gray-900 dark:text-zinc-100">My Profile</h3>
      </div>

      <div className="space-y-4">
        {/* User Card */}
        <div className="bg-white dark:bg-zinc-800 rounded-3xl p-4 border border-gray-100 dark:border-zinc-700/70 shadow-[0_2px_12px_rgba(0,0,0,0.03)] flex items-center gap-3">
          <div className="w-14 h-14 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 p-1 flex items-center justify-center font-bold text-emerald-800 dark:text-emerald-300 text-xl flex-shrink-0">
            👨‍💻
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-bold text-gray-900 dark:text-zinc-100">Alex Chen</h3>
            <p className="text-xs text-gray-400 dark:text-zinc-400 truncate">alex.chen@foodie.io · +60 12-345 6789</p>
            <span className="inline-block mt-1 text-[10px] font-extrabold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
              Foodie VIP Member
            </span>
          </div>
        </div>

        {/* My Table Bookings */}
        <div className="bg-white dark:bg-zinc-800 rounded-3xl p-4 border border-gray-100 dark:border-zinc-700/70 shadow-[0_2px_12px_rgba(0,0,0,0.03)] space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold text-gray-800 dark:text-zinc-200 uppercase tracking-wider">
              My Table Bookings ({tableBookings.length})
            </h4>
            <button onClick={() => openBookingModal()} className="text-xs text-[#23A056] font-bold hover:underline">
              + Book Table
            </button>
          </div>
          {tableBookings.length === 0 ? (
            <p className="text-[11px] text-gray-400 dark:text-zinc-400 py-1">
              No table reservations yet. Tap &ldquo;+ Book Table&rdquo; or any restaurant to reserve!
            </p>
          ) : (
            <div className="space-y-2">
              {tableBookings.map(bk => (
                <div
                  key={bk.id}
                  onClick={() => openBookingTicket(bk)}
                  className="p-2.5 rounded-2xl border border-gray-100 dark:border-zinc-700 bg-gray-50/50 dark:bg-zinc-750 flex items-center justify-between cursor-pointer hover:border-[#23A056] transition-all"
                >
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-gray-900 dark:text-zinc-100">
                        {bk.restaurantName}
                      </span>
                      <span className="text-[10px] font-mono text-gray-400">#{bk.bookingCode}</span>
                    </div>
                    <p className="text-[11px] text-gray-500 dark:text-zinc-400 mt-0.5">
                      {bk.date} · {bk.timeSlot} · {bk.tableName} ({bk.area}) · {bk.guests}{' '}
                      {bk.guests === 1 ? 'Guest' : 'Guests'}
                    </p>
                  </div>
                  <span
                    className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                      bk.status === 'confirmed'
                        ? 'bg-emerald-50 dark:bg-emerald-950/60 text-[#23A056]'
                        : 'bg-rose-50 dark:bg-rose-950/60 text-rose-500'
                    }`}
                  >
                    {bk.status === 'confirmed' ? 'Confirmed' : 'Cancelled'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Dineout Bill Payments */}
        <div className="bg-white dark:bg-zinc-800 rounded-3xl p-4 border border-gray-100 dark:border-zinc-700/70 shadow-[0_2px_12px_rgba(0,0,0,0.03)] space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold text-gray-800 dark:text-zinc-200 uppercase tracking-wider">
              Dineout Bill Payments ({dineoutPayments.length})
            </h4>
            <button
              onClick={() => {
                setDineoutMode(true);
                selectTab('home');
              }}
              className="text-xs text-[#23A056] font-bold hover:underline"
            >
              Explore Dineout
            </button>
          </div>
          {dineoutPayments.length === 0 ? (
            <p className="text-[11px] text-gray-400 dark:text-zinc-400 py-1">
              No Dineout bills paid yet. Switch to Dineout in the header to save up to 35% on dining bills!
            </p>
          ) : (
            <div className="space-y-2">
              {dineoutPayments.map(pay => (
                <div
                  key={pay.id}
                  className="p-2.5 rounded-2xl border border-gray-100 dark:border-zinc-700 bg-gray-50/50 dark:bg-zinc-750 flex items-center justify-between"
                >
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-gray-900 dark:text-zinc-100">
                        {pay.restaurantName}
                      </span>
                      <span className="text-[10px] font-mono text-gray-400">#{pay.receiptCode}</span>
                    </div>
                    <p className="text-[11px] text-gray-500 dark:text-zinc-400 mt-0.5">
                      Paid ${pay.finalPaid.toFixed(2)} (Saved ${pay.discountAmount.toFixed(2)}) · {pay.paidAt}
                    </p>
                  </div>
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-[#23A056]">
                    Paid ✓
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Saved Addresses */}
        <div className="bg-white dark:bg-zinc-800 rounded-3xl p-4 border border-gray-100 dark:border-zinc-700/70 shadow-[0_2px_12px_rgba(0,0,0,0.03)] space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold text-gray-800 dark:text-zinc-200 uppercase tracking-wider">
              Saved Addresses
            </h4>
            <button onClick={openAddressModal} className="text-xs text-[#23A056] font-bold hover:underline">
              + Add New
            </button>
          </div>
          <div className="space-y-2">
            {savedAddresses.map(addr => (
              <div
                key={addr.id}
                onClick={() => selectAddress(addr)}
                className={`p-2.5 rounded-2xl border transition-all flex items-center justify-between cursor-pointer ${
                  addr.default
                    ? 'border-[#23A056] bg-emerald-50/40 dark:bg-emerald-950/30'
                    : 'border-gray-100 dark:border-zinc-700 bg-gray-50/50 dark:bg-zinc-750'
                }`}
              >
                <div>
                  <span className="text-xs font-bold text-gray-800 dark:text-zinc-200">{addr.label}</span>
                  <p className="text-[11px] text-gray-500 dark:text-zinc-400">{addr.full}</p>
                </div>
                {addr.default && (
                  <span className="text-xs text-[#23A056] font-bold">Selected ✓</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Settings & Support */}
        <div className="bg-white dark:bg-zinc-800 rounded-3xl p-4 border border-gray-100 dark:border-zinc-700/70 shadow-[0_2px_12px_rgba(0,0,0,0.03)] divide-y divide-gray-100 dark:divide-zinc-700/60 text-xs font-semibold text-gray-700 dark:text-zinc-300">
          <div
            className="py-2.5 flex items-center justify-between cursor-pointer hover:text-[#23A056]"
            onClick={() => showToast('Payment methods: Apple Pay, Visa, GrabPay', '💳')}
          >
            <span className="flex items-center gap-2">
              <span>💳</span> Payment Methods
            </span>
            <span className="text-gray-400 dark:text-zinc-500">›</span>
          </div>
          <div
            className="py-2.5 flex items-center justify-between cursor-pointer hover:text-[#23A056]"
            onClick={() => showToast('Push notifications are active', '🔔')}
          >
            <span className="flex items-center gap-2">
              <span>🔔</span> Push Notifications
            </span>
            <span className="text-[#23A056]">Active</span>
          </div>
          <div
            className="py-2.5 flex items-center justify-between cursor-pointer hover:text-[#23A056]"
            onClick={() => showToast('Foodie App v3.0 (React + Tailwind)', '📱')}
          >
            <span className="flex items-center gap-2">
              <span>✨</span> About Foodie App
            </span>
            <span className="text-gray-400 dark:text-zinc-500">v3.0.0</span>
          </div>
        </div>
      </div>
    </div>
  );
};

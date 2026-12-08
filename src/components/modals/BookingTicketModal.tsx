import React from 'react';
import { useApp } from '../../context/AppContext';
import { FoodSVG } from '../../assets/FoodSVGs';

export const BookingTicketModal: React.FC = () => {
  const { activeBookingTicket, closeBookingTicket, cancelTableBooking } = useApp();

  if (!activeBookingTicket) return null;

  const isConfirmed = activeBookingTicket.status === 'confirmed';

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-white dark:bg-zinc-800 rounded-3xl max-w-sm w-full p-5 shadow-2xl space-y-4">
        {/* Top Header */}
        <div className="flex items-center justify-between">
          <span
            className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full border ${
              isConfirmed
                ? 'bg-emerald-50 dark:bg-emerald-950/60 text-[#23A056] dark:text-emerald-400 border-emerald-200 dark:border-emerald-800'
                : 'bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-800'
            }`}
          >
            {isConfirmed ? 'Reservation Confirmed ✓' : 'Cancelled'}
          </span>
          <button
            onClick={closeBookingTicket}
            className="w-7 h-7 rounded-full bg-gray-100 dark:bg-zinc-700 hover:bg-gray-200 dark:hover:bg-zinc-600 text-gray-500 dark:text-zinc-300 font-bold text-xs flex items-center justify-center"
          >
            ✕
          </button>
        </div>

        {/* Restaurant Banner */}
        <div className="flex items-center gap-3 p-3 rounded-2xl bg-gray-50 dark:bg-zinc-750 border border-gray-100 dark:border-zinc-700">
          <div className="w-12 h-12 rounded-xl bg-white dark:bg-zinc-700 p-1.5 flex items-center justify-center flex-shrink-0 shadow-xs">
            <FoodSVG name={activeBookingTicket.restaurantSvg} />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-extrabold text-gray-900 dark:text-zinc-100 truncate">
              {activeBookingTicket.restaurantName}
            </h3>
            <p className="text-xs font-mono font-bold text-[#23A056]">
              Pass #{activeBookingTicket.bookingCode}
            </p>
          </div>
        </div>

        {/* Ticket Details Grid */}
        <div className="grid grid-cols-2 gap-2.5 text-xs">
          <div className="p-2.5 rounded-2xl bg-gray-50 dark:bg-zinc-750 border border-gray-100 dark:border-zinc-700">
            <span className="text-[10px] text-gray-400 dark:text-zinc-400 block">Date</span>
            <span className="font-bold text-gray-900 dark:text-zinc-100">{activeBookingTicket.date}</span>
          </div>
          <div className="p-2.5 rounded-2xl bg-gray-50 dark:bg-zinc-750 border border-gray-100 dark:border-zinc-700">
            <span className="text-[10px] text-gray-400 dark:text-zinc-400 block">Time Slot (90m)</span>
            <span className="font-bold text-gray-900 dark:text-zinc-100">
              {activeBookingTicket.timeSlot} ({activeBookingTicket.slot_start}–{activeBookingTicket.slot_end})
            </span>
          </div>
          <div className="p-2.5 rounded-2xl bg-gray-50 dark:bg-zinc-750 border border-gray-100 dark:border-zinc-700">
            <span className="text-[10px] text-gray-400 dark:text-zinc-400 block">Party Size</span>
            <span className="font-bold text-gray-900 dark:text-zinc-100">
              {activeBookingTicket.guests} {activeBookingTicket.guests === 1 ? 'Guest' : 'Guests'}
            </span>
          </div>
          <div className="p-2.5 rounded-2xl bg-gray-50 dark:bg-zinc-750 border border-gray-100 dark:border-zinc-700">
            <span className="text-[10px] text-gray-400 dark:text-zinc-400 block">Table & Area</span>
            <span className="font-bold text-gray-900 dark:text-zinc-100">
              {activeBookingTicket.tableName} · {activeBookingTicket.area}
            </span>
          </div>
        </div>

        {(activeBookingTicket.occasion || activeBookingTicket.specialRequests) && (
          <div className="p-3 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-100 dark:border-amber-900/50 text-xs space-y-1">
            {activeBookingTicket.occasion && (
              <p className="font-bold text-amber-900 dark:text-amber-300">
                Occasion: {activeBookingTicket.occasion}
              </p>
            )}
            {activeBookingTicket.specialRequests && (
              <p className="text-amber-800 dark:text-amber-200 text-[11px]">
                Note: {activeBookingTicket.specialRequests}
              </p>
            )}
          </div>
        )}

        {/* Guest Info */}
        <div className="text-[11px] text-gray-500 dark:text-zinc-400 flex items-center justify-between border-t border-dashed border-gray-200 dark:border-zinc-700 pt-3">
          <span>Guest: <strong className="text-gray-800 dark:text-zinc-200">{activeBookingTicket.guestName}</strong></span>
          <span>{activeBookingTicket.guestPhone}</span>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 pt-1">
          {isConfirmed && (
            <button
              onClick={() => cancelTableBooking(activeBookingTicket.id)}
              className="flex-1 py-2.5 rounded-2xl border border-rose-200 dark:border-rose-900 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-xs font-bold transition-colors"
            >
              Cancel Table
            </button>
          )}
          <button
            onClick={closeBookingTicket}
            className="flex-1 py-2.5 rounded-2xl bg-[#23A056] hover:bg-[#1E8A49] text-white text-xs font-bold shadow-md active:scale-95 transition-all"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

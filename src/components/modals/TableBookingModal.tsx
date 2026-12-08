import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { FoodSVG } from '../../assets/FoodSVGs';
import { RestaurantTable, SeatingZone, TableArea } from '../../types';
import { sounds } from '../../utils/sound';
import { FloorPlanSelector } from './FloorPlanSelector';

const TIME_SLOTS = [
  { label: '12:30 PM', start: '12:30', end: '14:00' },
  { label: '1:15 PM', start: '13:15', end: '14:45' },
  { label: '6:00 PM', start: '18:00', end: '19:30' },
  { label: '7:30 PM', start: '19:30', end: '21:00' },
  { label: '8:15 PM', start: '20:15', end: '21:45' },
  { label: '9:00 PM', start: '21:00', end: '22:30' },
];

const OCCASIONS = ['None', 'Birthday 🎂', 'Anniversary 💐', 'Business 💼', 'Date Night 🕯️'];

const getLocalDateString = (offsetDays = 0) => {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().split('T')[0];
};

export const TableBookingModal: React.FC = () => {
  const {
    isBookingModalOpen,
    bookingRestaurant,
    restaurants,
    restaurantTables,
    getTableStatus,
    closeBookingModal,
    createTableBooking,
    showToast,
  } = useApp();

  const [selectedRestId, setSelectedRestId] = useState<string>(restaurants[0]?.id || 'rest-1');
  const [date, setDate] = useState<string>(getLocalDateString(0));
  const [selectedSlot, setSelectedSlot] = useState(TIME_SLOTS[3]); // 7:30 PM (90m)
  const [guests, setGuests] = useState<number>(2);
  const [activeArea, setActiveArea] = useState<TableArea>('AC Hall');
  const [selectedTableId, setSelectedTableId] = useState<string | null>(null);
  const [occasion, setOccasion] = useState<string>('None');
  const [specialRequests, setSpecialRequests] = useState<string>('');
  const [guestName, setGuestName] = useState<string>('Alex Chen');
  const [guestPhone, setGuestPhone] = useState<string>('+60 12-345 6789');

  useEffect(() => {
    if (isBookingModalOpen && bookingRestaurant) {
      setSelectedRestId(bookingRestaurant.id);
      setSelectedTableId(null);
    }
  }, [isBookingModalOpen, bookingRestaurant]);

  // Clear selected table if slot/date/guests/restaurant changes and it is no longer vacant
  useEffect(() => {
    if (!selectedTableId) return;
    const table = restaurantTables.find(t => t.id === selectedTableId);
    if (!table || table.restaurant_id !== selectedRestId) {
      setSelectedTableId(null);
      return;
    }
    const status = getTableStatus(table, date, selectedSlot.start, guests, null);
    if (status !== 'vacant') {
      setSelectedTableId(null);
    }
  }, [selectedRestId, date, selectedSlot.start, guests]);

  if (!isBookingModalOpen) return null;

  const activeRestaurant = restaurants.find(r => r.id === selectedRestId) || restaurants[0];
  const selectedTable: RestaurantTable | undefined = restaurantTables.find(
    t => t.id === selectedTableId
  );

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTable) {
      showToast('Please select a green vacant table on the floor plan', '🪑');
      return;
    }
    if (!guestName.trim() || !guestPhone.trim()) {
      showToast('Please enter guest name and phone', '⚠️');
      return;
    }

    const seatingZone: SeatingZone =
      selectedTable.area === 'Outdoor' ? 'Outdoor Patio' : 'Indoor Dining';

    createTableBooking({
      table_id: selectedTable.id,
      tableName: selectedTable.name,
      area: selectedTable.area,
      user_id: 'user-alex-chen',
      restaurantId: activeRestaurant.id,
      restaurantName: activeRestaurant.name,
      restaurantSvg: activeRestaurant.svg,
      date,
      slot_start: selectedSlot.start,
      slot_end: selectedSlot.end,
      timeSlot: selectedSlot.label,
      guests,
      seatingZone,
      occasion: occasion === 'None' ? undefined : occasion,
      specialRequests: specialRequests.trim() || undefined,
      guestName: guestName.trim(),
      guestPhone: guestPhone.trim(),
    });
    setSelectedTableId(null);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fadeIn">
      <div className="bg-white dark:bg-zinc-800 rounded-t-[36px] sm:rounded-3xl max-w-sm w-full p-5 shadow-2xl space-y-4 max-h-[92vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 dark:border-zinc-700 pb-3">
          <div>
            <span className="text-[10px] font-extrabold uppercase text-[#23A056] tracking-wider">
              Live Floor Plan · 90 Min Slots
            </span>
            <h3 className="text-base font-black text-gray-900 dark:text-zinc-100 flex items-center gap-1.5">
              <span>🪑</span> Reserve a Table
            </h3>
          </div>
          <button
            onClick={closeBookingModal}
            className="w-7 h-7 rounded-full bg-gray-100 dark:bg-zinc-700 hover:bg-gray-200 dark:hover:bg-zinc-600 text-gray-500 dark:text-zinc-300 font-bold flex items-center justify-center"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleConfirm} className="space-y-4">
          {/* Restaurant Picker */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-gray-700 dark:text-zinc-300 uppercase tracking-wider">
              Restaurant
            </label>
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {restaurants.map(rest => {
                const isSelected = rest.id === activeRestaurant.id;
                return (
                  <button
                    type="button"
                    key={rest.id}
                    onClick={() => {
                      sounds.playTap();
                      setSelectedRestId(rest.id);
                    }}
                    className={`flex items-center gap-2 px-3 py-2 rounded-2xl border text-left flex-shrink-0 transition-all ${
                      isSelected
                        ? 'border-[#23A056] bg-emerald-50/70 dark:bg-emerald-950/50 ring-2 ring-emerald-500/20'
                        : 'border-gray-200 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-750'
                    }`}
                  >
                    <div className="w-7 h-7 flex-shrink-0">
                      <FoodSVG name={rest.svg} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-900 dark:text-zinc-100 whitespace-nowrap">
                        {rest.name}
                      </p>
                      <p className="text-[10px] text-amber-500 font-bold">★ {rest.rating}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Date Selection */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-gray-700 dark:text-zinc-300 uppercase tracking-wider">
              Select Date
            </label>
            <div className="flex items-center gap-2">
              {[
                { label: 'Today', val: getLocalDateString(0) },
                { label: 'Tomorrow', val: getLocalDateString(1) },
              ].map(d => (
                <button
                  type="button"
                  key={d.label}
                  onClick={() => {
                    sounds.playTap();
                    setDate(d.val);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                    date === d.val
                      ? 'bg-[#23A056] text-white border-[#23A056]'
                      : 'bg-gray-50 dark:bg-zinc-750 text-gray-700 dark:text-zinc-300 border-gray-200 dark:border-zinc-700'
                  }`}
                >
                  {d.label}
                </button>
              ))}
              <input
                type="date"
                value={date}
                min={getLocalDateString(0)}
                onChange={e => setDate(e.target.value)}
                className="flex-1 text-xs font-semibold px-2.5 py-1.5 rounded-xl border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-750 text-gray-800 dark:text-zinc-100 outline-none focus:border-[#23A056]"
              />
            </div>
          </div>

          {/* Party Size */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-gray-700 dark:text-zinc-300 uppercase tracking-wider">
              Party Size ({guests} {guests === 1 ? 'Guest' : 'Guests'})
            </label>
            <div className="grid grid-cols-6 gap-1.5">
              {[1, 2, 3, 4, 6, 8].map(num => (
                <button
                  type="button"
                  key={num}
                  onClick={() => {
                    sounds.playTap();
                    setGuests(num);
                  }}
                  className={`py-2 rounded-xl text-xs font-extrabold transition-all ${
                    guests === num
                      ? 'bg-[#23A056] text-white shadow-sm'
                      : 'bg-gray-100 dark:bg-zinc-700 text-gray-700 dark:text-zinc-300 hover:bg-gray-200 dark:hover:bg-zinc-600'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>

          {/* Time Slots (90-min availability updates per slot) */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-gray-700 dark:text-zinc-300 uppercase tracking-wider">
              Time Slot (90 min dining)
            </label>
            <div className="grid grid-cols-3 gap-2">
              {TIME_SLOTS.map(slot => {
                const isSelected = selectedSlot.start === slot.start;
                return (
                  <button
                    type="button"
                    key={slot.start}
                    onClick={() => {
                      sounds.playTap();
                      setSelectedSlot(slot);
                    }}
                    className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all ${
                      isSelected
                        ? 'bg-[#23A056] text-white border-[#23A056] shadow-sm'
                        : 'bg-white dark:bg-zinc-750 text-gray-700 dark:text-zinc-200 border-gray-200 dark:border-zinc-700 hover:border-[#23A056]'
                    }`}
                  >
                    {slot.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Floor Plan */}
          <FloorPlanSelector
            restaurantId={activeRestaurant.id}
            date={date}
            slotStart={selectedSlot.start}
            partySize={guests}
            activeArea={activeArea}
            onAreaChange={setActiveArea}
            selectedTableId={selectedTableId}
            onSelectTable={table =>
              setSelectedTableId(prev => (prev === table.id ? null : table.id))
            }
          />

          {/* Selected Table Summary Pill */}
          {selectedTable ? (
            <div className="px-3 py-2 rounded-2xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 text-xs font-bold text-blue-800 dark:text-blue-300 flex items-center justify-between">
              <span>
                🔵 {selectedTable.name} ({selectedTable.area}) · {selectedTable.seats} Seats
              </span>
              <span className="text-[10px] font-mono">
                {selectedSlot.start}–{selectedSlot.end}
              </span>
            </div>
          ) : (
            <p className="text-[11px] text-center text-gray-400 dark:text-zinc-400 font-medium">
              Tap any <span className="text-emerald-600 font-bold">green vacant</span> table above to select
            </p>
          )}

          {/* Occasion & Notes */}
          <div className="space-y-2">
            <label className="text-[11px] font-bold text-gray-700 dark:text-zinc-300 uppercase tracking-wider block">
              Occasion & Requests (Optional)
            </label>
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {OCCASIONS.map(occ => (
                <button
                  type="button"
                  key={occ}
                  onClick={() => {
                    sounds.playTap();
                    setOccasion(occ);
                  }}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold flex-shrink-0 border transition-all ${
                    occasion === occ
                      ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border-[#23A056]'
                      : 'bg-gray-50 dark:bg-zinc-750 text-gray-600 dark:text-zinc-400 border-gray-200 dark:border-zinc-700'
                  }`}
                >
                  {occ}
                </button>
              ))}
            </div>
            <input
              type="text"
              value={specialRequests}
              onChange={e => setSpecialRequests(e.target.value)}
              placeholder="Allergies, baby chair, quiet corner..."
              className="w-full text-xs p-2.5 border border-gray-200 dark:border-zinc-700 rounded-xl outline-none focus:border-[#23A056] bg-white dark:bg-zinc-750 text-gray-900 dark:text-zinc-100 placeholder-gray-400 dark:placeholder-zinc-500"
            />
          </div>

          {/* Guest Details */}
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              value={guestName}
              onChange={e => setGuestName(e.target.value)}
              placeholder="Guest Name"
              className="text-xs p-2.5 border border-gray-200 dark:border-zinc-700 rounded-xl outline-none focus:border-[#23A056] bg-white dark:bg-zinc-750 text-gray-900 dark:text-zinc-100"
            />
            <input
              type="tel"
              value={guestPhone}
              onChange={e => setGuestPhone(e.target.value)}
              placeholder="Phone Number"
              className="text-xs p-2.5 border border-gray-200 dark:border-zinc-700 rounded-xl outline-none focus:border-[#23A056] bg-white dark:bg-zinc-750 text-gray-900 dark:text-zinc-100"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-3.5 rounded-2xl bg-[#23A056] hover:bg-[#1E8A49] text-white text-sm font-black shadow-lg shadow-emerald-600/30 active:scale-95 transition-all"
          >
            {selectedTable
              ? `Confirm ${selectedTable.name} Reservation →`
              : 'Select a Table to Confirm'}
          </button>
        </form>
      </div>
    </div>
  );
};

import React from 'react';
import { RestaurantTable, TableArea, TableStatus } from '../../types';
import { useApp } from '../../context/AppContext';
import { sounds } from '../../utils/sound';

interface FloorPlanSelectorProps {
  restaurantId: string;
  date: string;
  slotStart: string;
  partySize: number;
  activeArea: TableArea;
  onAreaChange: (area: TableArea) => void;
  selectedTableId: string | null;
  onSelectTable: (table: RestaurantTable) => void;
}

const AREAS: { label: TableArea; icon: string }[] = [
  { label: 'AC Hall', icon: '❄️' },
  { label: 'Outdoor', icon: '🌿' },
];

export const FloorPlanSelector: React.FC<FloorPlanSelectorProps> = ({
  restaurantId,
  date,
  slotStart,
  partySize,
  activeArea,
  onAreaChange,
  selectedTableId,
  onSelectTable,
}) => {
  const { restaurantTables, getTableStatus, showToast } = useApp();

  const areaTables = restaurantTables.filter(
    t => t.restaurant_id === restaurantId && t.area === activeArea
  );

  const getShapeClasses = (shape: RestaurantTable['shape']) => {
    switch (shape) {
      case 'round':
        return 'w-11 h-11 rounded-full';
      case 'square':
        return 'w-12 h-12 rounded-xl';
      case 'wide':
        return 'w-20 h-11 rounded-xl';
    }
  };

  const getStatusClasses = (status: TableStatus) => {
    switch (status) {
      case 'vacant':
        return 'bg-emerald-500 hover:bg-emerald-600 border-emerald-600 text-white cursor-pointer shadow-sm';
      case 'reserved':
        return 'bg-amber-400 border-amber-500 text-amber-950 cursor-not-allowed opacity-90';
      case 'occupied':
        return 'bg-rose-500 border-rose-600 text-white cursor-not-allowed opacity-90';
      case 'selected':
        return 'bg-blue-500 border-blue-600 text-white ring-4 ring-blue-500/30 scale-105 cursor-pointer shadow-md';
      case 'too_small':
        return 'bg-gray-200 dark:bg-zinc-700 border-gray-300 dark:border-zinc-600 text-gray-500 dark:text-zinc-400 cursor-not-allowed opacity-75';
    }
  };

  const handleTableClick = (table: RestaurantTable, status: TableStatus) => {
    if (status === 'too_small') {
      sounds.playTap();
      showToast(`${table.name} (${table.seats} seats) is too small for ${partySize} guests`, '⚠️');
      return;
    }
    if (status === 'occupied') {
      sounds.playTap();
      showToast(`${table.name} is currently occupied`, '🔴');
      return;
    }
    if (status === 'reserved') {
      sounds.playTap();
      showToast(`${table.name} is already reserved for this 90m slot`, '🟠');
      return;
    }
    sounds.playTap();
    onSelectTable(table);
  };

  return (
    <div className="space-y-2.5">
      {/* Section Header + Petpooja-style Area Tabs */}
      <div className="flex items-center justify-between gap-2">
        <label className="text-[11px] font-bold text-gray-700 dark:text-zinc-300 uppercase tracking-wider">
          Select Table on Floor Plan
        </label>
        <div className="flex items-center gap-1 bg-gray-100 dark:bg-zinc-900 p-0.5 rounded-xl border border-gray-200 dark:border-zinc-700">
          {AREAS.map(a => {
            const isActive = activeArea === a.label;
            return (
              <button
                type="button"
                key={a.label}
                onClick={() => {
                  sounds.playTap();
                  onAreaChange(a.label);
                }}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-extrabold transition-all flex items-center gap-1 ${
                  isActive
                    ? 'bg-white dark:bg-zinc-800 text-gray-900 dark:text-white shadow-xs'
                    : 'text-gray-500 dark:text-zinc-400 hover:text-gray-800 dark:hover:text-zinc-200'
                }`}
              >
                <span>{a.icon}</span>
                <span>{a.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Color Legend */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] font-semibold text-gray-600 dark:text-zinc-400 px-1">
        <span className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" /> Vacant
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" /> Reserved
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" /> Occupied
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block" /> Selected
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-full bg-gray-300 dark:bg-zinc-600 inline-block" /> Too small
        </span>
      </div>

      {/* Floor Map Canvas */}
      <div className="relative w-full h-48 rounded-2xl bg-slate-50 dark:bg-zinc-900/90 border border-gray-200 dark:border-zinc-700 overflow-hidden shadow-inner">
        {/* Subtle Architectural Floor Grid */}
        <div
          className="absolute inset-0 opacity-35 dark:opacity-15 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)',
            backgroundSize: '14px 14px',
          }}
        />

        {/* Area & Entrance Badges */}
        <div className="absolute top-2 left-2.5 text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md bg-white/80 dark:bg-zinc-800/80 text-gray-500 dark:text-zinc-400 border border-gray-200/70 dark:border-zinc-700 pointer-events-none">
          {activeArea === 'AC Hall' ? '❄️ AC Hall' : '🌿 Outdoor Patio'}
        </div>
        <div className="absolute bottom-1.5 right-2.5 text-[9px] font-bold text-gray-400 dark:text-zinc-500 pointer-events-none">
          🚪 Entrance
        </div>

        {/* Positioned Tables */}
        {areaTables.map(table => {
          const status = getTableStatus(table, date, slotStart, partySize, selectedTableId);
          return (
            <button
              type="button"
              key={table.id}
              onClick={() => handleTableClick(table, status)}
              style={{
                left: `${table.x}%`,
                top: `${table.y}%`,
                transform: 'translate(-50%, -50%)',
              }}
              title={`${table.name} · ${table.seats} seats (${status.replace('_', ' ')})`}
              className={`absolute border-2 flex flex-col items-center justify-center leading-tight transition-all duration-150 ${getShapeClasses(
                table.shape
              )} ${getStatusClasses(status)}`}
            >
              <span className="text-[11px] font-black">{table.name}</span>
              <span className="text-[9px] font-bold opacity-95">
                {status === 'too_small' ? 'Too small' : `${table.seats}p`}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

import React from 'react';
import { useApp } from '../../context/AppContext';

export const LiveTrackingModal: React.FC = () => {
  const { isTrackingModalOpen, closeTrackingModal, activeOrder, showToast } = useApp();

  if (!isTrackingModalOpen || !activeOrder) return null;

  const steps = [
    { num: 1, title: 'Order Confirmed', sub: 'Restaurant accepted order' },
    { num: 2, title: 'Preparing in Kitchen', sub: 'Fresh ingredients being cooked' },
    { num: 3, title: 'Courier on Route', sub: 'Ahmad is speeding your way' },
    { num: 4, title: 'Delivered', sub: 'Drop-off at your door' }
  ];

  const getMarkerPosition = (step: number) => {
    switch (step) {
      case 1:
        return '15%';
      case 2:
        return '35%';
      case 3:
        return '65%';
      case 4:
        return '88%';
      default:
        return '35%';
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fadeIn">
      <div className="bg-white dark:bg-zinc-800 rounded-t-[36px] sm:rounded-3xl max-w-sm w-full p-5 shadow-2xl space-y-4 max-h-[92vh] overflow-y-auto">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] font-extrabold uppercase text-emerald-600 dark:text-emerald-400 tracking-wider">
              Live Courier Dispatch
            </span>
            <h3 className="text-sm font-black text-gray-900 dark:text-zinc-100">Order #{activeOrder.orderId}</h3>
          </div>
          <button
            onClick={closeTrackingModal}
            className="w-7 h-7 rounded-full bg-gray-100 dark:bg-zinc-700 hover:bg-gray-200 dark:hover:bg-zinc-600 text-gray-500 dark:text-zinc-300 font-bold flex items-center justify-center"
          >
            ✕
          </button>
        </div>

        {/* Animated Simulation Map */}
        <div className="w-full h-36 rounded-2xl bg-slate-900 relative overflow-hidden p-3 border border-slate-800 flex flex-col justify-between shadow-inner">
          {/* Map Grid Lines */}
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(#34d399 1px, transparent 1px)',
              backgroundSize: '16px 16px'
            }}
          />

          {/* Animated Route Line */}
          <div className="absolute top-1/2 left-6 right-6 h-1 bg-emerald-500/40 -translate-y-1/2">
            <div className="h-full bg-emerald-400 animate-pulse w-full" />
          </div>

          {/* Restaurant Pin */}
          <div className="absolute top-1/2 left-6 -translate-y-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-amber-500 text-white flex items-center justify-center text-xs shadow-md">
            🍳
          </div>

          {/* Moving Scooter Marker */}
          <div
            style={{ left: getMarkerPosition(activeOrder.step) }}
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#23A056] text-white flex items-center justify-center text-sm shadow-lg ring-4 ring-emerald-500/30 transition-all duration-1000"
          >
            🛵
          </div>

          {/* Destination Pin */}
          <div className="absolute top-1/2 right-6 -translate-y-1/2 translate-x-1/2 w-6 h-6 rounded-full bg-blue-500 text-white flex items-center justify-center text-xs shadow-md">
            🏠
          </div>

          {/* Map Top HUD */}
          <div className="relative z-10 flex items-center justify-between text-[10px] font-bold text-white bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-xl">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" /> Live GPS Signal
            </span>
            <span className="text-white">
              {activeOrder.step === 4 ? 'Delivered' : `${activeOrder.etaMinutes} mins`}
            </span>
          </div>

          {/* Map Bottom HUD */}
          <div className="relative z-10 text-[10px] text-zinc-300 bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-xl truncate">
            Destination: 12 Jalan Ampang, Kuala Lumpur
          </div>
        </div>

        {/* Live Status Text */}
        <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 rounded-2xl border border-emerald-100 dark:border-emerald-800">
          <h4 className="text-xs font-black text-emerald-900 dark:text-emerald-300">{activeOrder.stepLabel}</h4>
          <p className="text-[10px] text-emerald-700 dark:text-emerald-400 mt-0.5">
            {activeOrder.step === 4
              ? 'Completed with 5-star courier rating'
              : 'Estimated delivery window is active'}
          </p>
        </div>

        {/* Step Timeline */}
        <div className="space-y-3 py-1">
          {steps.map(s => {
            const isDone = activeOrder.step >= s.num;
            const isCurrent = activeOrder.step === s.num;
            return (
              <div key={s.num} className="flex items-start gap-3">
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black flex-shrink-0 transition-all ${
                    isDone
                      ? 'bg-[#23A056] text-white shadow-sm'
                      : 'bg-gray-100 dark:bg-zinc-700 text-gray-400 dark:text-zinc-500'
                  } ${isCurrent ? 'ring-4 ring-emerald-500/20 animate-pulse' : ''}`}
                >
                  {isDone ? '✓' : s.num}
                </div>
                <div>
                  <h5
                    className={`text-xs font-bold ${
                      isDone
                        ? 'text-gray-900 dark:text-zinc-100'
                        : 'text-gray-400 dark:text-zinc-500'
                    }`}
                  >
                    {s.title}
                  </h5>
                  <p className="text-[10px] text-gray-400 dark:text-zinc-500">{s.sub}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Courier Driver Card */}
        <div className="bg-gray-50 dark:bg-zinc-750 rounded-2xl p-3 border border-gray-100 dark:border-zinc-700 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-full bg-[#23A056] text-white text-base font-bold flex items-center justify-center">
              🛵
            </div>
            <div>
              <h5 className="text-xs font-bold text-gray-900 dark:text-zinc-100">{activeOrder.courier.name}</h5>
              <p className="text-[10px] text-gray-400 dark:text-zinc-400">
                {activeOrder.courier.vehicle} • ⭐ {activeOrder.courier.rating}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => showToast(`Calling driver Ahmad (${activeOrder.courier.phone})...`, '📞')}
              className="w-8 h-8 rounded-full bg-white dark:bg-zinc-700 hover:bg-emerald-50 dark:hover:bg-zinc-600 text-[#23A056] border border-gray-200 dark:border-zinc-600 flex items-center justify-center text-xs shadow-xs"
              title="Call Courier"
            >
              📞
            </button>
            <button
              onClick={() => showToast('Messaging courier: On my way to lobby!', '💬')}
              className="w-8 h-8 rounded-full bg-white dark:bg-zinc-700 hover:bg-emerald-50 dark:hover:bg-zinc-600 text-[#23A056] border border-gray-200 dark:border-zinc-600 flex items-center justify-center text-xs shadow-xs"
              title="Chat with Courier"
            >
              💬
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

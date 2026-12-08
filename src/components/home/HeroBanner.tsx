import React from 'react';
import { FoodSVG } from '../../assets/FoodSVGs';
import { sounds } from '../../utils/sound';
import { useApp } from '../../context/AppContext';

export const HeroBanner: React.FC = () => {
  const { showToast } = useApp();

  const handleOrderNow = () => {
    sounds.playTap();
    const section = document.getElementById('section-popular-dishes');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    showToast('Showing popular dishes with 18m delivery!', '⚡');
  };

  return (
    <div className="px-4 -mt-4">
      <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#103D20] via-[#164F2A] to-[#124223] text-white p-4 shadow-[0_8px_25px_rgba(16,61,32,0.28)] border border-emerald-900/50">
        {/* Glow circles */}
        <div className="absolute -right-6 -bottom-6 w-36 h-36 rounded-full bg-emerald-500/15 filter blur-xl pointer-events-none" />
        <div className="absolute top-0 right-1/3 w-28 h-28 rounded-full bg-lime-400/10 filter blur-lg pointer-events-none" />

        <div className="flex items-center justify-between gap-2 relative z-10">
          {/* Left Content */}
          <div className="space-y-1.5 max-w-[190px]">
            <span className="inline-block text-[9px] font-black tracking-wider uppercase px-2 py-0.5 rounded-full border border-lime-400/60 text-lime-300 bg-lime-950/30">
              THIS WEEK
            </span>
            <h3 className="text-lg font-black text-white leading-tight">
              Fast & free delivery
            </h3>
            <p className="text-[11px] text-emerald-100/90 font-medium leading-none">
              Every order, on us.
            </p>

            <div className="flex items-center gap-2 pt-2">
              <span className="text-[10px] font-bold px-2 py-1 rounded-full bg-white/10 backdrop-blur-md text-emerald-200 border border-white/10 flex items-center gap-1">
                <span>⏱</span> 18 min
              </span>
              <button
                onClick={handleOrderNow}
                className="px-3 py-1 rounded-full bg-white hover:bg-emerald-50 text-gray-900 text-xs font-bold shadow-md active:scale-95 transition-all flex items-center gap-1"
              >
                <span>Order now</span>
                <span className="text-xs">→</span>
              </button>
            </div>
          </div>

          {/* Right Delivery Scooter Vector */}
          <div className="w-28 h-24 ride-bounce flex items-center justify-center flex-shrink-0">
            <FoodSVG name="rider" className="w-full h-full drop-shadow-md" />
          </div>
        </div>
      </div>
    </div>
  );
};

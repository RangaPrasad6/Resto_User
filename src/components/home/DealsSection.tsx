import React from 'react';
import { useApp } from '../../context/AppContext';
import { FoodSVG } from '../../assets/FoodSVGs';

export const DealsSection: React.FC = () => {
  const { deals, appliedCoupon, applyCoupon, selectTab } = useApp();

  return (
    <div className="space-y-2.5">
      <div className="px-4 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-4 bg-[#23A056] rounded-full inline-block" />
          <h3 className="text-sm font-extrabold text-gray-900 dark:text-zinc-100 tracking-tight">Deals for you</h3>
        </div>
        <button
          onClick={() => selectTab('offers')}
          className="text-xs font-bold text-[#23A056] hover:underline"
        >
          See All
        </button>
      </div>

      {/* Horizontal Deals Cards */}
      <div className="flex items-center gap-3 px-4 overflow-x-auto smooth-scroll pb-1">
        {deals.map(deal => {
          const isApplied = appliedCoupon && appliedCoupon.code === deal.code;
          return (
            <div
              key={deal.id}
              className={`min-w-[270px] sm:min-w-[300px] relative overflow-hidden rounded-3xl bg-gradient-to-br ${deal.bannerBg} text-white p-4 shadow-lg flex-shrink-0 flex items-center justify-between border border-zinc-800`}
            >
              <div className="z-10 space-y-1 max-w-[170px]">
                <span className="text-[10px] font-extrabold tracking-wider text-emerald-400 uppercase">
                  {deal.tag}
                </span>
                <h3 className="text-2xl font-black tracking-tight text-white leading-none">
                  {deal.highlight}
                </h3>
                <p className="text-[10px] text-zinc-400">{deal.description}</p>
                <div className="flex items-center gap-2 pt-2">
                  <span className="text-[11px] font-mono font-bold bg-zinc-800/90 text-emerald-300 px-2 py-0.5 rounded-lg border border-emerald-500/20">
                    {deal.code}
                  </span>
                  <button
                    onClick={() => applyCoupon(deal.code)}
                    className={`px-3 py-1 rounded-full text-xs font-bold transition-all shadow ${
                      isApplied
                        ? 'bg-emerald-500 text-white'
                        : 'bg-[#23A056] hover:bg-[#1E8A49] text-white active:scale-95'
                    }`}
                  >
                    {isApplied ? 'Applied ✓' : 'Apply'}
                  </button>
                </div>
              </div>
              <div className="w-24 h-24 absolute -right-2 -bottom-2 opacity-90 pointer-events-none transform scale-110">
                <FoodSVG name={deal.dishSvg} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

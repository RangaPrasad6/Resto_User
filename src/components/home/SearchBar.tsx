import React from 'react';
import { useApp } from '../../context/AppContext';
import { sounds } from '../../utils/sound';

export const SearchBar: React.FC = () => {
  const { searchQuery, setSearchQuery } = useApp();

  const handleClear = () => {
    sounds.playTap();
    setSearchQuery('');
  };

  return (
    <div className="px-4">
      <div className="relative flex items-center">
        <span className="absolute left-3.5 text-gray-400 dark:text-zinc-500 text-sm">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </span>
        <input
          type="text"
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          placeholder="Search burgers, ramen, pizza"
          className="w-full bg-white dark:bg-zinc-800 text-xs font-semibold text-gray-800 dark:text-zinc-100 placeholder-gray-400 dark:placeholder-zinc-500 pl-10 pr-9 py-3 rounded-2xl shadow-[0_2px_12px_rgba(0,0,0,0.04)] border border-gray-100 dark:border-zinc-700/80 outline-none focus:border-[#23A056] focus:ring-2 focus:ring-emerald-500/10 transition-all"
        />
        {searchQuery.trim() && (
          <button
            onClick={handleClear}
            className="absolute right-3 w-5 h-5 rounded-full bg-gray-100 dark:bg-zinc-700 hover:bg-gray-200 dark:hover:bg-zinc-600 text-gray-500 dark:text-zinc-300 text-[10px] flex items-center justify-center font-bold"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
};

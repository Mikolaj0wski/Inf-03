import React from 'react';
import { Heart, Flame, Infinity, ToggleLeft, ToggleRight, Sun, Moon, LogOut } from 'lucide-react';
import { UserStats } from '../types';

interface TopBarProps {
  stats: UserStats;
  onToggleUnlimited: () => void;
  onToggleDarkMode: () => void;
  onLogout: () => void;
}

const TopBar: React.FC<TopBarProps> = ({ stats, onToggleUnlimited, onToggleDarkMode, onLogout }) => {
  return (
    <div className="w-full h-16 bg-white dark:bg-slate-900 border-b-2 border-gray-200 dark:border-slate-800 flex items-center justify-between px-3 sm:px-6 sticky top-0 z-[100] transition-colors">
      {/* Settings / Hearts Toggle */}
      <div className="flex items-center gap-2">
        <button 
          onClick={onToggleUnlimited}
          className={`flex items-center gap-2 px-2 sm:px-3 py-1.5 rounded-xl transition-all border-2 
            ${stats.unlimitedHearts 
              ? 'bg-blue-50 dark:bg-blue-900/30 border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400' 
              : 'bg-gray-50 dark:bg-slate-800 border-gray-200 dark:border-slate-700 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700'}`}
          title="Przełącz nielimitowane serca"
        >
          {stats.unlimitedHearts ? (
            <>
              <ToggleRight size={20} className="sm:w-6 sm:h-6" />
              <span className="text-sm font-bold hidden sm:inline">Bez limitu</span>
            </>
          ) : (
            <>
              <ToggleLeft size={20} className="sm:w-6 sm:h-6" />
              <span className="text-sm font-bold hidden sm:inline">Zwykły</span>
            </>
          )}
        </button>

        <button 
          onClick={onToggleDarkMode}
          className="p-2 rounded-xl transition-all border-2 bg-gray-50 dark:bg-slate-800 border-gray-200 dark:border-slate-700 text-gray-500 dark:text-yellow-400 hover:bg-gray-100 dark:hover:bg-slate-700"
          title="Przełącz tryb ciemny"
        >
          {stats.darkMode ? <Moon size={20} /> : <Sun size={20} />}
        </button>

        <button 
          onClick={onLogout}
          className="p-2 rounded-xl transition-all border-2 bg-gray-50 dark:bg-slate-800 border-gray-200 dark:border-slate-700 text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:border-red-200"
          title="Wyloguj"
        >
          <LogOut size={20} />
        </button>
      </div>

      {/* Stats Area */}
      <div className="flex items-center gap-2 sm:gap-4">
        {/* Streak */}
        <div className="flex items-center gap-1 sm:gap-2">
          <Flame className={`${stats.streak > 0 ? 'text-orange-500 fill-orange-500' : 'text-gray-300 dark:text-slate-600'} sm:w-6 sm:h-6`} size={20} />
          <span className={`font-bold ${stats.streak > 0 ? 'text-orange-500' : 'text-gray-400 dark:text-slate-600'}`}>
            {stats.streak}
          </span>
        </div>

        {/* Hearts */}
        <div className="flex items-center gap-1 sm:gap-2">
          {stats.unlimitedHearts ? (
            <Infinity className="text-blue-500 sm:w-6 sm:h-6" size={20} />
          ) : (
            <Heart className="text-red-500 fill-red-500 sm:w-6 sm:h-6" size={20} />
          )}
          <span className={`font-bold ${stats.unlimitedHearts ? 'text-blue-500' : 'text-red-500'}`}>
            {stats.unlimitedHearts ? '' : stats.hearts}
          </span>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
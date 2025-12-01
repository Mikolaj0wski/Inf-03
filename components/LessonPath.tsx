import React from 'react';
import { CURRICULUM } from '../constants';
import { Category, Unit } from '../types';
import { Star, Check, ArrowLeft, Lock, Crown } from 'lucide-react';

interface LessonPathProps {
  category: Category;
  completedLevels: Record<string, number>;
  onSelectUnit: (unit: Unit) => void;
  onBack: () => void;
}

const LessonPath: React.FC<LessonPathProps> = ({ category, completedLevels, onSelectUnit, onBack }) => {
  const units = CURRICULUM[category.id] || [];

  return (
    <div className="flex flex-col items-center w-full pb-32 max-w-2xl mx-auto sm:px-24">
      
      {/* Sticky Header */}
      <div className="w-full flex items-center justify-between py-3 px-4 sm:px-8 mb-12 sticky top-16 bg-white/95 dark:bg-slate-900/95 backdrop-blur z-40 border-b border-gray-100 dark:border-slate-800 shadow-sm rounded-b-2xl transition-colors">
        <button 
          onClick={onBack} 
          className="p-2 -ml-2 text-gray-400 hover:text-gray-800 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-slate-800 rounded-xl transition-all"
        >
          <ArrowLeft size={24} />
        </button>
        
        <h2 className="text-base sm:text-lg font-bold text-slate-800 dark:text-white truncate max-w-[200px] text-center">
          {category.name}
        </h2>
        
        <div className="w-10" />
      </div>

      {/* Path Nodes Container */}
      <div className="flex flex-col items-center gap-10 sm:gap-12 w-full">
        {units.map((unit, index) => {
          const currentLevel = completedLevels[unit.id] || 0;
          const maxLevels = unit.maxLevels || 3;
          const isMastered = currentLevel >= maxLevels;
          const isCompleted = currentLevel >= 1;
          
          const isUnlocked = index === 0 || (completedLevels[units[index - 1].id] || 0) >= 1;
          
          // Zigzag Logic:
          // Mobile: Straight line
          // Desktop (sm): Zigzag
          const offsetClass = index % 2 === 0 
            ? 'sm:translate-x-0' 
            : (index % 4 === 1 ? 'sm:translate-x-14' : 'sm:-translate-x-14');

          // Progress Ring
          const radius = 40;
          const circumference = 2 * Math.PI * radius;
          const fillPercentage = Math.min(currentLevel, maxLevels) / maxLevels;
          const strokeDashoffset = circumference - fillPercentage * circumference;

          return (
            <div 
              key={unit.id} 
              className={`relative flex flex-col items-center transform transition-transform duration-300 ${offsetClass} hover:z-[60] group`}
            >
              
              <div className="relative w-24 h-24 flex items-center justify-center">
                 {/* SVG Ring */}
                 {isUnlocked && (
                   <svg className="absolute w-full h-full -rotate-90 text-gray-200 dark:text-slate-700" viewBox="0 0 88 88">
                     <circle cx="44" cy="44" r={radius} fill="none" stroke="currentColor" strokeWidth="6" />
                     <circle 
                       cx="44" cy="44" r={radius} fill="none" stroke={isMastered ? "#fbbf24" : "#22c55e"} strokeWidth="6" 
                       strokeDasharray={circumference}
                       strokeDashoffset={strokeDashoffset}
                       strokeLinecap="round"
                     />
                   </svg>
                 )}

                 <button
                  onClick={() => isUnlocked && onSelectUnit(unit)}
                  disabled={!isUnlocked}
                  className={`w-20 h-20 rounded-full flex items-center justify-center text-3xl shadow-[0_4px_0_0_rgba(0,0,0,0.2)] active:shadow-none active:translate-y-1 transition-all z-20 border-4
                    ${isMastered 
                      ? 'bg-yellow-400 border-yellow-400 text-yellow-900 animate-pulse' 
                      : isUnlocked 
                        ? `${category.color} border-transparent text-white hover:scale-105` 
                        : 'bg-gray-200 dark:bg-slate-700 border-transparent text-gray-400 dark:text-slate-500 cursor-not-allowed'
                    }
                  `}
                >
                  {isMastered ? <Crown size={36} fill="currentColor" /> : 
                   isCompleted ? <Check size={36} strokeWidth={4} /> :
                   isUnlocked ? <Star size={32} fill={currentLevel > 0 ? "currentColor" : "none"} /> : 
                   <Lock size={24} />}
                </button>
                
                {/* Popover Badge - positioned higher with higher Z */}
                {isUnlocked && (
                  <div className="absolute -top-12 opacity-0 group-hover:opacity-100 transition-all transform group-hover:-translate-y-2 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-xs font-bold px-3 py-2 rounded-xl shadow-xl whitespace-nowrap z-[70] pointer-events-none border border-gray-100 dark:border-slate-700">
                    {isMastered ? 'SUPER POWTÓRKA' : 'START'}
                    <div className="absolute bottom-[-6px] left-1/2 -translate-x-1/2 w-3 h-3 bg-white dark:bg-slate-800 rotate-45 border-r border-b border-gray-100 dark:border-slate-700"></div>
                  </div>
                )}
              </div>

              {/* Title Plate */}
              <div className="mt-3 text-center">
                 <h3 className="font-bold text-slate-700 dark:text-slate-200 text-sm sm:text-base mb-1">
                   {unit.title}
                 </h3>
                 <p className="hidden sm:block text-xs text-gray-400 dark:text-gray-500 max-w-[150px] mx-auto leading-tight">
                   {unit.description}
                 </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-16 text-center opacity-50">
        <Crown size={48} className="mx-auto text-gray-300 dark:text-slate-700 mb-2" />
        <p className="text-sm text-gray-400 dark:text-slate-600">Koniec modułu</p>
      </div>
    </div>
  );
};

export default LessonPath;
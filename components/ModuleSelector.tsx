import React from 'react';
import { CATEGORIES, CURRICULUM } from '../constants';
import { Category } from '../types';

interface ModuleSelectorProps {
  onSelectCategory: (category: Category) => void;
  onOpenExams: () => void;
  completedLevels: Record<string, number>;
}

const ModuleSelector: React.FC<ModuleSelectorProps> = ({ onSelectCategory, completedLevels }) => {
  
  let totalMaxLevels = 0;
  let totalUserLevels = 0;

  CATEGORIES.forEach(cat => {
    const units = CURRICULUM[cat.id] || [];
    units.forEach(unit => {
      totalMaxLevels += (unit.maxLevels || 3);
      totalUserLevels += (completedLevels[unit.id] || 0);
    });
  });

  const progressPercent = totalMaxLevels > 0 ? Math.round((totalUserLevels / totalMaxLevels) * 100) : 0;

  return (
    <div className="w-full flex flex-col items-center py-6 pb-32">
      
      {/* Global Progress Bar */}
      <div className="w-full mb-8 bg-gray-100 dark:bg-slate-800 rounded-3xl p-6 border border-gray-200 dark:border-slate-700 shadow-sm">
        <div className="flex justify-between text-base font-bold text-gray-500 dark:text-gray-400 mb-3">
          <span>Postęp całego kursu</span>
          <span>{progressPercent}%</span>
        </div>
        <div className="w-full h-4 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-green-400 to-green-600 transition-all duration-1000 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      <div className="text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-800 dark:text-white mb-2">Egzamin INF.03</h1>
        <p className="text-lg text-gray-500 dark:text-gray-400">Wybierz moduł, aby rozpocząć naukę</p>
      </div>

      {/* Grid: 1 col mobile, 2 tablet, 3 desktop */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
        {CATEGORIES.map((category) => (
          <button
            key={category.id}
            onClick={() => onSelectCategory(category)}
            className="group relative h-48 sm:h-56 rounded-[2rem] overflow-hidden border-2 border-transparent hover:scale-[1.02] active:scale-[0.98] transition-all shadow-md hover:shadow-xl text-left"
          >
            {/* AI Pattern Background */}
            <div 
              className={`absolute inset-0 bg-gradient-to-br ${category.gradient}`} 
            />
            <div 
              className="absolute inset-0 opacity-30 mix-blend-overlay"
              style={{ backgroundImage: category.pattern, backgroundSize: '20px 20px' }}
            />
            
            {/* Content Overlay */}
            <div className="absolute inset-0 p-6 flex flex-col justify-between z-10">
              <div className="flex justify-between items-start">
                <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-4xl shadow-inner border border-white/10">
                  {category.icon}
                </div>
                <div className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-white border border-white/10 uppercase tracking-wider">
                  {(CURRICULUM[category.id] || []).length} Lekcji
                </div>
              </div>
              
              <div>
                <h3 className="text-3xl font-black text-white drop-shadow-md mb-1">
                  {category.name}
                </h3>
                <p className="text-white/90 text-sm font-medium drop-shadow-sm">
                  {category.description}
                </p>
              </div>
            </div>

            {/* Hover Shine Effect */}
            <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-300" />
          </button>
        ))}
      </div>
    </div>
  );
};

export default ModuleSelector;
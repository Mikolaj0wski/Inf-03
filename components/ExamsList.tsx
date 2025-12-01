import React from 'react';
import { EXAM_FILES } from '../constants';
import { ArrowLeft, Download, FileText } from 'lucide-react';

interface ExamsListProps {
  onBack: () => void;
}

const ExamsList: React.FC<ExamsListProps> = ({ onBack }) => {
  return (
    <div className="flex flex-col items-center py-6 px-4 max-w-2xl mx-auto pb-32">
      {/* Header */}
      <div className="w-full flex items-center justify-between mb-8 sticky top-16 bg-white/95 dark:bg-slate-900/95 backdrop-blur py-4 z-10 border-b border-gray-100 dark:border-slate-800 transition-colors">
        <button onClick={onBack} className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-xl">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-xl font-bold text-gray-800 dark:text-white">
          Arkusze Egzaminacyjne
        </h2>
        <div className="w-10" />
      </div>

      <div className="w-full space-y-4">
        {EXAM_FILES.map((exam) => (
          <div key={exam.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-2xl shadow-sm hover:shadow-md transition-all gap-4 sm:gap-0">
            <div className="flex items-center gap-4 w-full sm:w-auto">
              <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 text-red-500 dark:text-red-400 rounded-xl flex items-center justify-center shrink-0">
                <FileText size={24} />
              </div>
              <div className="min-w-0">
                <h3 className="font-bold text-gray-800 dark:text-gray-100 truncate">{exam.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Rok: {exam.year}</p>
              </div>
            </div>
            
            <a 
              href={exam.filename} 
              download 
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-bold rounded-xl hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors"
            >
              <Download size={20} />
              <span>Pobierz</span>
            </a>
          </div>
        ))}
      </div>

      <div className="mt-8 p-4 bg-yellow-50 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200 rounded-xl text-sm border border-yellow-200 dark:border-yellow-900/50">
        <p><strong>Uwaga:</strong> Pliki PDF zostaną pobrane na Twoje urządzenie. Arkusze pochodzą z oficjalnych stron CKE i służą celom edukacyjnym.</p>
      </div>
    </div>
  );
};

export default ExamsList;
import React, { useState, useEffect } from 'react';
import { getStaticQuestions } from './services/staticGenService';
import { generateQuestionsWithAI } from './services/geminiService';
import TopBar from './components/TopBar';
import ModuleSelector from './components/ModuleSelector';
import LessonPath from './components/LessonPath';
import QuizView from './components/QuizView';
import ExamsList from './components/ExamsList';
import LoginScreen from './components/LoginScreen';
import { AppScreen, Category, QuizState, UserStats, Unit } from './types';
import { INITIAL_HEARTS, XP_PER_LESSON } from './constants';
import { Loader2 } from 'lucide-react';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  // Default darkMode to true
  const [stats, setStats] = useState<UserStats>({
    hearts: INITIAL_HEARTS,
    maxHearts: 5,
    xp: 0,
    streak: 0,
    lastActiveDate: new Date().toISOString().split('T')[0],
    unlimitedHearts: false,
    darkMode: true, 
    completedLevels: {}, 
  });

  const [screen, setScreen] = useState<AppScreen>('modules');
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  
  const [quiz, setQuiz] = useState<QuizState>({
    categoryId: null,
    unitId: null,
    questions: [],
    currentQuestionIndex: 0,
    correctCount: 0,
    isComplete: false,
    difficultyLevel: 1
  });

  // Check login status on mount
  useEffect(() => {
    const auth = localStorage.getItem('inf03_auth');
    if (auth === 'true') {
      setIsLoggedIn(true);
    }
  }, []);

  useEffect(() => {
    const savedStats = localStorage.getItem('inf03_stats');
    if (savedStats) {
      try {
        const parsed = JSON.parse(savedStats);
        const today = new Date().toISOString().split('T')[0];
        const lastDate = parsed.lastActiveDate || today;
        let newStreak = parsed.streak || 0;
        
        if (lastDate !== today) {
          const yesterday = new Date();
          yesterday.setDate(yesterday.getDate() - 1);
          const yesterdayStr = yesterday.toISOString().split('T')[0];
          if (lastDate !== yesterdayStr) {
            newStreak = 0;
          }
        }

        // Apply dark mode based on saved stats OR default to true if undefined
        const shouldBeDark = parsed.darkMode !== undefined ? parsed.darkMode : true;
        
        if (shouldBeDark) document.documentElement.classList.add('dark');
        else document.documentElement.classList.remove('dark');

        setStats({
          ...parsed,
          streak: newStreak,
          lastActiveDate: lastDate,
          darkMode: shouldBeDark
        });
      } catch (e) {
        console.error("Failed to parse stats", e);
      }
    } else {
      // First time user - Force Dark Mode
      document.documentElement.classList.add('dark');
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('inf03_stats', JSON.stringify(stats));
  }, [stats]);

  // Clean up quiz timers on unmount/screen change
  useEffect(() => {
     return () => {
       // Cleanup if needed
     }
  }, [screen]);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('inf03_auth');
    setIsLoggedIn(false);
    setScreen('modules');
    setSelectedCategory(null);
  };

  const handleToggleUnlimited = () => {
    setStats(prev => ({ ...prev, unlimitedHearts: !prev.unlimitedHearts }));
  };

  const handleToggleDarkMode = () => {
    setStats(prev => {
      const newMode = !prev.darkMode;
      if (newMode) document.documentElement.classList.add('dark');
      else document.documentElement.classList.remove('dark');
      return { ...prev, darkMode: newMode };
    });
  };

  const handleSelectModule = (category: Category) => {
    setSelectedCategory(category);
    setScreen('path');
  };

  const handleOpenExams = () => {
    setScreen('exams');
  };

  const handleBackToModules = () => {
    setScreen('modules');
    setSelectedCategory(null);
  };

  const handleBackToPath = () => {
    setScreen('path');
  };

  const startUnit = async (unit: Unit) => {
    if (stats.hearts <= 0 && !stats.unlimitedHearts) {
      alert("Brak serc! Odpocznij chwilę lub włącz tryb nielimitowany.");
      return;
    }
    if (!selectedCategory) return;

    const currentLevel = stats.completedLevels[unit.id] || 0;
    const isSuperReview = currentLevel >= 3;
    const minQ = 8;
    const maxQ = 12;
    const randomCount = Math.floor(Math.random() * (maxQ - minQ + 1)) + minQ;
    const questionCount = isSuperReview ? 20 : randomCount;
    
    // Determine difficulty (1, 2, or 3)
    const targetDifficulty = Math.min(currentLevel + 1, 3);

    setScreen('loading');
    
    try {
      // Try AI Generation First
      const questions = await generateQuestionsWithAI(unit.id, questionCount, targetDifficulty);
      
      setQuiz({
        categoryId: selectedCategory.id,
        unitId: unit.id,
        questions,
        currentQuestionIndex: 0,
        correctCount: 0,
        isComplete: false,
        difficultyLevel: targetDifficulty
      });
      setScreen('quiz');
    } catch (error) {
      console.error("Failed to start lesson", error);
      setScreen('path');
      alert("Błąd ładowania pytań. Sprawdź połączenie.");
    }
  };

  const handleAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      setQuiz(prev => ({ ...prev, correctCount: prev.correctCount + 1 }));
    } else {
      if (!stats.unlimitedHearts) {
        setStats(prev => ({ ...prev, hearts: Math.max(0, prev.hearts - 1) }));
      }
      setQuiz(prev => {
        const currentQuestion = prev.questions[prev.currentQuestionIndex];
        const retryQuestion = { ...currentQuestion, id: currentQuestion.id + '_retry_' + Date.now() }; 
        return { ...prev, questions: [...prev.questions, retryQuestion] };
      });
    }
  };

  const handleNextQuestion = () => {
    const isGameOver = !stats.unlimitedHearts && stats.hearts === 0;
    if (isGameOver) {
      finishQuiz(false);
      return;
    }
    if (quiz.currentQuestionIndex < quiz.questions.length - 1) {
      setQuiz(prev => ({ ...prev, currentQuestionIndex: prev.currentQuestionIndex + 1 }));
    } else {
      finishQuiz(true);
    }
  };

  const finishQuiz = (completed: boolean) => {
    setScreen('path');
    if (completed && quiz.unitId) {
      const currentLevel = stats.completedLevels[quiz.unitId] || 0;
      const newLevel = Math.min(currentLevel + 1, 3);
      const today = new Date().toISOString().split('T')[0];
      let newStreak = stats.streak;
      
      if (stats.lastActiveDate !== today) {
         const yesterday = new Date();
         yesterday.setDate(yesterday.getDate() - 1);
         const yesterdayStr = yesterday.toISOString().split('T')[0];
         if (stats.lastActiveDate === yesterdayStr) newStreak += 1;
         else newStreak = 1;
      } else if (newStreak === 0) {
        newStreak = 1;
      }

      setStats(prev => ({
        ...prev,
        xp: prev.xp + XP_PER_LESSON,
        streak: newStreak,
        lastActiveDate: today,
        completedLevels: { ...prev.completedLevels, [quiz.unitId!]: newLevel }
      }));
    } else if (!completed) {
      setStats(prev => ({ ...prev, hearts: 1 }));
    }
  };

  if (hasError) {
    return (
       <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white p-4">
         <div className="text-center">
           <h2 className="text-2xl font-bold mb-2">Coś poszło nie tak</h2>
           <button onClick={() => window.location.reload()} className="bg-blue-600 px-4 py-2 rounded-xl">Odśwież</button>
         </div>
       </div>
    )
  }

  if (!isLoggedIn) {
    return <LoginScreen onLogin={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen bg-slate-900 font-sans text-slate-100 flex flex-col items-center">
      <TopBar 
        stats={stats} 
        onToggleUnlimited={handleToggleUnlimited} 
        onToggleDarkMode={handleToggleDarkMode}
        onLogout={handleLogout}
      />

      {/* Main Responsive Wrapper */}
      <div className="w-full max-w-5xl px-4 sm:px-8 py-4 flex-1 flex flex-col">
        
        {screen === 'modules' && (
          <ModuleSelector 
            onSelectCategory={handleSelectModule} 
            onOpenExams={handleOpenExams}
            completedLevels={stats.completedLevels}
          />
        )}

        {screen === 'exams' && (
          <ExamsList onBack={handleBackToModules} />
        )}

        {screen === 'path' && selectedCategory && (
          <LessonPath 
            category={selectedCategory} 
            completedLevels={stats.completedLevels}
            onSelectUnit={startUnit}
            onBack={handleBackToModules}
          />
        )}

        {screen === 'loading' && (
          <div className="flex flex-col items-center justify-center flex-1 space-y-4">
            <Loader2 className="animate-spin text-blue-500" size={64} />
            <p className="text-xl font-bold text-gray-500 dark:text-gray-400 animate-pulse">
              AI generuje unikalne zadania egzaminacyjne...
            </p>
            <p className="text-sm text-gray-400 dark:text-gray-500">
              Analiza standardów CKE w toku
            </p>
          </div>
        )}

        {screen === 'quiz' && quiz.questions.length > 0 && (
          <QuizView 
            question={quiz.questions[quiz.currentQuestionIndex]}
            totalQuestions={quiz.questions.length}
            currentQuestionIndex={quiz.currentQuestionIndex}
            onAnswer={handleAnswer}
            onNext={handleNextQuestion}
            onExit={handleBackToPath}
            stats={stats}
          />
        )}
      </div>
    </div>
  );
};

// Simple Error Boundary Implementation
class ErrorBoundary extends React.Component<{children: React.ReactNode}, {hasError: boolean}> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() { return { hasError: true }; }
  render() {
    if (this.state.hasError) return (
       <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white p-4">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">Wystąpił błąd krytyczny</h2>
            <button onClick={() => window.location.reload()} className="bg-blue-600 px-6 py-3 rounded-xl font-bold">Zrestartuj</button>
          </div>
       </div>
    );
    return this.props.children;
  }
}

let hasError = false;

export default () => <ErrorBoundary><App /></ErrorBoundary>;
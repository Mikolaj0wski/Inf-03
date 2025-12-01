export type CategoryId = 'html' | 'css' | 'js' | 'php' | 'sql' | 'theory';
export type QuestionType = 'choice' | 'code_fill' | 'true_false' | 'drag_and_drop';
export type Difficulty = 'easy' | 'medium' | 'hard';

export interface Category {
  id: CategoryId;
  name: string;
  color: string;
  gradient: string;
  icon: string;
  description: string;
  pattern?: string;
}

export interface Unit {
  id: string;
  title: string;
  description: string;
  maxLevels: number;
}

// Procedural Generation Types
export interface QuestionTemplate {
  id: string;
  type: QuestionType;
  difficulty: Difficulty;
  templateText: string;
  templateCode?: string; // Code with placeholders like {{var1}}
  correctAnswerTemplate: string;
  variables: Record<string, string[]>; // "var1": ["val1", "val2"]
  explanationTemplate: string;
  tags: string[];
  unitIds: string[];
}

export interface Question {
  id: string;
  type: QuestionType;
  difficulty: Difficulty;
  text: string;
  codeSnippet?: string | null;
  options?: string[] | null;
  correctAnswer: string;
  validAlternatives?: string[] | null;
  explanation: string;
  hint?: string | null;
  unitIds: string[];
}

export interface UserStats {
  hearts: number;
  maxHearts: number;
  xp: number;
  streak: number;
  lastActiveDate: string;
  unlimitedHearts: boolean;
  darkMode: boolean;
  completedLevels: Record<string, number>; 
}

export interface ExamFile {
  id: string;
  title: string;
  year: string;
  filename: string;
}

export type AppScreen = 'modules' | 'path' | 'quiz' | 'loading' | 'exams';

export interface QuizState {
  categoryId: CategoryId | null;
  unitId: string | null;
  questions: Question[];
  currentQuestionIndex: number;
  correctCount: number;
  isComplete: boolean;
  difficultyLevel: number;
}
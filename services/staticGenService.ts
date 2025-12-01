import { Question, Difficulty } from "../types";
import { QUESTIONS_DB } from "../data/questions_db";

export const getStaticQuestions = async (
  unitId: string, 
  count: number = 5,
  difficultyLevel: number = 1 // 1=Easy, 2=Medium, 3=Hard
): Promise<Question[]> => {
  
  // Map numeric level to Difficulty type
  const targetDiff: Difficulty = difficultyLevel === 1 ? 'easy' : difficultyLevel === 2 ? 'medium' : 'hard';

  // 1. Filter questions matching Unit AND Difficulty
  let matchingQuestions = QUESTIONS_DB.filter(q => 
    q.unitIds.includes(unitId) && q.difficulty === targetDiff
  );

  // 2. Fallback 1: If not enough questions of target difficulty, try easier ones (never harder if possible, unless level is high)
  if (matchingQuestions.length < count) {
    const easierQuestions = QUESTIONS_DB.filter(q => 
      q.unitIds.includes(unitId) && q.difficulty !== targetDiff
    );
    matchingQuestions = [...matchingQuestions, ...easierQuestions];
  }

  // 3. Fallback 2: Same category prefix (e.g. 'html_')
  if (matchingQuestions.length < count) {
    const categoryPrefix = unitId.split('_')[0]; 
    const categoryQuestions = QUESTIONS_DB.filter(q => 
      q.unitIds.some(uid => uid.startsWith(categoryPrefix)) && 
      !matchingQuestions.includes(q)
    );
    matchingQuestions = [...matchingQuestions, ...categoryQuestions];
  }

  // 4. Shuffle (Fisher-Yates)
  for (let i = matchingQuestions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [matchingQuestions[i], matchingQuestions[j]] = [matchingQuestions[j], matchingQuestions[i]];
  }

  // 5. Return requested count or error placeholder
  if (matchingQuestions.length === 0) {
    return [{
      id: 'fallback',
      type: 'choice',
      difficulty: 'easy',
      text: `Brak pytań w bazie dla tematu ${unitId} (Poziom: ${targetDiff}).`,
      options: ['Ok'],
      correctAnswer: 'Ok',
      explanation: 'Baza danych jest w trakcie budowy.',
      unitIds: []
    }];
  }

  return matchingQuestions.slice(0, count);
};
import { Question } from '../types';
import { QUESTIONS_HTML } from './questions_html';
import { QUESTIONS_CSS } from './questions_css';
import { QUESTIONS_JS } from './questions_js';
import { QUESTIONS_PHP } from './questions_php';
import { QUESTIONS_SQL } from './questions_sql';

// Combine all questions into one master database
export const QUESTIONS_DB: Question[] = [
  ...QUESTIONS_HTML,
  ...QUESTIONS_CSS,
  ...QUESTIONS_JS,
  ...QUESTIONS_PHP,
  ...QUESTIONS_SQL
];
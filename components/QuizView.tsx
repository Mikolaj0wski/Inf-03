import React, { useState, useEffect, useRef } from 'react';
import { Question, UserStats } from '../types';
import { Check, X, Lightbulb, Terminal, Flame, PartyPopper, ArrowLeft } from 'lucide-react';

interface QuizViewProps {
  question: Question;
  totalQuestions: number;
  currentQuestionIndex: number;
  onAnswer: (isCorrect: boolean) => void;
  onNext: () => void;
  onExit: () => void;
  stats: UserStats;
}

type FeedbackState = 'idle' | 'correct' | 'incorrect';

// VS Code Style Code Editor Overlay using CSS Grid Stack technique for perfect sync
const CodeEditor: React.FC<{
  code: string;
  onChange: (val: string) => void;
  onKeyDown: (e: React.KeyboardEvent) => void;
  disabled: boolean;
  highlightSyntax: (code: string) => React.ReactNode;
}> = ({ code, onChange, onKeyDown, disabled, highlightSyntax }) => {
  
  return (
    <div className="relative w-full rounded-2xl border-2 border-gray-700 bg-[#1e1e1e] shadow-sm focus-within:border-blue-500 transition-all group overflow-hidden">
       {/* Container using Grid to stack pre and textarea exactly on top of each other */}
       <div className="grid place-items-stretch min-h-[120px]">
         
         {/* Layer 1: Highlighted Code */}
         {/* aria-hidden hides this from screen readers so they don't read code twice */}
         <pre 
           aria-hidden="true"
           className="col-start-1 row-start-1 p-4 m-0 pointer-events-none whitespace-pre-wrap break-words leading-relaxed code-font text-base sm:text-lg"
         >
           {highlightSyntax(code + ' ')} {/* Append space to prevent layout jump on trailing newline */}
         </pre>
         
         {/* Layer 2: Transparent Input */}
         <textarea
           value={code}
           onChange={e => onChange(e.target.value)}
           onKeyDown={onKeyDown}
           disabled={disabled}
           autoComplete="off"
           autoCorrect="off"
           spellCheck="false"
           autoCapitalize="none"
           className="col-start-1 row-start-1 w-full h-full p-4 m-0 bg-transparent text-transparent caret-white outline-none resize-none whitespace-pre-wrap break-words leading-relaxed code-font text-base sm:text-lg z-10"
           placeholder="Wpisz kod..."
         />
       </div>

       <Terminal className="absolute top-2 right-2 text-gray-500 pointer-events-none z-20 opacity-50 group-focus-within:opacity-100 group-focus-within:text-blue-500 transition-all" size={16} />
    </div>
  );
};

const QuizView: React.FC<QuizViewProps> = ({ 
  question, 
  totalQuestions, 
  currentQuestionIndex, 
  onAnswer, 
  onNext,
  onExit
}) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [textInput, setTextInput] = useState<string>("");
  const [feedback, setFeedback] = useState<FeedbackState>('idle');
  const [showHint, setShowHint] = useState(false);
  
  // Combo State
  const [combo, setCombo] = useState(0);
  const [showCelebration, setShowCelebration] = useState<'5' | '10' | null>(null);

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastEnterPress = useRef<number>(0);

  // Reset state on new question
  useEffect(() => {
    setSelectedOption(null);
    setTextInput("");
    setFeedback('idle');
    setShowHint(false);
    
    // Clear any pending timers
    if (timerRef.current) clearTimeout(timerRef.current);
  }, [question]);

  const normalizeCode = (str: string) => {
    return str
      .trim()
      .replace(/['`]/g, '"') 
      .replace(/\s*;+$/, '') // Remove trailing semicolon
      // Remove spaces around special chars but keep them elsewhere
      .replace(/\s*([=(),{}:<>])\s*/g, '$1') 
      // Replace multiple spaces with one
      .replace(/\s+/g, ' ')
      // For PHP variables, keep case. For keywords, lower case.
      .replace(/\b(SELECT|FROM|WHERE|INSERT|INTO|VALUES|UPDATE|SET|DELETE|JOIN|ON|AND|OR|ORDER|BY|GROUP|LIMIT|LIKE|AS|DISTINCT|CREATE|TABLE|ALTER|GRANT|REVOKE)\b/gi, (match) => match.toLowerCase());
  };

  const handleCheck = () => {
    let isCorrect = false;

    if (question.type === 'choice' || question.type === 'true_false') {
      if (!selectedOption) return;
      isCorrect = selectedOption === question.correctAnswer;
    } 
    else if (question.type === 'code_fill') {
      if (!textInput.trim()) return;
      const userNorm = normalizeCode(textInput);
      const correctNorm = normalizeCode(question.correctAnswer);
      
      // Strict check first, then alternatives
      if (userNorm === correctNorm) isCorrect = true;
      else if (question.validAlternatives && question.validAlternatives.some(alt => normalizeCode(alt) === userNorm)) {
        isCorrect = true;
      }
    }

    setFeedback(isCorrect ? 'correct' : 'incorrect');
    onAnswer(isCorrect);

    if (isCorrect) {
      const newCombo = combo + 1;
      setCombo(newCombo);
      if (newCombo === 5) {
        setShowCelebration('5');
        setTimeout(() => setShowCelebration(null), 3000);
      } else if (newCombo === 10) {
        setShowCelebration('10');
        setTimeout(() => setShowCelebration(null), 3000);
      }

      // AUTO ADVANCE
      timerRef.current = setTimeout(() => {
        onNext();
      }, 1000); 
    } else {
      setCombo(0);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    const target = e.target as HTMLTextAreaElement;
    const { selectionStart, selectionEnd, value } = target;

    // Auto-closing brackets and quotes
    const pairs: Record<string, string> = {
      '(': ')',
      '[': ']',
      '{': '}',
      '"': '"',
      "'": "'",
      '<': '>'
    };

    if (pairs[e.key]) {
      e.preventDefault();
      const closing = pairs[e.key];
      const newValue = value.substring(0, selectionStart) + e.key + closing + value.substring(selectionEnd);
      setTextInput(newValue);
      
      // Move cursor inside
      setTimeout(() => {
        target.selectionStart = selectionStart + 1;
        target.selectionEnd = selectionStart + 1;
      }, 0);
      return;
    }

    // Special case for HTML attributes: user types =, auto insert =""
    if (e.key === '=') {
       e.preventDefault();
       const newValue = value.substring(0, selectionStart) + '=""' + value.substring(selectionEnd);
       setTextInput(newValue);
       // Move cursor inside quotes
       setTimeout(() => {
         target.selectionStart = selectionStart + 2;
         target.selectionEnd = selectionStart + 2;
       }, 0);
       return;
    }

    // Backspace handling for pairs
    if (e.key === 'Backspace' && selectionStart === selectionEnd) {
       const prevChar = value[selectionStart - 1];
       const nextChar = value[selectionStart];
       if (pairs[prevChar] === nextChar) {
         e.preventDefault();
         const newValue = value.substring(0, selectionStart - 1) + value.substring(selectionEnd + 1);
         setTextInput(newValue);
         setTimeout(() => {
           target.selectionStart = selectionStart - 1;
           target.selectionEnd = selectionStart - 1;
         }, 0);
         return;
       }
    }

    if (e.key === 'Enter') {
       // DOUBLE ENTER LOGIC
       const now = Date.now();
       if (now - lastEnterPress.current < 500) {
         // Double tap detected
         e.preventDefault();
         if (feedback === 'idle' && textInput) handleCheck();
         else if (feedback !== 'idle') {
            if (timerRef.current) clearTimeout(timerRef.current);
            onNext();
         }
       } else {
         // First tap - just let the newline happen (default behavior)
         lastEnterPress.current = now;
       }
    }
  };

  const handleOptionClick = (opt: string) => {
    if (feedback !== 'idle') return;
    
    setSelectedOption(opt);
    let isCorrect = opt === question.correctAnswer;
    
    setFeedback(isCorrect ? 'correct' : 'incorrect');
    onAnswer(isCorrect);
    
    if (isCorrect) {
      const newCombo = combo + 1;
      setCombo(newCombo);
      if (newCombo === 5) { setShowCelebration('5'); setTimeout(() => setShowCelebration(null), 3000); }
      else if (newCombo === 10) { setShowCelebration('10'); setTimeout(() => setShowCelebration(null), 3000); }
      
      timerRef.current = setTimeout(onNext, 1000);
    } else {
      setCombo(0);
    }
  };

  // VS Code Dark+ Theme Palette
  const colors = {
    keyword: '#c586c0',    // Purple
    control: '#569cd6',    // Blue
    function: '#dcdcaa',   // Yellow
    string: '#ce9178',     // Orange
    variable: '#9cdcfe',   // Light Blue
    number: '#b5cea8',     // Light Green
    comment: '#6a9955',    // Green
    operator: '#d4d4d4',   // White
    bracket: '#ffd700',    // Gold
  };

  const highlightSyntax = (code: string) => {
    if (!code) return null;

    // Tokenizer regex
    const tokenRegex = /((?:\/\/|#).+?$|\/\*[\s\S]*?\*\/)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(\$[a-zA-Z0-9_]+)|(\b\d+\b)|(\b(?:function|return|if|else|while|for|foreach|echo|print|new|class|public|private|protected|static|extends|implements|use|namespace|include|require|SELECT|FROM|WHERE|INSERT|INTO|VALUES|UPDATE|SET|DELETE|JOIN|ON|AND|OR|ORDER|BY|GROUP|LIMIT|LIKE|AS|DISTINCT|CREATE|TABLE|ALTER|GRANT|REVOKE|var|let|const|null|true|false)\b)|(<[a-zA-Z0-9]+|<\/[a-zA-Z0-9]+>)|(\b[a-zA-Z_][a-zA-Z0-9_]*(?=\())|([a-zA-Z-]+(?==))|./gs;
    
    let match;
    const elements = [];
    let key = 0;

    while ((match = tokenRegex.exec(code)) !== null) {
      const [full, comment, string, variable, number, keyword, tag, func, attr] = match;
      
      if (comment) {
        elements.push(<span key={key++} style={{color: colors.comment}}>{comment}</span>);
      } else if (string) {
        elements.push(<span key={key++} style={{color: colors.string}}>{string}</span>);
      } else if (variable) {
        elements.push(<span key={key++} style={{color: colors.variable}}>{variable}</span>);
      } else if (number) {
        elements.push(<span key={key++} style={{color: colors.number}}>{number}</span>);
      } else if (keyword) {
        const isControl = /^(var|let|const|function|class|new)$/.test(keyword);
        elements.push(<span key={key++} style={{color: isControl ? colors.control : colors.keyword, fontWeight: 'bold'}}>{keyword}</span>);
      } else if (tag) {
        elements.push(<span key={key++} style={{color: colors.control}}>{tag}</span>);
      } else if (func) {
        elements.push(<span key={key++} style={{color: colors.function}}>{func}</span>);
      } else if (attr) {
        elements.push(<span key={key++} style={{color: colors.variable}}>{attr}</span>);
      } else {
        elements.push(<span key={key++} style={{color: colors.operator}}>{full}</span>);
      }
    }

    return <>{elements}</>;
  };

  const progress = ((currentQuestionIndex) / totalQuestions) * 100;

  if (!question) return <div>Ładowanie...</div>;

  return (
    <div className="flex flex-col h-full w-full relative">
      
      {/* Celebration Modal */}
      {showCelebration && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/70 backdrop-blur-sm animate-in fade-in duration-300">
          {[...Array(20)].map((_, i) => (
             <div key={i} className="confetti" style={{ left: `${Math.random()*100}%`, animationDelay: `${Math.random()}s` }} />
          ))}
          
          <div className="bg-slate-800 p-10 rounded-3xl shadow-2xl flex flex-col items-center text-center animate-in zoom-in duration-500 relative z-10 border border-slate-700">
             {showCelebration === '5' ? (
               <>
                 <Flame size={100} className="text-orange-500 mb-6 fill-orange-500 animate-pulse" />
                 <h2 className="text-4xl font-black text-orange-500 mb-3">SUPERSERIA!</h2>
                 <p className="text-xl text-gray-300 font-bold">5 dobrych odpowiedzi!</p>
               </>
             ) : (
               <>
                 <PartyPopper size={100} className="text-purple-500 mb-6 animate-pulse" />
                 <h2 className="text-4xl font-black text-purple-500 mb-3">NIEPOWSTRZYMANY!</h2>
                 <p className="text-xl text-gray-300 font-bold">10 dobrych odpowiedzi!</p>
               </>
             )}
          </div>
        </div>
      )}

      {/* Header */}
      <div className="pt-4 pb-2 w-full flex items-center gap-3 sm:gap-4">
        <button 
          onClick={onExit}
          className="p-2 -ml-2 text-slate-500 hover:text-slate-300 transition-colors rounded-xl hover:bg-slate-800"
        >
          <ArrowLeft size={24} />
        </button>

        <div className="flex-1 h-4 bg-slate-700 rounded-full overflow-hidden relative">
          <div 
            className="absolute top-0 left-0 h-full bg-green-500 transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        
        {combo >= 2 && (
          <div className="flex items-center gap-1 text-orange-500 font-bold animate-pulse shrink-0">
            <Flame size={20} fill="currentColor" />
            <span>{combo}</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto pb-40 no-scrollbar">
        
        <div className="mt-4 mb-6">
           <div className="flex justify-between items-start">
             <span className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-2 block">
               {question.type === 'code_fill' ? 'Wpisz kod' : question.type === 'true_false' ? 'Prawda czy Fałsz?' : 'Wybierz opcję'}
             </span>
             {question.hint && (
                <button onClick={() => setShowHint(!showHint)} className="text-yellow-500 hover:bg-yellow-900/30 p-2 rounded-lg transition-colors">
                  <Lightbulb size={24} />
                </button>
             )}
           </div>
           
           <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug">
             {question.text}
           </h2>
        </div>

        {showHint && question.hint && (
          <div className="mb-6 bg-yellow-900/20 border-l-4 border-yellow-400 p-4 rounded-r-xl animate-in slide-in-from-top-2">
             <p className="text-sm text-yellow-200 font-medium">{question.hint}</p>
          </div>
        )}

        {question.codeSnippet && (
          <div className="bg-[#1e1e1e] p-5 rounded-xl text-sm sm:text-base mb-8 shadow-lg border border-slate-700 overflow-x-auto leading-relaxed">
             <pre className="whitespace-pre-wrap code-font" style={{ color: '#d4d4d4' }}>{highlightSyntax(question.codeSnippet.replace(/___/g, '_____'))}</pre>
          </div>
        )}

        <div className="space-y-3">
          
          {question.type === 'choice' && question.options?.map((opt, i) => (
             <button
               key={i}
               disabled={feedback !== 'idle'}
               onClick={() => handleOptionClick(opt)}
               className={`w-full p-4 rounded-2xl border-2 text-left font-semibold transition-all active:scale-[0.98]
                 ${selectedOption === opt 
                    ? 'border-blue-500 bg-blue-900/20 text-blue-300' 
                    : 'border-slate-700 bg-slate-800 text-gray-200 hover:bg-slate-700'}
                 ${feedback === 'correct' && opt === question.correctAnswer ? '!border-green-500 !bg-green-900/30 !text-green-200' : ''}
                 ${feedback === 'incorrect' && selectedOption === opt ? '!border-red-500 !bg-red-900/30 !text-red-200' : ''}
               `}
             >
               <div className="flex gap-3">
                 <span className="w-8 h-8 flex items-center justify-center border-2 rounded-lg text-sm font-bold opacity-60">{String.fromCharCode(65+i)}</span>
                 <span className="flex-1 py-1">{opt}</span>
               </div>
             </button>
          ))}

          {question.type === 'true_false' && (
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               {['true', 'false'].map(val => (
                 <button
                   key={val}
                   disabled={feedback !== 'idle'}
                   onClick={() => handleOptionClick(val)}
                   className={`p-6 rounded-2xl border-2 font-black text-xl uppercase tracking-widest transition-all
                     ${selectedOption === val ? 'border-blue-500 bg-blue-900/20 text-blue-300' : 'border-slate-700 bg-slate-800 text-gray-300 hover:bg-slate-700'}
                     ${feedback === 'correct' && val === question.correctAnswer ? '!border-green-500 !bg-green-900/30 !text-green-200' : ''}
                     ${feedback === 'incorrect' && selectedOption === val ? '!border-red-500 !bg-red-900/30 !text-red-200' : ''}
                   `}
                 >
                   {val === 'true' ? 'PRAWDA' : 'FAŁSZ'}
                 </button>
               ))}
             </div>
          )}

          {question.type === 'code_fill' && (
            <div className="relative group">
              <CodeEditor 
                code={textInput} 
                onChange={setTextInput}
                onKeyDown={handleKeyDown}
                disabled={feedback !== 'idle'}
                highlightSyntax={highlightSyntax}
              />
              <div className="absolute right-4 bottom-[-28px] text-xs text-gray-500 font-sans pointer-events-none">
                [2x Enter] zatwierdź
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className={`fixed bottom-0 left-0 right-0 border-t bg-slate-900 p-4 pb-6 z-50 transition-colors duration-300
          ${feedback === 'correct' ? 'bg-green-950/30 border-green-900/50' : 
            feedback === 'incorrect' ? 'bg-red-950/30 border-red-900/50' : 'border-slate-800'}`}>
         
         <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
           
           <div className="flex-1 w-full min-h-[60px] flex items-center">
             {feedback === 'correct' && (
               <div className="flex items-start gap-3 text-green-300 animate-in slide-in-from-bottom-2">
                 <div className="bg-green-900 p-2 rounded-full hidden sm:block"><Check size={24} /></div>
                 <div>
                   <h3 className="font-bold text-lg hidden sm:block">Znakomicie!</h3>
                   <p className="text-sm opacity-90">{question.explanation}</p>
                 </div>
               </div>
             )}
             {feedback === 'incorrect' && (
               <div className="flex items-start gap-3 text-red-300 animate-in slide-in-from-bottom-2">
                 <div className="bg-red-900 p-2 rounded-full hidden sm:block"><X size={24} /></div>
                 <div>
                   <h3 className="font-bold text-lg">Niepoprawnie...</h3>
                   <div className="text-sm mt-1 mb-1">
                     <span className="opacity-75">Poprawna odpowiedź: </span>
                     <code className="bg-red-950 px-2 py-0.5 rounded font-bold text-red-100">
                       {question.type === 'true_false' ? (question.correctAnswer === 'true' ? 'PRAWDA' : 'FAŁSZ') : question.correctAnswer}
                     </code>
                   </div>
                   <p className="text-sm opacity-90">{question.explanation}</p>
                 </div>
               </div>
             )}
           </div>

           {feedback !== 'idle' && (
             <button
               onClick={onNext}
               className={`w-full sm:w-auto px-10 py-3 rounded-2xl font-bold uppercase tracking-wide transition-all active:translate-y-1 shadow-md
                  ${feedback === 'correct' ? 'bg-green-600 hover:bg-green-700 text-white shadow-none' : 'bg-red-600 hover:bg-red-700 text-white shadow-none'}
               `}
             >
               DALEJ
             </button>
           )}
           {feedback === 'idle' && question.type === 'code_fill' && (
              <button
                onClick={handleCheck}
                className="w-full sm:w-auto px-10 py-3 rounded-2xl font-bold uppercase tracking-wide transition-all active:translate-y-1 shadow-md bg-slate-700 text-slate-400 hover:bg-slate-600"
              >
                SPRAWDŹ
              </button>
           )}
         </div>
      </div>

    </div>
  );
};

export default QuizView;
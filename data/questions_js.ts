import { Question } from '../types';

export const QUESTIONS_JS: Question[] = [
  // --- BASICS VARIATIONS ---
  {
    id: 'js-alert-1',
    type: 'code_fill',
    difficulty: 'easy',
    text: 'Wyświetl okno dialogowe z komunikatem "Witaj".',
    codeSnippet: '___("Witaj");',
    correctAnswer: 'alert',
    validAlternatives: ['window.alert'],
    explanation: 'Funkcja alert() wyświetla proste okienko z komunikatem.',
    hint: 'Alarm.',
    unitIds: ['js_basics']
  },
  {
    id: 'js-alert-2',
    type: 'code_fill',
    difficulty: 'easy',
    text: 'Wyświetl okno z napisem "Błąd danych".',
    codeSnippet: '___("Błąd danych");',
    correctAnswer: 'alert',
    explanation: 'Alert zatrzymuje działanie skryptu do momentu kliknięcia OK.',
    unitIds: ['js_basics']
  },
  {
    id: 'js-tf-null-undefined',
    type: 'true_false',
    difficulty: 'hard',
    text: 'Czy w JS wyrażenie (null == undefined) jest prawdziwe?',
    correctAnswer: 'true',
    explanation: 'Tak, przy luźnym porównaniu (==) są one równe. Przy ścisłym (===) byłyby różne.',
    unitIds: ['js_basics']
  },

  // --- DOM VARIATIONS ---
  {
    id: 'js-full-get-element-1',
    type: 'code_fill',
    difficulty: 'hard',
    text: 'Napisz kod pobierający element o ID "btn" do zmiennej "x".',
    correctAnswer: 'var x = document.getElementById("btn");',
    validAlternatives: [
      'let x = document.getElementById("btn");',
      'const x = document.getElementById("btn");',
      'var x = document.querySelector("#btn");',
      'let x = document.querySelector("#btn");'
    ],
    explanation: 'Możesz użyć getElementById lub querySelector.',
    hint: 'var x = document...',
    unitIds: ['js_dom_read']
  },
  {
    id: 'js-full-get-element-2',
    type: 'code_fill',
    difficulty: 'hard',
    text: 'Pobierz element o ID "wynik" do stałej "res".',
    correctAnswer: 'const res = document.getElementById("wynik");',
    validAlternatives: [
        'const res = document.querySelector("#wynik");',
        'let res = document.getElementById("wynik");'
    ],
    explanation: 'getElementById pobiera jeden element po unikalnym ID.',
    unitIds: ['js_dom_read']
  },
  
  // --- EVENTS VARIATIONS ---
  {
    id: 'js-event-listener-1',
    type: 'code_fill',
    difficulty: 'medium',
    text: 'Dodaj nasłuchiwanie na kliknięcie.',
    codeSnippet: 'btn.___("click", funkcja);',
    correctAnswer: 'addEventListener',
    explanation: 'addEventListener to standardowa metoda.',
    hint: 'Dodaj słuchacza.',
    unitIds: ['js_events']
  },
  {
    id: 'js-onclick-1',
    type: 'code_fill',
    difficulty: 'medium',
    text: 'Przypisz funkcję do zdarzenia kliknięcia bezpośrednio (nie listener).',
    codeSnippet: 'btn.___ = function() { alert(1); };',
    correctAnswer: 'onclick',
    explanation: 'Właściwość onclick pozwala przypisać tylko jedną funkcję.',
    unitIds: ['js_events']
  },

  // --- LOGIC VARIATIONS ---
  {
    id: 'js-tf-array-typeof',
    type: 'true_false',
    difficulty: 'hard',
    text: 'Czy typeof [1,2] zwraca "array"?',
    correctAnswer: 'false',
    explanation: 'W JS typeof tablicy zwraca "object". Aby sprawdzić czy to tablica, użyj Array.isArray().',
    unitIds: ['js_arrays']
  },
  {
    id: 'js-full-for-loop-1',
    type: 'code_fill',
    difficulty: 'hard',
    text: 'Napisz początek pętli for, która wykona się 5 razy (zmienna i od 0).',
    correctAnswer: 'for (var i=0; i<5; i++)',
    validAlternatives: ['for(let i=0; i<5; i++)', 'for(var i=0;i<5;i++)', 'for (i=0; i<5; i++)'],
    explanation: 'Składnia: for (inicjalizacja; warunek; krok).',
    hint: 'for (...)',
    unitIds: ['js_logic']
  },
  {
    id: 'js-full-for-loop-2',
    type: 'code_fill',
    difficulty: 'hard',
    text: 'Napisz pętlę for (nagłówek) iterującą 10 razy (zmienna k od 0).',
    correctAnswer: 'for (var k=0; k<10; k++)',
    validAlternatives: ['for(let k=0; k<10; k++)'],
    explanation: 'Zmień nazwę zmiennej na k i warunek na 10.',
    unitIds: ['js_logic']
  }
];
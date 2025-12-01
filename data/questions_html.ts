import { Question } from '../types';

export const QUESTIONS_HTML: Question[] = [
  // --- STRUCTURE ---
  {
    id: 'html-doctype',
    type: 'code_fill',
    difficulty: 'easy',
    text: 'Zadeklaruj typ dokumentu HTML5 na samym początku pliku.',
    codeSnippet: '<!___ html>',
    correctAnswer: 'DOCTYPE',
    explanation: '<!DOCTYPE html> informuje przeglądarkę, że strona jest napisana w standardzie HTML5.',
    hint: 'Typ dokumentu.',
    unitIds: ['html_structure']
  },
  {
    id: 'html-full-meta-charset',
    type: 'code_fill',
    difficulty: 'hard',
    text: 'Napisz PEŁNY znacznik meta ustawiający kodowanie znaków na UTF-8.',
    // Brak snippetu = tryb pisania całego kodu
    correctAnswer: '<meta charset="UTF-8">',
    validAlternatives: ['<meta charset="utf-8">', "<meta charset='UTF-8'>"],
    explanation: 'Musisz samodzielnie napisać cały tag: <meta charset="UTF-8">.',
    hint: 'Zacznij od <meta...',
    unitIds: ['html_structure']
  },
  {
    id: 'html-tf-head-body',
    type: 'true_false',
    difficulty: 'easy',
    text: 'Czy znacznik <body> znajduje się wewnątrz znacznika <head>?',
    correctAnswer: 'false',
    explanation: '<head> i <body> to dwa oddzielne elementy, oba znajdujące się wewnątrz <html>.',
    unitIds: ['html_structure']
  },

  // --- TEXT ---
  {
    id: 'html-list-ul',
    type: 'choice',
    difficulty: 'easy',
    text: 'Który znacznik tworzy listę NIEUPORZĄDKOWANĄ (punktowaną)?',
    options: ['<ul>', '<ol>', '<li>', '<list>'],
    correctAnswer: '<ul>',
    explanation: '<ul> (Unordered List) tworzy listę z kropkami. <ol> tworzy listę numerowaną.',
    hint: 'Unordered List.',
    unitIds: ['html_text']
  },
  {
    id: 'html-tf-h1-h6',
    type: 'true_false',
    difficulty: 'easy',
    text: 'Czy <h1> jest mniejszym nagłówkiem niż <h6>?',
    correctAnswer: 'false',
    explanation: '<h1> to najważniejszy (i domyślnie największy) nagłówek, a <h6> to najmniejszy.',
    unitIds: ['html_text']
  },

  // --- IMAGES ---
  {
    id: 'html-full-img',
    type: 'code_fill',
    difficulty: 'hard',
    text: 'Napisz kod wstawiający obrazek "kot.jpg" z tekstem alternatywnym "Kot".',
    correctAnswer: '<img src="kot.jpg" alt="Kot">',
    validAlternatives: ['<img alt="Kot" src="kot.jpg">'],
    explanation: 'Tag <img> nie ma zamknięcia. Wymaga src i alt.',
    hint: '<img src=... alt=...>',
    unitIds: ['html_img']
  },

  // --- LINKS ---
  {
    id: 'html-a-target',
    type: 'code_fill',
    difficulty: 'medium',
    text: 'Otwórz link w nowej karcie.',
    codeSnippet: '<a href="link.html" target="___">Link</a>',
    correctAnswer: '_blank',
    explanation: 'Wartość _blank atrybutu target powoduje otwarcie linku w nowym oknie lub karcie.',
    hint: 'Pusta strona (_blank).',
    unitIds: ['html_links']
  },
  {
    id: 'html-tf-link-href',
    type: 'true_false',
    difficulty: 'easy',
    text: 'Czy atrybut "src" służy do definiowania adresu w tagu <a>?',
    correctAnswer: 'false',
    explanation: 'Tag <a> używa atrybutu "href" (Hypertext Reference), a "src" używane jest w <img>, <script> itp.',
    unitIds: ['html_links']
  },

  // --- TABLES ---
  {
    id: 'html-table-colspan',
    type: 'code_fill',
    difficulty: 'hard',
    text: 'Połącz dwie komórki w poziomie (w jednej linii).',
    codeSnippet: '<td ___="2">Scalone</td>',
    correctAnswer: 'colspan',
    explanation: 'colspan (Column Span) sprawia, że komórka rozciąga się na wiele kolumn.',
    hint: 'Rozpiętość kolumn.',
    unitIds: ['html_tables']
  },

  // --- FORMS ---
  {
    id: 'html-form-method',
    type: 'choice',
    difficulty: 'easy',
    text: 'Która metoda formularza nie pokazuje danych w pasku adresu?',
    options: ['POST', 'GET', 'PUT', 'HIDDEN'],
    correctAnswer: 'POST',
    explanation: 'Metoda POST przesyła dane w ciele żądania, co jest bezpieczniejsze dla haseł i długich tekstów. GET pokazuje dane w URL.',
    hint: 'Przeciwieństwo GET.',
    unitIds: ['html_forms_basic']
  },
  {
    id: 'html-input-required',
    type: 'code_fill',
    difficulty: 'hard',
    text: 'Wymuś wypełnienie pola przed wysłaniem.',
    codeSnippet: '<input type="text" ___>',
    correctAnswer: 'required',
    explanation: 'Atrybut required blokuje wysłanie formularza, jeśli pole jest puste.',
    hint: 'Wymagane.',
    unitIds: ['html_forms_inputs']
  },
  {
    id: 'html-select',
    type: 'code_fill',
    difficulty: 'medium',
    text: 'Stwórz listę rozwijaną.',
    codeSnippet: '<___ name="miasto"><option>Warszawa</option></___>',
    correctAnswer: 'select',
    explanation: 'Tag <select> tworzy kontener dla opcji (<option>).',
    hint: 'Wybierz.',
    unitIds: ['html_forms_select']
  },

  // --- SEMANTICS & MEDIA ---
  {
    id: 'html-tf-article',
    type: 'true_false',
    difficulty: 'medium',
    text: 'Czy znacznik <article> powinien zawierać niezależną treść, która ma sens sama w sobie?',
    correctAnswer: 'true',
    explanation: 'Tak, <article> służy do treści, które mogą być dystrybuowane niezależnie (np. post na blogu, news).',
    unitIds: ['html_semantic']
  },
  {
    id: 'html-full-video',
    type: 'code_fill',
    difficulty: 'hard',
    text: 'Napisz tag otwierający wideo z pliku "film.mp4" i dodaj kontrolki.',
    correctAnswer: '<video src="film.mp4" controls>',
    validAlternatives: ['<video controls src="film.mp4">'],
    explanation: 'Pamiętaj o atrybucie controls, aby użytkownik mógł włączyć film.',
    hint: '<video src=... controls>',
    unitIds: ['html_media']
  }
];
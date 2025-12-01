import { Question } from '../types';

export const QUESTIONS_CSS: Question[] = [
  // --- SELECTORS ---
  {
    id: 'css-sel-id',
    type: 'code_fill',
    difficulty: 'easy',
    text: 'Wybierz element o id "naglowek".',
    codeSnippet: '___naglowek { color: red; }',
    correctAnswer: '#',
    explanation: 'W CSS symbol # (hash) oznacza selektor ID.',
    hint: 'Hash.',
    unitIds: ['css_selectors']
  },
  {
    id: 'css-tf-class-dot',
    type: 'true_false',
    difficulty: 'easy',
    text: 'Czy selektor klasy zaczyna się od kropki (.)?',
    correctAnswer: 'true',
    explanation: 'Tak, np. .moja-klasa { ... }',
    unitIds: ['css_selectors']
  },
  {
    id: 'css-sel-direct-child-hard',
    type: 'code_fill',
    difficulty: 'hard',
    text: 'Uzupełnij selektor, aby stylizować tylko te akapity <p>, które są BEZPOŚREDNIMI dziećmi elementu o klasie .article (nie wnuki).',
    codeSnippet: '.article ___ p { font-size: 1.2rem; }',
    correctAnswer: '>',
    explanation: 'Selektor ">" (dziecko) wybiera tylko elementy będące bezpośrednio wewnątrz rodzica, ignorując głębiej zagnieżdżone elementy (wnuki).',
    hint: 'Znak większości.',
    unitIds: ['css_selectors']
  },

  // --- COLORS & BACKGROUND ---
  {
    id: 'css-full-bg-color',
    type: 'code_fill',
    difficulty: 'hard',
    text: 'Napisz właściwość ustawiającą kolor tła na czarny.',
    correctAnswer: 'background-color: black;',
    validAlternatives: ['background: black;', 'background-color: #000;', 'background: #000000;'],
    explanation: 'Pełna składnia to background-color: value;',
    hint: 'background-color...',
    unitIds: ['css_colors']
  },

  // --- BOX MODEL ---
  {
    id: 'css-padding',
    type: 'code_fill',
    difficulty: 'easy',
    text: 'Ustaw margines wewnętrzny na 20px z każdej strony.',
    codeSnippet: '___: 20px;',
    correctAnswer: 'padding',
    explanation: 'Padding to odstęp między treścią a obramowaniem.',
    hint: 'Margines wewnętrzny.',
    unitIds: ['css_boxmodel']
  },
  {
    id: 'css-tf-margin-collapse',
    type: 'true_false',
    difficulty: 'hard',
    text: 'Czy marginesy pionowe sąsiednich elementów mogą się na siebie nakładać (margin collapsing)?',
    correctAnswer: 'true',
    explanation: 'Tak, w CSS pionowe marginesy często się "zapadają" - brana jest pod uwagę tylko większa wartość.',
    unitIds: ['css_boxmodel']
  },

  // --- LAYOUT & POS ---
  {
    id: 'css-flex-justify',
    type: 'code_fill',
    difficulty: 'medium',
    text: 'We Flexboxie: wyrównaj elementy w poziomie do środka.',
    codeSnippet: 'justify-content: ___;',
    correctAnswer: 'center',
    explanation: 'justify-content zarządza osią główną (domyślnie poziomą).',
    hint: 'Centrum.',
    unitIds: ['css_layout']
  },
  {
    id: 'css-full-display-flex',
    type: 'code_fill',
    difficulty: 'hard',
    text: 'Napisz kod, który zamienia kontener w elastyczne pudełko (Flexbox).',
    correctAnswer: 'display: flex;',
    explanation: 'To kluczowa komenda aktywująca Flexbox.',
    unitIds: ['css_layout']
  },
  {
    id: 'css-pos-absolute',
    type: 'code_fill',
    difficulty: 'hard',
    text: 'Ustaw pozycjonowanie absolutne.',
    codeSnippet: 'position: ___;',
    correctAnswer: 'absolute',
    explanation: 'Position absolute wyjmuje element z normalnego przepływu.',
    hint: 'Absolutne.',
    unitIds: ['css_pos']
  },
  
  // New HARD Questions based on user input
  {
    id: 'css-pos-center-hard',
    type: 'code_fill',
    difficulty: 'hard',
    text: 'Uzupełnij kod, aby element .modal był wyśrodkowany względem rodzica .container (position: relative).',
    codeSnippet: '.modal { position: ___; top: 50%; left: 50%; transform: translate(-50%, -50%); }',
    correctAnswer: 'absolute',
    explanation: 'Aby wypozycjonować element względem rodzica (relative), dziecko musi mieć position: absolute.',
    hint: 'Absolutne.',
    unitIds: ['css_pos']
  },
  {
    id: 'css-zindex-hard',
    type: 'code_fill',
    difficulty: 'hard',
    text: 'Uzupełnij kod, aby element znajdował się NAD innymi elementami (najwyższa warstwa).',
    codeSnippet: '.modal { position: absolute; ___: 100; }',
    correctAnswer: 'z-index',
    explanation: 'Właściwość z-index określa kolejność elementów na osi Z (głębokość). Wyższa wartość = element wyżej.',
    unitIds: ['css_pos']
  },
  {
    id: 'css-flex-justify-between-hard',
    type: 'choice',
    difficulty: 'hard',
    text: 'Chcesz, aby elementy listy w menu były rozłożone równomiernie na całej szerokości paska, z maksymalnymi odstępami między nimi. Jakiej właściwości użyjesz?',
    codeSnippet: 'nav ul { display: flex; ___: space-between; }',
    options: ['align-items', 'justify-content', 'flex-direction', 'align-content'],
    correctAnswer: 'justify-content',
    explanation: "'justify-content' zarządza rozmieszczeniem elementów wzdłuż głównej osi. 'space-between' rozpycha pierwszy i ostatni element do krawędzi.",
    unitIds: ['css_layout']
  },
  {
    id: 'css-rwd-media-hard',
    type: 'choice',
    difficulty: 'hard',
    text: 'Jak zmieni się układ elementów na urządzeniach mobilnych (< 600px) w poniższym kodzie?',
    codeSnippet: '.box { flex-direction: row; }\n@media (max-width: 600px) {\n .box { flex-direction: column; }\n}',
    options: [
      "Będą obok siebie (poziomo).",
      "Ułożą się pionowo (jeden pod drugim).",
      "Znikną.",
      "Zmienią kolor na domyślny."
    ],
    correctAnswer: 'Ułożą się pionowo (jeden pod drugim).',
    explanation: 'Media query nadpisuje kierunek flex na column (kolumna) dla ekranów węższych niż 600px.',
    unitIds: ['css_layout']
  },

  // --- TEXT & FONTS ---
  {
    id: 'css-text-decoration',
    type: 'code_fill',
    difficulty: 'medium',
    text: 'Usuń podkreślenie z linków.',
    codeSnippet: 'text-decoration: ___;',
    correctAnswer: 'none',
    explanation: 'none usuwa dekoracje tekstu.',
    hint: 'Brak.',
    unitIds: ['css_text']
  },

  // --- TABLES ---
  {
    id: 'css-nth-child-hard',
    type: 'code_fill',
    difficulty: 'hard',
    text: 'Napisz selektor (pseudoklasę), aby pokolorować tło tylko PARZYSTYCH wierszy tabeli.',
    codeSnippet: 'tr:___ { background-color: #eee; }',
    correctAnswer: 'nth-child(even)',
    validAlternatives: ['nth-child(2n)'],
    explanation: ':nth-child(even) wybiera co drugi element (parzysty). Przydatne do tworzenia "zebry" w tabelach.',
    hint: 'n-te dziecko (parzyste).',
    unitIds: ['css_tables']
  },
  {
    id: 'css-hover-tr-hard',
    type: 'code_fill',
    difficulty: 'medium',
    text: 'Zmień tło wiersza po najechaniu myszką.',
    codeSnippet: 'tr:___ { background-color: yellow; }',
    correctAnswer: 'hover',
    explanation: 'Pseudoklasa :hover działa, gdy kursor znajduje się nad elementem.',
    unitIds: ['css_tables', 'css_hover']
  }
];
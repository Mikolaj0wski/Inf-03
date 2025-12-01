import { Category, Unit, CategoryId, ExamFile } from './types';

export const CATEGORIES: Category[] = [
  {
    id: 'html',
    name: 'HTML5',
    color: 'bg-orange-500',
    gradient: 'from-orange-500 to-red-500',
    icon: '🦴',
    description: 'Struktura i Semantyka',
    // Abstract pattern: Orange blobs
    pattern: 'radial-gradient(circle at 10% 20%, rgba(255, 255, 255, 0.2) 0%, transparent 20%), radial-gradient(circle at 90% 80%, rgba(255, 255, 255, 0.2) 0%, transparent 25%)'
  },
  {
    id: 'css',
    name: 'CSS3',
    color: 'bg-blue-500',
    gradient: 'from-blue-400 to-indigo-600',
    icon: '🎨',
    description: 'Style i Responsywność',
    // Abstract pattern: Grid lines
    pattern: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)'
  },
  {
    id: 'js',
    name: 'JavaScript',
    color: 'bg-yellow-500',
    gradient: 'from-yellow-400 to-orange-500',
    icon: '⚡',
    description: 'Frontend i DOM',
    // Abstract pattern: Lightning zig-zags
    pattern: 'repeating-linear-gradient(45deg, rgba(255,255,255,0.1) 0px, rgba(255,255,255,0.1) 10px, transparent 10px, transparent 20px)'
  },
  {
    id: 'php',
    name: 'PHP',
    color: 'bg-indigo-500',
    gradient: 'from-indigo-500 to-purple-600',
    icon: '🐘',
    description: 'Backend i Skrypty',
    // Abstract pattern: Circles
    pattern: 'radial-gradient(circle, rgba(255,255,255,0.15) 2px, transparent 2.5px)'
  },
  {
    id: 'sql',
    name: 'SQL',
    color: 'bg-teal-500',
    gradient: 'from-teal-400 to-emerald-600',
    icon: '🗄️',
    description: 'Bazy Danych (MySQL)',
    // Abstract pattern: Isometric cubes hint
    pattern: 'linear-gradient(30deg, rgba(255,255,255,0.1) 12%, transparent 12.5%, transparent 87%, rgba(255,255,255,0.1) 87.5%, rgba(255,255,255,0.1)), linear-gradient(150deg, rgba(255,255,255,0.1) 12%, transparent 12.5%, transparent 87%, rgba(255,255,255,0.1) 87.5%, rgba(255,255,255,0.1)), linear-gradient(90deg, rgba(255,255,255,0.1) 12%, transparent 12.5%, transparent 87%, rgba(255,255,255,0.1) 87.5%, rgba(255,255,255,0.1))'
  },
];

export const INITIAL_HEARTS = 5;
export const XP_PER_LESSON = 50;

const createUnit = (id: string, title: string, desc: string): Unit => ({
  id, title, description: desc, maxLevels: 3 
});

export const CURRICULUM: Record<CategoryId, Unit[]> = {
  html: [
    createUnit('html_structure', 'Struktura', 'Doctype, Head, Meta, Lang'),
    createUnit('html_text', 'Tekst i Listy', 'Nagłówki, akapity, listy ul/ol'),
    createUnit('html_img', 'Obrazy', 'Tag img, src, alt, wymiary'),
    createUnit('html_links', 'Odnośniki', 'Linki, kotwice, mailto'),
    createUnit('html_tables', 'Tabele', 'Table, tr, td, th, scalanie komórek'),
    createUnit('html_forms_basic', 'Formularze: Podstawy', 'Form, method POST, action'),
    createUnit('html_forms_inputs', 'Formularze: Pola', 'Input text, number, date, radio, checkbox'),
    createUnit('html_forms_select', 'Formularze: Wybór', 'Select, option, datalist'),
    createUnit('html_semantic', 'Semantyka', 'Header, footer, section, article, nav'),
    createUnit('html_media', 'Multimedia', 'Audio i Video, atrybuty controls'),
  ],
  css: [
    createUnit('css_selectors', 'Selektory', 'Klasy, ID, potomne, atrybuty'),
    createUnit('css_colors', 'Kolory i Tło', 'Hex, RGB, background-image'),
    createUnit('css_boxmodel', 'Box Model', 'Margin, Padding, Border'),
    createUnit('css_text', 'Styl Tekstu', 'Font-family, size, align, decoration'),
    createUnit('css_layout', 'Układ Strony', 'Float, Display, Overflow'),
    createUnit('css_pos', 'Pozycjonowanie', 'Absolute, Relative, Fixed, Z-Index'),
    createUnit('css_hover', 'Interakcja', 'Pseudoklasa :hover, kursor'),
    createUnit('css_tables', 'Tabele i Listy', 'Obramowania tabel, styl punktora'),
  ],
  js: [
    createUnit('js_basics', 'Podstawy', 'Zmienne, Alert, Console'),
    createUnit('js_dom_read', 'DOM: Odczyt', 'getElementById, value, innerHTML'),
    createUnit('js_dom_write', 'DOM: Zapis', 'Zmiana treści i stylów'),
    createUnit('js_logic', 'Logika', 'If, Else, Switch, Pętle'),
    createUnit('js_events', 'Zdarzenia', 'OnClick, AddEventListener, MouseOver'),
    createUnit('js_math_date', 'Math i Date', 'Losowanie liczb, Data, Czas'),
    createUnit('js_arrays', 'Tablice i Funkcje', 'Operacje na tablicach, funkcje własne'),
    createUnit('js_forms', 'Walidacja', 'Sprawdzanie haseł, długości tekstu'),
  ],
  php: [
    createUnit('php_connect', 'Baza: Połączenie', 'mysqli_connect, close, error'),
    createUnit('php_query', 'Baza: Zapytania', 'mysqli_query, zmienne w SQL'),
    createUnit('php_fetch', 'Baza: Odczyt', 'mysqli_fetch_array, pętla while, num_rows'),
    createUnit('php_forms', 'Formularze', 'Odbieranie $_POST, isset'),
    createUnit('php_basics', 'Składnia', 'Zmienne, echo, if, pętle'),
    createUnit('php_session', 'Sesje i Cookies', 'session_start, $_SESSION, setcookie'),
    createUnit('php_calc', 'Obliczenia', 'Proste skrypty kalkulacyjne'),
  ],
  sql: [
    createUnit('sql_select', 'Pobieranie Danych', 'SELECT, kolumny, aliasy'),
    createUnit('sql_where', 'Filtrowanie', 'WHERE, AND, OR, LIKE, BETWEEN'),
    createUnit('sql_join', 'Łączenie Tabel', 'INNER JOIN, klucze obce'),
    createUnit('sql_agg', 'Agregacja', 'COUNT, SUM, AVG, GROUP BY'),
    createUnit('sql_mod', 'Modyfikacja', 'INSERT, UPDATE, DELETE'),
    createUnit('sql_ddl', 'Struktura', 'CREATE TABLE, ALTER TABLE, Typy danych'),
  ],
  theory: []
};

export const EXAM_FILES: ExamFile[] = [
  { id: 'e1', title: 'Arkusz SG-01', year: '2024', filename: '/arkusze/inf03-2024-sg01.pdf' },
  { id: 'e2', title: 'Arkusz SG-02', year: '2024', filename: '/arkusze/inf03-2024-sg02.pdf' },
  { id: 'e3', title: 'Arkusz Czerwiec', year: '2023', filename: '/arkusze/inf03-2023-cze.pdf' },
  { id: 'e4', title: 'Arkusz Styczeń', year: '2023', filename: '/arkusze/inf03-2023-sty.pdf' },
  { id: 'e5', title: 'Arkusz Czerwiec', year: '2022', filename: '/arkusze/inf03-2022-cze.pdf' },
  { id: 'e6', title: 'Zadanie Próbne', year: '2025', filename: '/arkusze/inf03-probny-2025.pdf' },
];

export const AUTHORIZED_USERS = [
  { u: 'admin', p: 'inf03master' },
  { u: 'student1', p: 'zaliczone2025' },
  { u: 'klasa5', p: 'technik' },
  { u: 'egzamin', p: 'cke2024' },
  { u: 'user01', p: 'htmlcss' },
  { u: 'user02', p: 'phpsql' },
  { u: 'inf03', p: 'zawodowy' },
  { u: 'tester', p: 'start123' },
  { u: 'gosc', p: 'demo' },
  { u: 'nauczyciel', p: 'belfer' }
];
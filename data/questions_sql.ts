import { Question } from '../types';

export const QUESTIONS_SQL: Question[] = [
  // --- SELECT VARIATIONS ---
  {
    id: 'sql-select-col-1',
    type: 'code_fill',
    difficulty: 'easy',
    text: 'Wybierz tylko kolumnę "nazwisko" z tabeli "uczniowie".',
    codeSnippet: 'SELECT ___ FROM uczniowie;',
    correctAnswer: 'nazwisko',
    explanation: 'Podajemy nazwę kolumny po SELECT.',
    hint: 'Nazwa kolumny.',
    unitIds: ['sql_select']
  },
  {
    id: 'sql-select-col-2',
    type: 'code_fill',
    difficulty: 'easy',
    text: 'Wybierz tylko kolumnę "miasto" z tabeli "adresy".',
    codeSnippet: 'SELECT ___ FROM adresy;',
    correctAnswer: 'miasto',
    explanation: 'Podajemy nazwę kolumny po SELECT.',
    hint: 'Nazwa kolumny.',
    unitIds: ['sql_select']
  },
  {
    id: 'sql-select-col-3',
    type: 'code_fill',
    difficulty: 'easy',
    text: 'Wybierz kolumnę "cena" z tabeli "produkty".',
    codeSnippet: 'SELECT ___ FROM produkty;',
    correctAnswer: 'cena',
    explanation: 'Podajemy nazwę kolumny po SELECT.',
    unitIds: ['sql_select']
  },
  
  {
    id: 'sql-full-select-all-1',
    type: 'code_fill',
    difficulty: 'medium',
    text: 'Napisz zapytanie wybierające WSZYSTKIE kolumny z tabeli "klienci".',
    correctAnswer: 'SELECT * FROM klienci',
    validAlternatives: ['SELECT * FROM klienci;'],
    explanation: 'Gwiazdka (*) oznacza wszystkie kolumny.',
    hint: 'SELECT * ...',
    unitIds: ['sql_select']
  },
  {
    id: 'sql-full-select-all-2',
    type: 'code_fill',
    difficulty: 'medium',
    text: 'Napisz zapytanie wybierające wszystkie dane z tabeli "zamowienia".',
    correctAnswer: 'SELECT * FROM zamowienia',
    validAlternatives: ['SELECT * FROM zamowienia;'],
    explanation: 'Użyj * aby pobrać wszystko.',
    unitIds: ['sql_select']
  },

  // --- WHERE VARIATIONS ---
  {
    id: 'sql-full-where-id-1',
    type: 'code_fill',
    difficulty: 'hard',
    text: 'Napisz zapytanie wybierające imię z tabeli "users" gdzie id wynosi 5.',
    correctAnswer: 'SELECT imie FROM users WHERE id = 5',
    validAlternatives: ['SELECT imie FROM users WHERE id=5;', "SELECT imie FROM users WHERE id = '5'"],
    explanation: 'Pamiętaj o klauzuli WHERE do filtrowania.',
    hint: 'SELECT ... FROM ... WHERE ...',
    unitIds: ['sql_where']
  },
  {
    id: 'sql-full-where-id-2',
    type: 'code_fill',
    difficulty: 'hard',
    text: 'Wybierz "nazwa" z tabeli "towary", gdzie "ilosc" jest równa 0.',
    correctAnswer: 'SELECT nazwa FROM towary WHERE ilosc = 0',
    validAlternatives: ['SELECT nazwa FROM towary WHERE ilosc=0;'],
    explanation: 'Użyj WHERE do warunku.',
    unitIds: ['sql_where']
  },
  {
    id: 'sql-where-like-1',
    type: 'code_fill',
    difficulty: 'medium',
    text: 'Wyszukaj nazwiska kończące się na "ski".',
    codeSnippet: "SELECT * FROM ludzie WHERE nazwisko LIKE '___';",
    correctAnswer: '%ski',
    explanation: 'Znak % zastępuje dowolny ciąg znaków.',
    hint: 'Procent na początku.',
    unitIds: ['sql_where']
  },

  // --- JOIN VARIATIONS ---
  {
    id: 'sql-tf-inner-join',
    type: 'true_false',
    difficulty: 'medium',
    text: 'Czy INNER JOIN zwraca tylko rekordy, które mają dopasowanie w OBU tabelach?',
    correctAnswer: 'true',
    explanation: 'Tak. Jeśli w jednej tabeli nie ma dopasowania, rekord jest pomijany (w przeciwieństwie do LEFT JOIN).',
    unitIds: ['sql_join']
  },
  {
    id: 'sql-join-on-1',
    type: 'code_fill',
    difficulty: 'hard',
    text: 'Połącz tabelę A z B po id.',
    codeSnippet: 'SELECT * FROM A JOIN B ___ A.id = B.a_id;',
    correctAnswer: 'ON',
    explanation: 'Słowo kluczowe ON określa warunek złączenia tabel.',
    hint: 'Na (ON).',
    unitIds: ['sql_join']
  },
  {
    id: 'sql-full-join-simple',
    type: 'code_fill',
    difficulty: 'hard',
    text: 'Napisz zapytanie łączące tabele "uzytkownicy" i "logi" po kolumnie "user_id".',
    correctAnswer: 'SELECT * FROM uzytkownicy JOIN logi ON uzytkownicy.id = logi.user_id',
    validAlternatives: [
        'SELECT * FROM uzytkownicy INNER JOIN logi ON uzytkownicy.id = logi.user_id',
        'SELECT * FROM uzytkownicy JOIN logi ON uzytkownicy.id=logi.user_id'
    ],
    explanation: 'Składnia: JOIN druga_tabela ON warunek.',
    unitIds: ['sql_join']
  },

  // --- MODIFICATION VARIATIONS ---
  {
    id: 'sql-full-delete-1',
    type: 'code_fill',
    difficulty: 'hard',
    text: 'Napisz zapytanie usuwające rekordy z tabeli "logs" starsze niż "2023-01-01" (kolumna data).',
    correctAnswer: 'DELETE FROM logs WHERE data < "2023-01-01"',
    validAlternatives: ["DELETE FROM logs WHERE data < '2023-01-01';", 'DELETE FROM logs WHERE data < "2023-01-01";'],
    explanation: 'DELETE FROM tabela WHERE warunek.',
    hint: 'DELETE FROM ...',
    unitIds: ['sql_mod']
  },
  {
    id: 'sql-full-delete-2',
    type: 'code_fill',
    difficulty: 'hard',
    text: 'Usuń użytkownika o id 100 z tabeli "users".',
    correctAnswer: 'DELETE FROM users WHERE id = 100',
    validAlternatives: ['DELETE FROM users WHERE id=100;'],
    explanation: 'Pamiętaj o WHERE, aby nie usunąć wszystkiego!',
    unitIds: ['sql_mod']
  },
  {
    id: 'sql-update-1',
    type: 'code_fill',
    difficulty: 'medium',
    text: 'Zaktualizuj dane w tabeli.',
    codeSnippet: '___ tabela SET kolumna = 1 WHERE id = 5;',
    correctAnswer: 'UPDATE',
    explanation: 'Komenda UPDATE służy do modyfikacji istniejących rekordów.',
    hint: 'Aktualizuj.',
    unitIds: ['sql_mod']
  },
  {
    id: 'sql-full-insert-1',
    type: 'code_fill',
    difficulty: 'hard',
    text: 'Dodaj do tabeli "uczniowie" (imie) wartość "Adam".',
    correctAnswer: 'INSERT INTO uczniowie (imie) VALUES ("Adam")',
    validAlternatives: ["INSERT INTO uczniowie (imie) VALUES ('Adam');", "INSERT INTO uczniowie(imie) VALUES('Adam')"],
    explanation: 'INSERT INTO tabela (kolumny) VALUES (wartości).',
    unitIds: ['sql_mod']
  }
];
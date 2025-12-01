import { Question } from '../types';

export const QUESTIONS_PHP: Question[] = [
  // --- BASICS VARIATIONS ---
  {
    id: 'php-var-1',
    type: 'code_fill',
    difficulty: 'easy',
    text: 'Zadeklaruj zmienną o nazwie "imie".',
    codeSnippet: '___imie = "Jan";',
    correctAnswer: '$',
    explanation: 'W PHP zmienne zaczynają się od $.',
    hint: 'Dolar.',
    unitIds: ['php_basics']
  },
  {
    id: 'php-var-2',
    type: 'code_fill',
    difficulty: 'easy',
    text: 'Zadeklaruj zmienną o nazwie "licznik" równą 0.',
    codeSnippet: '___licznik = 0;',
    correctAnswer: '$',
    explanation: 'Zawsze używaj $ przed nazwą zmiennej.',
    unitIds: ['php_basics']
  },
  {
    id: 'php-tf-echo-print',
    type: 'true_false',
    difficulty: 'medium',
    text: 'Czy "echo" i "print" robią z grubsza to samo (wyświetlają tekst)?',
    correctAnswer: 'true',
    explanation: 'Tak, obie konstrukcje wysyłają dane do wyjścia. Echo jest nieco szybsze.',
    unitIds: ['php_basics']
  },
  {
    id: 'php-semicolon-error',
    type: 'true_false',
    difficulty: 'easy',
    text: 'Czy brak średnika na końcu linii w PHP spowoduje błąd (Parse error)?',
    correctAnswer: 'true',
    explanation: 'Tak, PHP wymaga średników na końcu instrukcji.',
    unitIds: ['php_basics']
  },

  // --- DATABASE CONNECT VARIATIONS ---
  {
    id: 'php-full-connect-1',
    type: 'code_fill',
    difficulty: 'hard',
    text: 'Napisz kod łączący z bazą danych (mysqli proceduralne). Serwer: "localhost", user: "root", hasło puste, baza: "sklep".',
    correctAnswer: '$conn = mysqli_connect("localhost", "root", "", "sklep");',
    validAlternatives: [
      '$db = mysqli_connect("localhost", "root", "", "sklep");',
      'mysqli_connect("localhost", "root", "", "sklep");',
      "$conn = mysqli_connect('localhost', 'root', '', 'sklep');"
    ],
    explanation: 'Funkcja mysqli_connect przyjmuje 4 parametry w tej kolejności.',
    hint: 'mysqli_connect(...)',
    unitIds: ['php_connect']
  },
  {
    id: 'php-full-connect-2',
    type: 'code_fill',
    difficulty: 'hard',
    text: 'Połącz się z bazą "szkola" jako "admin" z hasłem "123" na "localhost".',
    correctAnswer: '$c = mysqli_connect("localhost", "admin", "123", "szkola");',
    validAlternatives: [
        'mysqli_connect("localhost", "admin", "123", "szkola");',
        "$link = mysqli_connect('localhost', 'admin', '123', 'szkola');"
    ],
    explanation: 'Kolejność: host, user, pass, db.',
    unitIds: ['php_connect']
  },
  {
    id: 'php-full-close-1',
    type: 'code_fill',
    difficulty: 'medium',
    text: 'Zamknij połączenie z bazą ($conn).',
    correctAnswer: 'mysqli_close($conn);',
    explanation: 'Zawsze zamykaj połączenie funkcją mysqli_close.',
    unitIds: ['php_connect']
  },
  {
    id: 'php-full-close-2',
    type: 'code_fill',
    difficulty: 'medium',
    text: 'Zamknij połączenie przypisane do zmiennej $db.',
    correctAnswer: 'mysqli_close($db);',
    explanation: 'Przekaż odpowiednią zmienną połączeniową.',
    unitIds: ['php_connect']
  },

  // --- FORMS VARIATIONS ---
  {
    id: 'php-post-get-secure',
    type: 'true_false',
    difficulty: 'easy',
    text: 'Czy metoda POST jest bezpieczniejsza do przesyłania haseł niż GET?',
    correctAnswer: 'true',
    explanation: 'Tak, GET wysyła dane w URL, co jest widoczne w historii przeglądarki. POST wysyła w ciele żądania.',
    unitIds: ['php_forms']
  },
  {
    id: 'php-isset-check-1',
    type: 'code_fill',
    difficulty: 'medium',
    text: 'Sprawdź, czy formularz został wysłany (czy istnieje pole "wyslij" w POST).',
    codeSnippet: 'if (___($_POST["wyslij"])) { ... }',
    correctAnswer: 'isset',
    explanation: 'Funkcja isset() sprawdza, czy zmienna jest ustawiona i nie jest NULL.',
    unitIds: ['php_forms']
  },
  {
    id: 'php-post-val-1',
    type: 'code_fill',
    difficulty: 'easy',
    text: 'Pobierz wartość pola "login" z tablicy POST.',
    codeSnippet: '$login = $_POST["___"];',
    correctAnswer: 'login',
    explanation: 'Klucz w tablicy odpowiada atrybutowi name w formularzu HTML.',
    unitIds: ['php_forms']
  },
  
  // --- COOKIES & SESSIONS VARIATIONS ---
  {
    id: 'php-full-setcookie-1',
    type: 'code_fill',
    difficulty: 'hard',
    text: 'Ustaw ciasteczko "test" o wartości "1" na godzinę (3600s).',
    correctAnswer: 'setcookie("test", "1", time() + 3600);',
    explanation: 'setcookie(nazwa, wartość, czas_wygasniecia).',
    hint: 'setcookie(...)',
    unitIds: ['php_session']
  },
  {
    id: 'php-session-start',
    type: 'code_fill',
    difficulty: 'medium',
    text: 'Rozpocznij sesję (musi być na początku pliku).',
    codeSnippet: '___();',
    correctAnswer: 'session_start',
    explanation: 'Bez session_start() nie będziesz miał dostępu do $_SESSION.',
    unitIds: ['php_session']
  }
];
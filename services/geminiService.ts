import { GoogleGenAI, Type } from "@google/genai";
import { Question } from "../types";
import { getStaticQuestions } from "./staticGenService";

// Initialize Gemini Client
// The API key must be obtained exclusively from the environment variable process.env.API_KEY.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// CKE Guidelines strictly for INF.03
const CKE_GUIDELINES = `
Jesteś surowym egzaminatorem polskiego egzaminu zawodowego INF.03 (Tworzenie i administrowanie stronami i aplikacjami internetowymi).
Twoim zadaniem jest generowanie pytań technicznych zgodnych w 100% z podstawą programową 2019.

WYTYCZNE TECHNICZNE (CKE):
1. HTML5: Znaczniki semantyczne (header, footer, nav, article, section), formularze, tabele, multimedia.
2. CSS3: Selektory, Box Model, Flexbox, Pozycjonowanie, RWD (@media), formatowanie tekstu.
3. JavaScript: Czysty "Vanilla JS". DOM API (getElementById, querySelector, innerHTML, style), Zdarzenia (addEventListener), Walidacja formularzy. ŻADNYCH frameworków (React, Vue, jQuery).
4. PHP: Wersja 7.4/8.0. Styl proceduralny 'mysqli_' (wymagany na egzaminie) LUB prosty obiektowy 'new mysqli'. NIE używaj PDO, chyba że zaznaczono. Obsługa $_POST, $_GET, $_SESSION, setcookie, pętle, tablice.
5. SQL: Dialekt MariaDB/MySQL. SELECT, INSERT, UPDATE, DELETE, JOIN (INNER), WHERE, LIKE, funkcje agregujące (COUNT, AVG). Składnia musi być poprawna.

ZASADY PYTAŃ:
- Pytania muszą być konkretne, techniczne i sprawdzać umiejętność pisania kodu lub rozumienia składni.
- Unikaj pytań teoretycznych typu "Co to jest HTML?". Zamiast tego: "Który znacznik służy do...".
- W pytaniach typu 'code_fill' (uzupełnij kod), luka musi dotyczyć kluczowego słowa (np. nazwy funkcji, atrybutu).
- Wytłumaczenie (explanation) musi być edukacyjne i krótkie.
`;

const RESPONSE_SCHEMA = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      id: { type: Type.STRING },
      type: { type: Type.STRING, enum: ["choice", "code_fill", "true_false"] },
      difficulty: { type: Type.STRING, enum: ["easy", "medium", "hard"] },
      text: { type: Type.STRING },
      codeSnippet: { type: Type.STRING, nullable: true },
      options: { 
        type: Type.ARRAY, 
        items: { type: Type.STRING },
        nullable: true
      },
      correctAnswer: { type: Type.STRING },
      validAlternatives: { 
        type: Type.ARRAY, 
        items: { type: Type.STRING },
        nullable: true
      },
      explanation: { type: Type.STRING },
      hint: { type: Type.STRING, nullable: true },
      unitIds: { 
        type: Type.ARRAY, 
        items: { type: Type.STRING } 
      }
    },
    required: ["id", "type", "difficulty", "text", "correctAnswer", "explanation", "unitIds"]
  }
};

export const generateQuestionsWithAI = async (
  unitId: string, 
  count: number = 5,
  difficultyLevel: number = 1
): Promise<Question[]> => {
  const category = unitId.split('_')[0]; // html, css, etc.
  
  // Map internal difficulty level (1-3) to prompts
  const diffMap = ["easy", "medium", "hard"];
  const targetDifficulty = diffMap[Math.min(difficultyLevel - 1, 2)];

  const prompt = `
    Wygeneruj ${count} unikalnych pytań do egzaminu INF.03.
    Kategoria: ${category.toUpperCase()}.
    Temat szczegółowy (Unit ID): ${unitId}.
    Poziom trudności: ${targetDifficulty}.
    
    Typy pytań:
    - Zmieszaj typy: 'choice' (wybór A/B/C/D), 'code_fill' (wpisz kod), 'true_false'.
    - Dla poziomu 'hard' preferuj 'code_fill' (pisanie kodu).
    
    Wymagam formatu JSON zgodnego ze schematem.
    Pytania nie mogą się powtarzać.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: CKE_GUIDELINES,
        responseMimeType: "application/json",
        responseSchema: RESPONSE_SCHEMA,
        temperature: 0.7, // Creativity balanced with accuracy
      }
    });

    const responseText = response.text;
    
    if (!responseText) throw new Error("Empty response from AI");

    const questions = JSON.parse(responseText) as Question[];
    
    // Post-processing to ensure IDs are unique-ish
    return questions.map((q, idx) => ({
      ...q,
      id: `ai_${unitId}_${Date.now()}_${idx}`,
      unitIds: [unitId] // Ensure strict unit association
    }));

  } catch (error) {
    console.error("Gemini Generation Error:", error);
    // Silent fallback to static DB on error
    return getStaticQuestions(unitId, count);
  }
};
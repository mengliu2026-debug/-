export interface Word {
  id: string;
  term: string;
  definition?: string;
  examples?: string[];
  synonyms?: string[];
  proficiency: number; // 0 to 100
  lastReviewed?: string;
  category?: string;
}

export interface QuizQuestion {
  wordId: string;
  question: string;
  options: string[];
  correctAnswer: string;
  type: 'definition' | 'example' | 'synonym';
}

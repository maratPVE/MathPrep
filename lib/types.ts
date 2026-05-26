export interface FormulaBlock {
  label: string;
  latex: string;
  note?: string;
}

export interface Example {
  title: string;
  statement: string;
  solution: string;
  latex?: string;
}

export interface FicheSection {
  title: string;
  content: string;
  formulas?: FormulaBlock[];
  examples?: Example[];
  keyPoints?: string[];
}

export interface Fiche {
  slug: string;
  title: string;
  chapter: string;
  difficulty: 'facile' | 'moyen' | 'difficile';
  description: string;
  duration: number; // minutes de lecture estimées
  sections: FicheSection[];
  tags: string[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  latex?: string;
  options: string[];
  correct: number;
  explanation: string;
  explanationLatex?: string;
}

export interface Quiz {
  slug: string;
  title: string;
  chapter: string;
  difficulty: 'facile' | 'moyen' | 'difficile';
  duration: number; // minutes
  description: string;
  questions: QuizQuestion[];
}

export interface QuizResult {
  quizSlug: string;
  quizTitle: string;
  chapter: string;
  score: number;
  total: number;
  date: string;
}

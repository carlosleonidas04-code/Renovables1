export interface SyllabusBlock {
  id: string;
  title: string;
  detail: string;
  outcomes: string[];
}

export interface WorkedProblem {
  id: string;
  title: string;
  given: string;
  steps: string[];
  result: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  why: string;
}

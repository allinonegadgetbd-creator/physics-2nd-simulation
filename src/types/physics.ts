export type Language = 'en' | 'bn';
export type ThemeMode = 'dark' | 'light';

export type SimulationId =
  | 'sim-01'
  | 'sim-02'
  | 'sim-03'
  | 'sim-04'
  | 'sim-05'
  | 'sim-06'
  | 'sim-07'
  | 'sim-08'
  | 'sim-09'
  | 'sim-10'
  | 'sim-11'
  | 'sim-12'
  | 'sim-13'
  | 'sim-14'
  | 'sim-15'
  | 'sim-16'
  | 'sim-17';

export type ChapterId =
  | 'thermodynamics'
  | 'electrostatics'
  | 'current-electricity'
  | 'magnetism'
  | 'induction-ac'
  | 'geometric-optics'
  | 'wave-optics'
  | 'relativity'
  | 'quantum'
  | 'atomic-nuclear'
  | 'semiconductor'
  | 'astrophysics';

export interface BilingualText {
  en: string;
  bn: string;
}

export interface ChapterInfo {
  id: ChapterId;
  order: number;
  pdfSection: string;
  title: BilingualText;
  description: BilingualText;
  concepts: BilingualText[];
  simulationIds: SimulationId[];
}

export interface FormulaVariable {
  symbol: string;
  name: BilingualText;
  unit: string;
}

export interface FormulaItem {
  id: string;
  chapterId: ChapterId;
  simulationId: SimulationId;
  name: BilingualText;
  expression: string;
  variables: FormulaVariable[];
  meaning: BilingualText;
  conditions: BilingualText;
  sourceTag: 'blueprint' | 'recommended';
}

export interface QuizQuestion {
  id: string;
  question: BilingualText;
  options: BilingualText[];
  correctIndex: number;
  explanation: BilingualText;
  conditionNote?: BilingualText;
}

export interface SimulationStepGuide {
  stepNumber: number;
  title: BilingualText;
  body: BilingualText;
}

export interface SimulationMeta {
  id: SimulationId;
  number: number;
  chapterId: ChapterId;
  title: BilingualText;
  subtitle: BilingualText;
  blueprintCoverage: 'full' | 'partial' | 'conditional' | 'conceptual';
  objectives: BilingualText[];
  assumptions: BilingualText[];
  recommendedAdditions: BilingualText[];
  variablesClarification?: BilingualText;
  realWorldExample: BilingualText;
  workedExample: {
    problem: BilingualText;
    steps: BilingualText;
    answer: string;
  };
  learningSteps: SimulationStepGuide[];
  quiz: QuizQuestion[];
  relatedSimulationIds: SimulationId[];
}

export interface UserPreferences {
  theme: ThemeMode;
  language: Language;
  soundEnabled: boolean;
  beginnerHints: boolean;
}

export interface UserProgress {
  completedSimulations: SimulationId[];
  bookmarkedSimulations: SimulationId[];
  completedConcepts: string[];
  recentSimulations: SimulationId[];
  lastChapterId: ChapterId | null;
  quizAnswers: Record<string, { selectedIndex: number; correct: boolean }>;
}

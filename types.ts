export enum Section {
  VideoIntro,
  MainMenu,
  Breathe,
  StudyLevel,
  Study,
  StudyHistory,
  GameMenu,
  Basketball,
  MultiBall,
  MemoryGame,
  Customization,
  Presentation,
}

export type StudyLevel = 'Fundamental' | 'Médio' | 'Superior' | 'Avançado';

export interface StudyMaterialSection {
  heading: string;
  content: string;
}

export interface StudyLink {
  text: string;
  url: string;
}

export interface StudyMaterial {
  title: string;
  sections: StudyMaterialSection[];
  links: StudyLink[];
}

export interface QuizQuestion {
  question: string;
  options: string[];
  answer: string;
  explanation: string;
}

export interface GeneratedStudyData {
  studyMaterial: StudyMaterial;
  quizQuestions: QuizQuestion[];
}

export interface HistoryEntry {
  topic: string;
  level: StudyLevel;
  date: string;
}

// Theming
export type ThemeMode = 'light' | 'dark';

export interface Palette {
  primary: string;
  secondary: string;
  accent: string;
  success: string;
  danger: string;
  neutral: string;
  textPrimary: string;
  textSecondary: string;
  textOnPrimary: string;
  cardBg: string;
  cardBgOpacity: number;
  game1: string;
  game2: string;
}

export interface ThemeOption {
  id: string;
  name: string;
  imageUrl: string;
  palette: Palette;
  darkPalette?: Palette;
}
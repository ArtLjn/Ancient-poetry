export interface Poem {
  id: string;
  title: string;
  author: string;
  dynasty: string;
  content: string[];
  createdAt: number;
  isFavorite?: boolean;
}

export interface LearningProgress {
  totalLearned: number;
  totalReadAloud: number;
  streakDays: number;
  lastLearnedDate: string;
}

export interface SpeechState {
  isPlaying: boolean;
  currentIndex: number;
  currentCharIndex: number;
  rate: number;
}

export type SpeechRate = 'slow' | 'normal' | 'fast';

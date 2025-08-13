export interface Note {
  name: string;
  color: string;
}

export interface FretPosition {
  string: number;
  fret: number;
  note: string;
}

export interface GameState {
  mode: 'exploration' | 'quiz';
  currentNote: string;
  score: number;
  attempts: number;
  level: 'easy' | 'medium' | 'hard';
  showAllNotes: boolean;
}
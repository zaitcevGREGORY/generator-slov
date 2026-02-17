export interface GeneratedWord {
  id: string;
  word: string;
  length: number;
  createdAt: Date;
  userId?: string;
  isFavorite?: boolean;
}

export interface GenerationSettings {
  minLength: number;
  maxLength: number;
  count: number;
  allowClosedSyllables: boolean;
}

export interface WordHistory {
  id: string;
  words: GeneratedWord[];
  settings: GenerationSettings;
  createdAt: Date;
  userId?: string;
}

export interface User {
  id: string;
  email: string;
  createdAt: Date;
}
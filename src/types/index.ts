export interface WordGenerationSettings {
  minLength: number;
  maxLength: number;
 count: number;
}

export interface GeneratedWord {
  id: string;
  word: string;
  timestamp: Date;
  settings: WordGenerationSettings;
}

export interface WordHistory {
  id: string;
  userId?: string;
  words: GeneratedWord[];
  createdAt: Date;
  updatedAt: Date;
}
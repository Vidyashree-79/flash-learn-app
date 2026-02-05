export interface FlashcardData {
  id: string;
  question: string;
  explanation: string;
  tip: string;
  realLifeExample: string;
  visualPrompt: string;
  imageUrl?: string;
}

export enum GenerationState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

export interface GeneratorConfig {
  topic: string;
  gradeLevel: string;
  includeImages: boolean;
}

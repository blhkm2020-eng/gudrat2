
export type Sender = 'user' | 'ai';

export interface Message {
  id: string;
  text: string;
  sender: Sender;
}

export type Language = 'en' | 'ar';

export interface MindMapNodeData {
  name: string;
  description?: string;
  example?: string;
  question?: string;
  answer?: string;
  children?: MindMapNodeData[];
}

export interface Player {
  name: string;
  score: number;
}

export type QuizType = 'verbal' | 'quantitative';

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
  userAnswer?: number | null; // Track what the user answered (if any)
}

export interface RuleItem {
  id?: string;
  icon: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  contentAr: string;
  contentEn: string;
  isCustom?: boolean;
}

export interface ReminderData {
  questions: QuizQuestion[];
  rules: RuleItem[];
}

export type LessonView = "today" | "words" | "article" | "dictation";
export type SpeechRate = 0.75 | 0.9 | 1 | 1.15;

export interface WordEntry {
  word: string;
  phonetic: string;
  pos: string;
  meaning: string;
  example: string;
  exampleZh: string;
}

export interface ArticleSentence {
  en: string;
  zh: string;
}

export interface ArticleContent {
  title: string;
  sentences: ArticleSentence[];
  fullTranslation: string;
}

export interface Lesson {
  _id?: string;
  lessonId: string;
  date: string;
  title: string;
  theme: string;
  difficulty: string;
  estimatedMinutes: number;
  words: WordEntry[];
  article: ArticleContent;
  published: boolean;
}

export interface LessonProgress {
  viewedWords: number[];
  listenedSentences: number[];
  shadowedSentences: number[];
  dictationOrder: number[];
  dictationCompleted: boolean;
  dictationCorrect: number;
}

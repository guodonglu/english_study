import type { LessonProgress } from "../types";

const progressKey = (lessonId: string) => `wordloom:progress:${lessonId}`;

export const createInitialProgress = (wordCount: number, sentenceCount: number): LessonProgress => ({
  viewedWords: [],
  listenedSentences: [],
  shadowedSentences: [],
  dictationOrder: shuffle(Array.from({ length: wordCount }, (_, index) => index)),
  dictationCompleted: false,
  dictationCorrect: 0,
});

export function loadProgress(lessonId: string, wordCount: number, sentenceCount: number): LessonProgress {
  const fallback = createInitialProgress(wordCount, sentenceCount);
  const saved = window.localStorage.getItem(progressKey(lessonId));
  if (!saved) return fallback;

  try {
    const parsed: unknown = JSON.parse(saved);
    if (!isProgress(parsed, wordCount, sentenceCount)) return fallback;
    return parsed;
  } catch {
    return fallback;
  }
}

export function saveProgress(lessonId: string, progress: LessonProgress): void {
  window.localStorage.setItem(progressKey(lessonId), JSON.stringify(progress));
}

export function shuffle(values: number[]): number[] {
  const result = [...values];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const target = Math.floor(Math.random() * (index + 1));
    [result[index], result[target]] = [result[target], result[index]];
  }
  return result;
}

function isProgress(value: unknown, wordCount: number, sentenceCount: number): value is LessonProgress {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Record<string, unknown>;
  return (
    Array.isArray(candidate.viewedWords) &&
    candidate.viewedWords.every((item) => typeof item === "number" && item < wordCount) &&
    Array.isArray(candidate.listenedSentences) &&
    candidate.listenedSentences.every((item) => typeof item === "number" && item < sentenceCount) &&
    Array.isArray(candidate.shadowedSentences) &&
    candidate.shadowedSentences.every((item) => typeof item === "number" && item < sentenceCount) &&
    Array.isArray(candidate.dictationOrder) &&
    candidate.dictationOrder.length === wordCount &&
    typeof candidate.dictationCompleted === "boolean" &&
    typeof candidate.dictationCorrect === "number"
  );
}

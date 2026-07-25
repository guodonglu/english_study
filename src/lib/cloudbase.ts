import cloudbase from "@cloudbase/js-sdk";
import { fallbackLesson } from "../data/lesson";
import type { Lesson } from "../types";

const environmentId = import.meta.env.VITE_CLOUDBASE_ENV_ID || "tetsenv-d7g1s7lox7b24e463";
const app = cloudbase.init({ env: environmentId });
const auth = app.auth;
const database = app.database();

let anonymousSessionPromise: Promise<void> | undefined;

async function ensureAnonymousSession(): Promise<void> {
  if (!anonymousSessionPromise) {
    anonymousSessionPromise = (async () => {
      let hasSession = false;
      try {
        const sessionResult = await auth.getSession();
        if (sessionResult.error && !isMissingCredentialsError(sessionResult.error)) {
          throw sessionResult.error;
        }
        hasSession = Boolean(sessionResult.data?.session);
      } catch (error) {
        if (!isMissingCredentialsError(error)) throw error;
      }
      if (hasSession) return;

      const signInResult = await auth.signInAnonymously();
      if (signInResult.error) throw signInResult.error;
    })().catch((error) => {
      anonymousSessionPromise = undefined;
      throw error;
    });
  }

  return anonymousSessionPromise;
}

function isMissingCredentialsError(error: unknown): boolean {
  const values: unknown[] = [error];
  if (error instanceof Error) values.push(error.message);
  if (error && typeof error === "object") {
    const candidate = error as Record<string, unknown>;
    values.push(candidate.message, candidate.error, candidate.error_description);
  }
  return values.some((value) => typeof value === "string" && /credentials\s+not\s+found/i.test(value));
}

export async function loadLessons(): Promise<{ lessons: Lesson[]; source: "cloudbase" | "fallback" }> {
  try {
    await ensureAnonymousSession();
    const result = await database
      .collection("english_lessons")
      .where({ published: true })
      .orderBy("date", "asc")
      .limit(30)
      .get();
    const data: unknown = result.data;
    const records: Lesson[] = Array.isArray(data) ? data.filter(isLesson).sort((left, right) => left.date.localeCompare(right.date)) : [];
    if (records.length > 0) return { lessons: records, source: "cloudbase" };
  } catch (error) {
    console.warn("CloudBase lessons request failed; using bundled lesson.", error);
  }

  return { lessons: [fallbackLesson], source: "fallback" };
}

function isLesson(value: unknown): value is Lesson {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Record<string, unknown>;
  const words = candidate.words;
  const article = candidate.article;
  const articleRecord = article && typeof article === "object" ? article as Record<string, unknown> : null;
  const sentences = articleRecord?.sentences;
  return (
    typeof candidate.lessonId === "string" &&
    typeof candidate.title === "string" &&
    Array.isArray(words) &&
    words.length === 15 &&
    words.every(isWord) &&
    !!articleRecord &&
    Array.isArray(sentences) &&
    sentences.every(isSentence) &&
    typeof articleRecord.fullTranslation === "string"
  );
}

function isWord(value: unknown): boolean {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Record<string, unknown>;
  return ["word", "phonetic", "pos", "meaning", "example", "exampleZh"].every((key) => typeof candidate[key] === "string");
}

function isSentence(value: unknown): boolean {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Record<string, unknown>;
  return typeof candidate.en === "string" && typeof candidate.zh === "string";
}

import cloudbase from "@cloudbase/js-sdk";
import { fallbackLesson } from "../data/lesson";
import type { Lesson } from "../types";

const environmentId = import.meta.env.VITE_CLOUDBASE_ENV_ID || "tetsenv-d7g1s7lox7b24e463";
const app = cloudbase.init({ env: environmentId });
const database = app.database();

export async function loadLesson(): Promise<{ lesson: Lesson; source: "cloudbase" | "fallback" }> {
  try {
    const result = await database
      .collection("english_lessons")
      .where({ published: true })
      .orderBy("date", "desc")
      .limit(1)
      .get();
    const data: unknown = result.data;
    const record: unknown = Array.isArray(data) ? data[0] : undefined;
    if (isLesson(record)) return { lesson: record, source: "cloudbase" };
  } catch (error) {
    console.warn("CloudBase lesson request failed; using bundled lesson.", error);
  }

  return { lesson: fallbackLesson, source: "fallback" };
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

import { useEffect, useState } from "react";
import { AppShell } from "./components/AppShell";
import { fallbackLesson } from "./data/lesson";
import { loadLesson } from "./lib/cloudbase";
import { loadProgress, saveProgress } from "./lib/progress";
import { ArticleView } from "./views/ArticleView";
import { DictationView } from "./views/DictationView";
import { TodayView } from "./views/TodayView";
import { WordsView } from "./views/WordsView";
import type { Lesson, LessonProgress, LessonView } from "./types";

export default function App() {
  const [lesson, setLesson] = useState<Lesson>(fallbackLesson);
  const [source, setSource] = useState<"cloudbase" | "fallback">("fallback");
  const [progress, setProgress] = useState<LessonProgress>(() => loadProgress(fallbackLesson.lessonId, fallbackLesson.words.length, fallbackLesson.article.sentences.length));
  const [view, setView] = useState<LessonView>("today");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    loadLesson().then((result) => {
      if (!active) return;
      setLesson(result.lesson);
      setSource(result.source);
      setProgress(loadProgress(result.lesson.lessonId, result.lesson.words.length, result.lesson.article.sentences.length));
      setLoading(false);
    });
    return () => { active = false; };
  }, []);

  const updateProgress = (nextProgress: LessonProgress) => {
    setProgress(nextProgress);
    saveProgress(lesson.lessonId, nextProgress);
  };

  const content = (() => {
    switch (view) {
      case "words": return <WordsView lesson={lesson} progress={progress} onProgressChange={updateProgress} />;
      case "article": return <ArticleView lesson={lesson} progress={progress} onProgressChange={updateProgress} />;
      case "dictation": return <DictationView lesson={lesson} progress={progress} onProgressChange={updateProgress} />;
      default: return <TodayView lesson={lesson} progress={progress} onNavigate={setView} />;
    }
  })();

  return <AppShell lesson={lesson} progress={progress} view={view} onChangeView={setView} source={source}>{loading ? <LoadingState /> : content}</AppShell>;
}

function LoadingState() {
  return <div className="space-y-6 py-10" aria-live="polite"><div className="h-4 w-28 animate-pulse rounded-full bg-ink/10" /><div className="h-24 max-w-xl animate-pulse rounded-[28px] bg-ink/10" /><div className="grid gap-5 sm:grid-cols-3"><div className="h-48 animate-pulse rounded-[24px] bg-ink/8" /><div className="h-48 animate-pulse rounded-[24px] bg-ink/8" /><div className="h-48 animate-pulse rounded-[24px] bg-ink/8" /></div></div>;
}

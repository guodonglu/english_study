import { useEffect, useState } from "react";
import { AppShell } from "./components/AppShell";
import { fallbackLesson } from "./data/lesson";
import { loadLessons } from "./lib/cloudbase";
import { loadProgress, saveProgress } from "./lib/progress";
import { ArticleView } from "./views/ArticleView";
import { DictationView } from "./views/DictationView";
import { TodayView } from "./views/TodayView";
import { WordsView } from "./views/WordsView";
import type { Lesson, LessonProgress, LessonView, SpeechRate } from "./types";

export default function App() {
  const [lessons, setLessons] = useState<Lesson[]>([fallbackLesson]);
  const [lesson, setLesson] = useState<Lesson>(fallbackLesson);
  const [source, setSource] = useState<"cloudbase" | "fallback">("fallback");
  const [progress, setProgress] = useState<LessonProgress>(() => loadProgress(fallbackLesson.lessonId, fallbackLesson.words.length, fallbackLesson.article.sentences.length));
  const [view, setView] = useState<LessonView>("today");
  const [speechRate, setSpeechRate] = useState<SpeechRate>(0.9);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    loadLessons().then((result) => {
      if (!active) return;
      setLessons(result.lessons);
      const today = new Date().toISOString().slice(0, 10);
      const currentLesson = result.lessons.find((item) => item.date === today)
        ?? result.lessons.filter((item) => item.date <= today).at(-1)
        ?? result.lessons[0]
        ?? fallbackLesson;
      setLesson(currentLesson);
      setSource(result.source);
      setProgress(loadProgress(currentLesson.lessonId, currentLesson.words.length, currentLesson.article.sentences.length));
      setLoading(false);
    });
    return () => { active = false; };
  }, []);

  const updateProgress = (nextProgress: LessonProgress) => {
    setProgress(nextProgress);
    saveProgress(lesson.lessonId, nextProgress);
  };

  const changeLesson = (lessonId: string) => {
    const nextLesson = lessons.find((item) => item.lessonId === lessonId);
    if (!nextLesson) return;
    setLesson(nextLesson);
    setProgress(loadProgress(nextLesson.lessonId, nextLesson.words.length, nextLesson.article.sentences.length));
    setView("today");
  };

  const content = (() => {
    switch (view) {
      case "words": return <WordsView lesson={lesson} progress={progress} speechRate={speechRate} onProgressChange={updateProgress} />;
      case "article": return <ArticleView lesson={lesson} progress={progress} speechRate={speechRate} onProgressChange={updateProgress} />;
      case "dictation": return <DictationView lesson={lesson} progress={progress} onProgressChange={updateProgress} />;
      default: return <TodayView lesson={lesson} progress={progress} onNavigate={setView} />;
    }
  })();

  return <AppShell lessons={lessons} lesson={lesson} progress={progress} view={view} speechRate={speechRate} onSpeechRateChange={setSpeechRate} onChangeView={setView} onChangeLesson={changeLesson} source={source}>{loading ? <LoadingState /> : content}</AppShell>;
}

function LoadingState() {
  return <div className="space-y-6 py-10" aria-live="polite"><div className="h-4 w-28 animate-pulse rounded-full bg-ink/10" /><div className="h-24 max-w-xl animate-pulse rounded-[28px] bg-ink/10" /><div className="grid gap-5 sm:grid-cols-3"><div className="h-48 animate-pulse rounded-[24px] bg-ink/8" /><div className="h-48 animate-pulse rounded-[24px] bg-ink/8" /><div className="h-48 animate-pulse rounded-[24px] bg-ink/8" /></div></div>;
}

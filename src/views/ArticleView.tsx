import { BookOpenText, ChevronDown, ChevronUp, Volume2 } from "lucide-react";
import { useState } from "react";
import { AudioButton } from "../components/AudioButton";
import { SectionHeader } from "../components/SectionHeader";
import { speak } from "../lib/speech";
import type { Lesson, LessonProgress, SpeechRate } from "../types";

interface ArticleViewProps {
  lesson: Lesson;
  progress: LessonProgress;
  speechRate: SpeechRate;
  onProgressChange: (progress: LessonProgress) => void;
}

export function ArticleView({ lesson, progress, speechRate, onProgressChange }: ArticleViewProps) {
  const [showFullTranslation, setShowFullTranslation] = useState(false);
  const [showLineTranslations, setShowLineTranslations] = useState(true);
  const [activeSentence, setActiveSentence] = useState(0);

  const markSentence = (index: number) => {
    const listenedSentences = progress.listenedSentences.includes(index)
      ? progress.listenedSentences
      : [...progress.listenedSentences, index];
    const shadowedSentences = progress.shadowedSentences.includes(index)
      ? progress.shadowedSentences
      : [...progress.shadowedSentences, index];
    if (listenedSentences === progress.listenedSentences && shadowedSentences === progress.shadowedSentences) return;
    onProgressChange({ ...progress, listenedSentences, shadowedSentences });
  };

  const readSentence = (index: number) => {
    const target = lesson.article.sentences[index];
    setActiveSentence(index);
    markSentence(index);
    speak(target.en, { rate: speechRate });
  };

  const selectSentence = (index: number) => setActiveSentence(index);

  return (
    <div className="animate-page-in space-y-6 sm:space-y-8">
      <SectionHeader
        eyebrow="Chapter 01 / Reading"
        title="语境阅读"
        description="点击句子即可朗读，跟着声音读一遍，再用逐句翻译确认意思。"
        action={<span className="counter-pill"><BookOpenText size={15} /> {progress.listenedSentences.length} / {lesson.article.sentences.length} 句已读</span>}
      />

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
        <article className="article-paper">
          <div className="flex flex-col gap-5 border-b border-ink/10 pb-7 sm:flex-row sm:items-start sm:justify-between">
            <div><p className="section-kicker">A short story</p><h2 className="mt-3 max-w-2xl font-display text-4xl leading-[0.95] tracking-[-0.045em] sm:text-6xl">{lesson.article.title}</h2></div>
            <div className="article-stamp">READ<br />ALOUD</div>
          </div>
          <div className="reading-hint"><Volume2 size={15} /><span>默认适中语速 · 点击句子或“跟读”按钮开始朗读</span></div>
          <div className="mt-5 space-y-2">
            {lesson.article.sentences.map((item, index) => {
              const isActive = activeSentence === index;
              const isListened = progress.listenedSentences.includes(index);
              return (
                <div key={item.en} className={`sentence-row ${isActive ? "sentence-row-active" : ""}`}>
                  <button type="button" onClick={() => readSentence(index)} className="sentence-main" aria-label={`朗读第 ${index + 1} 句`}>
                    <span className="sentence-number">{String(index + 1).padStart(2, "0")}</span>
                    <span className="flex-1 text-left"><span className="block text-[15px] leading-relaxed text-ink sm:text-base">{item.en}</span>{showLineTranslations && <span className="mt-1 block text-xs leading-relaxed text-ink/45">{item.zh}</span>}</span>
                  </button>
                  <div className="sentence-actions">
                    {isListened && <span className="h-1.5 w-1.5 rounded-full bg-sage" aria-label="已朗读" />}
                    <AudioButton text={item.en} label="跟读" rate={speechRate} className="sentence-audio-button" onPlayed={() => { setActiveSentence(index); markSentence(index); }} />
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-8 flex flex-col gap-3 border-t border-ink/10 pt-5 sm:flex-row sm:items-center sm:justify-between"><button type="button" onClick={() => setShowLineTranslations((value) => !value)} className="ghost-button"><BookOpenText size={15} /> {showLineTranslations ? "隐藏逐句翻译" : "显示逐句翻译"}</button><span className="text-xs text-ink/40">逐句朗读后，右侧可查看整篇翻译</span></div>
        </article>

        <aside className="space-y-5">
          <div className="translation-panel">
            <button type="button" onClick={() => setShowFullTranslation((value) => !value)} className="flex w-full items-center justify-between text-left"><span><span className="section-kicker">Full translation</span><span className="mt-2 block font-display text-2xl">整篇翻译</span></span>{showFullTranslation ? <ChevronUp size={18} /> : <ChevronDown size={18} />}</button>
            {showFullTranslation && <p className="animate-rise mt-5 border-t border-ink/10 pt-5 text-sm leading-8 text-ink/60">{lesson.article.fullTranslation}</p>}
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-ink/10 bg-white/40 px-4 py-3"><button type="button" className="icon-button" onClick={() => selectSentence(Math.max(0, activeSentence - 1))} disabled={activeSentence === 0} aria-label="上一句"><ChevronUp size={16} /></button><span className="font-mono text-[10px] font-bold tracking-[0.16em] text-ink/40">{String(activeSentence + 1).padStart(2, "0")} / {String(lesson.article.sentences.length).padStart(2, "0")}</span><button type="button" className="icon-button" onClick={() => selectSentence(Math.min(lesson.article.sentences.length - 1, activeSentence + 1))} disabled={activeSentence === lesson.article.sentences.length - 1} aria-label="下一句"><ChevronDown size={16} /></button></div>
        </aside>
      </div>
    </div>
  );
}

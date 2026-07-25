import { BookOpenText, ChevronDown, ChevronUp, Mic, Pause, Play, RotateCcw, Sparkles } from "lucide-react";
import { useState } from "react";
import { AudioButton } from "../components/AudioButton";
import { SectionHeader } from "../components/SectionHeader";
import { useVoiceRecorder } from "../hooks/useVoiceRecorder";
import { speak } from "../lib/speech";
import type { Lesson, LessonProgress } from "../types";

interface ArticleViewProps {
  lesson: Lesson;
  progress: LessonProgress;
  onProgressChange: (progress: LessonProgress) => void;
}

export function ArticleView({ lesson, progress, onProgressChange }: ArticleViewProps) {
  const [showFullTranslation, setShowFullTranslation] = useState(false);
  const [showLineTranslations, setShowLineTranslations] = useState(true);
  const [activeSentence, setActiveSentence] = useState(0);
  const [shadowStatus, setShadowStatus] = useState<"idle" | "reading" | "recording" | "ready">("idle");
  const recorder = useVoiceRecorder();
  const sentence = lesson.article.sentences[activeSentence];

  const markListened = (index: number) => {
    if (progress.listenedSentences.includes(index)) return;
    onProgressChange({ ...progress, listenedSentences: [...progress.listenedSentences, index] });
  };

  const startShadowing = () => {
    setShadowStatus("reading");
    speak(sentence.en, {
      rate: 0.86,
      onEnd: async () => {
        const started = await recorder.startRecording();
        setShadowStatus(started ? "recording" : "idle");
      },
      onError: () => setShadowStatus("idle"),
    });
    markListened(activeSentence);
  };

  const stopShadowing = () => {
    recorder.stopRecording();
    setShadowStatus("ready");
    if (!progress.shadowedSentences.includes(activeSentence)) {
      onProgressChange({ ...progress, shadowedSentences: [...progress.shadowedSentences, activeSentence] });
    }
  };

  const selectSentence = (index: number) => {
    setActiveSentence(index);
    markListened(index);
  };

  return (
    <div className="animate-page-in space-y-9">
      <SectionHeader eyebrow="Chapter 01 / Reading" title="语境阅读" description="先听一句，再读一句。把词汇放入语境，记忆会更有方向。" action={<span className="counter-pill"><BookOpenText size={15} /> {progress.listenedSentences.length} / {lesson.article.sentences.length} 句已听</span>} />

      <div className="grid gap-7 xl:grid-cols-[minmax(0,1fr)_320px]">
        <article className="article-paper">
          <div className="flex flex-col gap-5 border-b border-ink/10 pb-7 sm:flex-row sm:items-start sm:justify-between">
            <div><p className="section-kicker">A short story</p><h2 className="mt-3 max-w-2xl font-display text-4xl leading-[0.95] tracking-[-0.045em] sm:text-6xl">{lesson.article.title}</h2></div>
            <div className="article-stamp">READ<br />ALOUD</div>
          </div>
          <div className="mt-8 space-y-2">
            {lesson.article.sentences.map((item, index) => {
              const isActive = activeSentence === index;
              const isListened = progress.listenedSentences.includes(index);
              return (
                <button type="button" key={item.en} onClick={() => selectSentence(index)} className={`sentence-row ${isActive ? "sentence-row-active" : ""}`}>
                  <span className="sentence-number">{String(index + 1).padStart(2, "0")}</span>
                  <span className="flex-1 text-left"><span className="block text-[15px] leading-relaxed text-ink sm:text-base">{item.en}</span>{showLineTranslations && <span className="mt-1 block text-xs leading-relaxed text-ink/45">{item.zh}</span>}</span>
                  <span className="ml-3 flex shrink-0 items-center gap-2">{isListened && <span className="h-1.5 w-1.5 rounded-full bg-sage" />}{isActive ? <span className="rounded-full bg-ink px-2.5 py-1 text-[10px] font-bold text-paper">当前</span> : <Play size={15} className="text-ink/30" />}</span>
                </button>
              );
            })}
          </div>
          <div className="mt-8 flex flex-col gap-3 border-t border-ink/10 pt-5 sm:flex-row sm:items-center sm:justify-between"><button type="button" onClick={() => setShowLineTranslations((value) => !value)} className="ghost-button"><BookOpenText size={15} /> {showLineTranslations ? "隐藏逐句翻译" : "显示逐句翻译"}</button><span className="text-xs text-ink/40">点击任意句子，切换到跟读焦点</span></div>
        </article>

        <aside className="space-y-5">
          <div className="shadowing-panel">
            <div className="flex items-center gap-2 text-honey"><Sparkles size={15} /><span className="section-kicker text-honey">Shadowing studio</span></div>
            <h3 className="mt-4 font-display text-3xl leading-none text-paper">跟读这一句</h3>
            <p className="mt-4 text-sm leading-relaxed text-paper/55">系统会先读一遍当前句子，然后自动进入录音。读完后可以回听自己的声音。</p>
            <div className="mt-6 rounded-2xl border border-paper/10 bg-paper/8 p-4"><p className="text-sm leading-relaxed text-paper">{sentence.en}</p><p className="mt-2 text-xs leading-relaxed text-paper/40">{sentence.zh}</p></div>
            <div className="mt-5 flex flex-wrap gap-2">
              {shadowStatus === "idle" && <button type="button" onClick={startShadowing} className="button-primary button-small"><Mic size={15} /> 开始跟读</button>}
              {shadowStatus === "reading" && <span className="status-chip"><VolumePulse /> 系统朗读中</span>}
              {shadowStatus === "recording" && <button type="button" onClick={stopShadowing} className="recording-button"><span className="recording-dot" /> 停止录音</button>}
              {shadowStatus === "ready" && <><button type="button" onClick={startShadowing} className="button-primary button-small"><RotateCcw size={15} /> 再跟读一次</button>{recorder.state.playbackUrl && <button type="button" onClick={() => new Audio(recorder.state.playbackUrl ?? "").play()} className="ghost-button ghost-button-dark"><Pause size={15} /> 回听录音</button>}</>}
            </div>
            {recorder.state.message && <p className="mt-4 text-xs leading-relaxed text-paper/45">{recorder.state.message}</p>}
          </div>

          <div className="translation-panel">
            <button type="button" onClick={() => setShowFullTranslation((value) => !value)} className="flex w-full items-center justify-between text-left"><span><span className="section-kicker">Full translation</span><span className="mt-2 block font-display text-2xl">整篇翻译</span></span>{showFullTranslation ? <ChevronUp size={18} /> : <ChevronDown size={18} />}</button>
            {showFullTranslation && <p className="animate-rise mt-5 border-t border-ink/10 pt-5 text-sm leading-8 text-ink/60">{lesson.article.fullTranslation}</p>}
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-ink/10 bg-white/40 px-4 py-3"><button type="button" className="icon-button" onClick={() => selectSentence(Math.max(0, activeSentence - 1))} disabled={activeSentence === 0} aria-label="上一句"><ChevronUp size={16} /></button><span className="font-mono text-[10px] font-bold tracking-[0.16em] text-ink/40">{String(activeSentence + 1).padStart(2, "0")} / {String(lesson.article.sentences.length).padStart(2, "0")}</span><button type="button" className="icon-button" onClick={() => selectSentence(Math.min(lesson.article.sentences.length - 1, activeSentence + 1))} disabled={activeSentence === lesson.article.sentences.length - 1} aria-label="下一句"><ChevronDown size={16} /></button></div>
        </aside>
      </div>
      <div className="hidden"><AudioButton text={sentence.en} onPlayed={() => markListened(activeSentence)} /></div>
    </div>
  );
}

function VolumePulse() {
  return <span className="flex items-end gap-0.5" aria-hidden="true"><span className="h-2 w-0.5 animate-pulse rounded-full bg-honey" /><span className="h-4 w-0.5 animate-pulse rounded-full bg-honey [animation-delay:120ms]" /><span className="h-3 w-0.5 animate-pulse rounded-full bg-honey [animation-delay:240ms]" /></span>;
}

import { ArrowLeft, ArrowRight, BookOpenCheck, Check, List, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import { AudioButton } from "../components/AudioButton";
import { SectionHeader } from "../components/SectionHeader";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import type { Lesson, LessonProgress, SpeechRate } from "../types";

interface WordsViewProps {
  lesson: Lesson;
  progress: LessonProgress;
  speechRate: SpeechRate;
  onProgressChange: (progress: LessonProgress) => void;
}

export function WordsView({ lesson, progress, speechRate, onProgressChange }: WordsViewProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const word = lesson.words[selectedIndex];
  const viewed = progress.viewedWords.includes(selectedIndex);

  useEffect(() => {
    if (!viewed) onProgressChange({ ...progress, viewedWords: [...progress.viewedWords, selectedIndex] });
  }, [selectedIndex]);

  const goToWord = (nextIndex: number) => setSelectedIndex(Math.min(Math.max(nextIndex, 0), lesson.words.length - 1));
  const resetWords = () => onProgressChange({ ...progress, viewedWords: [] });

  return (
    <div className="animate-page-in space-y-6 sm:space-y-9">
      <SectionHeader eyebrow="Chapter 01 / Vocabulary" title="词汇预热" description="先把声音和意思放进记忆，再去文章里看它们如何一起工作。" action={<span className="counter-pill"><BookOpenCheck size={15} /> {progress.viewedWords.length} / {lesson.words.length} 已浏览</span>} />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_280px]">
        <section className="word-feature animate-rise" key={word.word}>
          <div className="flex items-start justify-between gap-6">
            <div><p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-honey">Word {String(selectedIndex + 1).padStart(2, "0")}</p><h2 className="mt-5 font-display text-[clamp(3.5rem,9vw,7.4rem)] leading-[0.8] tracking-[-0.07em]">{word.word}</h2><p className="mt-6 font-mono text-sm text-paper/45">{word.phonetic}</p></div>
            <Badge variant="accent">{word.pos}</Badge>
          </div>
          <div className="mt-12 grid gap-8 border-t border-paper/15 pt-7 sm:grid-cols-[1fr_auto] sm:items-end">
            <div><p className="text-xl text-paper">{word.meaning}</p><p className="mt-5 max-w-xl text-sm leading-relaxed text-paper/60">{word.example}</p><p className="mt-2 text-xs leading-relaxed text-paper/35">{word.exampleZh}</p><AudioButton text={word.example} label="跟读句子" dark rate={speechRate} className="mt-4" /></div>
            <AudioButton text={word.word} label="听单词" dark rate={speechRate} />
          </div>
          <div className="mt-9 flex items-center justify-between border-t border-paper/15 pt-5"><Button type="button" variant="dark" size="sm" onClick={() => goToWord(selectedIndex - 1)} disabled={selectedIndex === 0}><ArrowLeft size={15} /> 上一个</Button><Button type="button" size="sm" onClick={() => goToWord(selectedIndex + 1)} disabled={selectedIndex === lesson.words.length - 1}>下一个 <ArrowRight size={15} /></Button></div>
        </section>

        <aside className="word-list-panel">
          <div className="flex items-center justify-between"><div className="flex items-center gap-2"><List size={16} /><span className="text-sm font-bold">今日词表</span></div><Button type="button" variant="ghost" size="icon" onClick={resetWords} className="icon-button" aria-label="重置浏览进度" title="重置浏览进度"><RotateCcw size={15} /></Button></div>
          <div className="mt-5 grid grid-cols-2 gap-1.5 sm:block sm:space-y-1.5">
            {lesson.words.map((entry, index) => { const isSelected = selectedIndex === index; const isViewed = progress.viewedWords.includes(index); return <button type="button" key={entry.word} onClick={() => setSelectedIndex(index)} className={`word-list-item ${isSelected ? "word-list-item-active" : ""}`}><span className="font-mono text-[10px] text-ink/35">{String(index + 1).padStart(2, "0")}</span><span className="flex-1 text-left font-medium">{entry.word}</span>{isViewed ? <Check size={14} className="text-sage" /> : <span className="h-1.5 w-1.5 rounded-full bg-ink/12" />}</button>; })}
          </div>
        </aside>
      </div>
    </div>
  );
}

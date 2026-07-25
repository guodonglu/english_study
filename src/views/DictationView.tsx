import { ArrowRight, Check, Lightbulb, PenLine, RotateCcw, X } from "lucide-react";
import { useEffect, useState } from "react";
import { SectionHeader } from "../components/SectionHeader";
import { shuffle } from "../lib/progress";
import type { Lesson, LessonProgress } from "../types";

interface DictationViewProps {
  lesson: Lesson;
  progress: LessonProgress;
  onProgressChange: (progress: LessonProgress) => void;
}

export function DictationView({ lesson, progress, onProgressChange }: DictationViewProps) {
  const [position, setPosition] = useState(0);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState<"idle" | "correct" | "wrong">("idle");
  const [showHint, setShowHint] = useState(false);
  const [mistakes, setMistakes] = useState<string[]>([]);
  const currentIndex = progress.dictationOrder[position] ?? 0;
  const currentWord = lesson.words[currentIndex];

  useEffect(() => {
    setAnswer("");
    setFeedback("idle");
    setShowHint(false);
  }, [position]);

  const submit = () => {
    if (!answer.trim() || feedback !== "idle") return;
    const correct = answer.trim().toLowerCase() === currentWord.word.toLowerCase();
    setFeedback(correct ? "correct" : "wrong");
    if (!correct && !mistakes.includes(currentWord.word)) setMistakes([...mistakes, currentWord.word]);
  };

  const next = () => {
    if (position >= progress.dictationOrder.length - 1) {
      onProgressChange({ ...progress, dictationCompleted: true, dictationCorrect: progress.dictationCorrect + (feedback === "correct" ? 1 : 0) });
      return;
    }
    onProgressChange({ ...progress, dictationCorrect: progress.dictationCorrect + (feedback === "correct" ? 1 : 0) });
    setPosition(position + 1);
  };

  const restart = () => {
    onProgressChange({ ...progress, dictationOrder: shuffle(Array.from({ length: lesson.words.length }, (_, index) => index)), dictationCompleted: false, dictationCorrect: 0 });
    setPosition(0);
    setMistakes([]);
  };

  if (progress.dictationCompleted) {
    const score = Math.round((progress.dictationCorrect / lesson.words.length) * 100);
    return <div className="animate-page-in space-y-9"><SectionHeader eyebrow="Chapter 01 / Dictation" title="挑战完成" description="你已经把这 15 个词从眼睛里，写到了手上。" /><section className="result-panel"><div className="result-number">{score}<span>%</span></div><div><p className="section-kicker text-honey">Your quiet progress</p><h2 className="mt-3 font-display text-4xl text-paper">{score >= 80 ? "今天的记忆很扎实。" : "再给它一次机会。"}</h2><p className="mt-4 max-w-lg text-sm leading-relaxed text-paper/55">答对 {progress.dictationCorrect} / {lesson.words.length} 个。错误不是终点，它只是告诉你下一次该从哪里开始。</p></div></section><div className="flex flex-wrap gap-3"><button type="button" onClick={restart} className="button-primary"><RotateCcw size={16} /> 再挑战一次</button>{mistakes.length > 0 && <div className="rounded-full border border-coral/30 bg-coral/8 px-4 py-3 text-sm text-coral">错词：{mistakes.join(" · ")}</div>}</div></div>;
  }

  return (
    <div className="animate-page-in space-y-9">
      <SectionHeader eyebrow="Chapter 01 / Dictation" title="默写挑战" description="题目已打乱顺序。先凭记忆写下来，再用反馈修正拼写。" action={<span className="counter-pill"><PenLine size={15} /> {position + 1} / {lesson.words.length}</span>} />
      <div className="grid gap-7 xl:grid-cols-[minmax(0,1fr)_300px]">
        <section className="dictation-panel">
          <div className="flex items-center justify-between"><span className="section-kicker text-honey">Spell it out</span><span className="font-mono text-xs text-paper/40">{String(position + 1).padStart(2, "0")} — {String(lesson.words.length).padStart(2, "0")}</span></div>
          <div className="mt-16 text-center"><p className="text-sm text-paper/45">请根据中文释义写出英文单词</p><h2 className="mt-5 font-display text-[clamp(2.5rem,8vw,5.5rem)] leading-none tracking-[-0.06em]">{currentWord.meaning.split("；")[0]}</h2><p className="mt-4 text-xs text-paper/35">{currentWord.pos}</p></div>
          <div className="mx-auto mt-12 max-w-lg"><label className="sr-only" htmlFor="dictation-answer">英文拼写</label><input id="dictation-answer" value={answer} onChange={(event) => setAnswer(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") submit(); }} disabled={feedback !== "idle"} autoComplete="off" spellCheck="false" placeholder="Type the word here" className="dictation-input" autoFocus /><div className="mt-4 flex items-center justify-center gap-2 text-xs text-paper/35"><Lightbulb size={14} /> {showHint ? `首字母：${currentWord.word[0].toUpperCase()} · 字母数：${currentWord.word.length}` : <button type="button" className="underline underline-offset-4" onClick={() => setShowHint(true)}>需要提示？</button>}</div></div>
          {feedback !== "idle" && <div className={`feedback-box ${feedback === "correct" ? "feedback-correct" : "feedback-wrong"}`}>{feedback === "correct" ? <Check size={20} /> : <X size={20} />}<div><p className="font-bold">{feedback === "correct" ? "拼写正确" : `正确答案是 ${currentWord.word}`}</p><p className="mt-1 text-xs opacity-70">{feedback === "correct" ? "把这个词带进下一句。" : "记住它的形状，再继续下一题。"}</p></div></div>}
          <div className="mt-10 flex justify-center">{feedback === "idle" ? <button type="button" onClick={submit} className="button-primary">提交答案 <ArrowRight size={16} /></button> : <button type="button" onClick={next} className="button-primary">{position === lesson.words.length - 1 ? "查看结果" : "下一题"} <ArrowRight size={16} /></button>}</div>
        </section>
        <aside className="dictation-side"><div className="side-number">{String(position + 1).padStart(2, "0")}</div><p className="section-kicker">Random order</p><h3 className="mt-3 font-display text-3xl leading-none">顺序已打乱</h3><p className="mt-4 text-sm leading-relaxed text-ink/55">不按词表顺序回忆，更接近真正的掌握。</p><div className="mt-8 border-t border-ink/10 pt-5"><p className="text-xs text-ink/45">当前记录</p><p className="mt-2 font-mono text-2xl text-ink">{progress.dictationCorrect} <span className="text-sm text-ink/35">correct</span></p></div></aside>
      </div>
    </div>
  );
}

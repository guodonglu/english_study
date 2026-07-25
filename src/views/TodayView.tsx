import { ArrowRight, BookOpen, Check, Clock3, Headphones, PenLine, Sparkles } from "lucide-react";
import type { Lesson, LessonProgress, LessonView } from "../types";
import { ProgressRing } from "../components/ProgressRing";
import { getLessonNumber } from "../lib/dates";

interface TodayViewProps {
  lesson: Lesson;
  progress: LessonProgress;
  onNavigate: (view: LessonView) => void;
}

export function TodayView({ lesson, progress, onNavigate }: TodayViewProps) {
  const wordPercent = Math.round((progress.viewedWords.length / lesson.words.length) * 100);
  const articlePercent = Math.round((progress.listenedSentences.length / lesson.article.sentences.length) * 100);
  const completed = [wordPercent === 100, articlePercent > 0, progress.dictationCompleted].filter(Boolean).length;
  const overall = Math.round((completed / 3) * 100);
  const nextView: LessonView = wordPercent < 100 ? "words" : articlePercent < 100 ? "article" : "dictation";

  return (
    <div className="animate-page-in space-y-10">
      <section className="relative overflow-hidden rounded-[34px] bg-ink px-6 py-8 text-paper shadow-ink sm:px-10 sm:py-12 lg:min-h-[360px] lg:px-14">
        <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border-[38px] border-honey/15" aria-hidden="true" />
        <div className="absolute bottom-[-74px] right-[22%] h-52 w-52 rotate-12 border border-paper/15" aria-hidden="true" />
        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1fr_auto]">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.28em] text-honey">
              <Sparkles size={14} />
              <span>Day {getLessonNumber(lesson.lessonId)} / Today&apos;s chapter</span>
            </div>
            <h1 className="mt-5 max-w-[640px] font-display text-[clamp(2.6rem,7vw,5.9rem)] leading-[0.88] tracking-[-0.06em]">把 15 个词，<br /><span className="text-honey">读成一个故事。</span></h1>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-paper/60">今天的主题是 <span className="text-paper">{lesson.theme}</span>。先从一个单词开始，再让它们在文章里彼此遇见。</p>
            <button type="button" onClick={() => onNavigate(nextView)} className="button-primary mt-8">
              {overall === 100 ? "再读一遍今日课" : "继续今日课程"}
              <ArrowRight size={17} />
            </button>
          </div>
          <div className="flex items-center gap-5 lg:mr-4 lg:flex-col lg:gap-3">
            <ProgressRing value={overall} label="今日" size={132} />
            <div className="text-left lg:text-center">
              <p className="font-display text-2xl">{lesson.words.length} words</p>
              <p className="mt-1 text-xs text-paper/45">约 {lesson.estimatedMinutes} 分钟</p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-5 sm:grid-cols-3">
        <ActivityCard icon={<BookOpen size={18} />} index="01" title="词汇预热" description="15 个重点词，先认识，再开口。" progress={wordPercent} accent="honey" onClick={() => onNavigate("words")} />
        <ActivityCard icon={<Headphones size={18} />} index="02" title="语境阅读" description="点击句子朗读，调节速度并理解文章。" progress={articlePercent} accent="sage" onClick={() => onNavigate("article")} />
        <ActivityCard icon={<PenLine size={18} />} index="03" title="默写挑战" description="打乱顺序，看看你真正记住了什么。" progress={progress.dictationCompleted ? 100 : 0} accent="coral" onClick={() => onNavigate("dictation")} />
      </section>

      <section className="grid gap-6 border-t border-ink/10 pt-8 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <p className="section-kicker">A note for today</p>
          <p className="mt-4 max-w-2xl font-display text-2xl leading-tight text-ink sm:text-3xl">Progress is often quiet,<br /><span className="text-coral">but it is always worth noticing.</span></p>
        </div>
        <div className="flex items-center gap-3 text-xs text-ink/50"><Clock3 size={15} /><span>建议一口气完成，保持学习节奏</span></div>
      </section>
    </div>
  );
}

function ActivityCard({ icon, index, title, description, progress, accent, onClick }: { icon: React.ReactNode; index: string; title: string; description: string; progress: number; accent: "honey" | "sage" | "coral"; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className={`activity-card activity-${accent}`}>
      <div className="flex items-start justify-between"><span className="activity-icon">{icon}</span><span className="font-mono text-[10px] font-bold tracking-[0.2em] text-ink/35">{index}</span></div>
      <div className="mt-8 text-left"><h2 className="font-display text-2xl leading-none">{title}</h2><p className="mt-3 max-w-[210px] text-xs leading-relaxed text-ink/55">{description}</p></div>
      <div className="mt-7 flex items-center gap-3"><div className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink/10"><div className="h-full rounded-full bg-current transition-all duration-700" style={{ width: `${progress}%` }} /></div><span className="font-mono text-[10px] text-ink/45">{progress}%</span><Check size={15} className={progress === 100 ? "text-sage" : "text-ink/20"} /></div>
    </button>
  );
}

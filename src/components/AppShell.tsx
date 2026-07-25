import { BookOpen, Home, PenLine, TextQuote, Volume2 } from "lucide-react";
import type { Lesson, LessonProgress, LessonView } from "../types";

interface AppShellProps {
  children: React.ReactNode;
  lesson: Lesson;
  progress: LessonProgress;
  view: LessonView;
  onChangeView: (view: LessonView) => void;
  source: "cloudbase" | "fallback";
}

const navItems: Array<{ view: LessonView; label: string; shortLabel: string; icon: typeof Home }> = [
  { view: "today", label: "今日课程", shortLabel: "今日", icon: Home },
  { view: "words", label: "单词练习", shortLabel: "单词", icon: BookOpen },
  { view: "article", label: "语境阅读", shortLabel: "文章", icon: TextQuote },
  { view: "dictation", label: "默写挑战", shortLabel: "默写", icon: PenLine },
];

export function AppShell({ children, lesson, progress, view, onChangeView, source }: AppShellProps) {
  const totalActivities = 3;
  const completedActivities = [
    progress.viewedWords.length === lesson.words.length,
    progress.shadowedSentences.length > 0,
    progress.dictationCompleted,
  ].filter(Boolean).length;
  const progressPercent = Math.round((completedActivities / totalActivities) * 100);

  return (
    <div className="min-h-screen overflow-x-hidden bg-paper text-ink">
      <div className="grain" aria-hidden="true" />
      <div className="mx-auto flex min-h-screen max-w-[1500px]">
        <aside className="hidden w-[248px] shrink-0 flex-col border-r border-ink/10 px-7 py-8 lg:flex">
          <div className="flex items-center gap-3">
            <div className="brand-mark"><span>W</span></div>
            <div>
              <p className="font-display text-xl leading-none">Wordloom</p>
              <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.26em] text-ink/45">Daily English</p>
            </div>
          </div>

          <div className="mt-16">
            <p className="section-kicker">Chapter 01</p>
            <p className="mt-3 max-w-[150px] font-display text-2xl leading-tight">Small steps,<br />wide world.</p>
            <div className="mt-8 h-px w-20 bg-coral" />
          </div>

          <nav className="mt-auto space-y-2" aria-label="主导航">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = view === item.view;
              return (
                <button
                  key={item.view}
                  type="button"
                  onClick={() => onChangeView(item.view)}
                  className={`nav-item ${active ? "nav-item-active" : ""}`}
                >
                  <Icon size={17} strokeWidth={1.8} />
                  <span>{item.label}</span>
                  {active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-coral" />}
                </button>
              );
            })}
          </nav>

          <div className="mt-8 rounded-[22px] bg-ink p-5 text-paper">
            <div className="flex items-center justify-between text-xs text-paper/55">
              <span>今日完成度</span>
              <span>{progressPercent}%</span>
            </div>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-paper/15">
              <div className="h-full rounded-full bg-honey transition-all duration-700" style={{ width: `${progressPercent}%` }} />
            </div>
            <p className="mt-4 text-xs leading-relaxed text-paper/60">把今天的几个词，放进一段真正能读懂的故事里。</p>
          </div>
        </aside>

        <main className="relative min-w-0 flex-1 pb-24 lg:pb-10">
          <header className="flex items-center justify-between px-5 pb-5 pt-6 sm:px-8 lg:px-12 lg:pt-9">
            <div className="flex items-center gap-3 lg:hidden">
              <div className="brand-mark brand-mark-small"><span>W</span></div>
              <span className="font-display text-lg">Wordloom</span>
            </div>
            <div className="hidden items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-ink/40 lg:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-sage" />
              Lesson 01 / {source === "cloudbase" ? "Live content" : "Offline preview"}
            </div>
            <div className="ml-auto flex items-center gap-3">
              <div className="hidden items-center gap-2 rounded-full border border-ink/10 bg-white/50 px-3 py-2 text-xs text-ink/55 sm:flex">
                <Volume2 size={14} />
                <span>音频已就绪</span>
              </div>
              <div className="avatar">L</div>
            </div>
          </header>
          <div className="px-5 sm:px-8 lg:px-12">{children}</div>
        </main>
      </div>

      <nav className="fixed inset-x-4 bottom-4 z-30 flex items-center justify-around rounded-[24px] border border-ink/10 bg-paper/90 p-2 shadow-float backdrop-blur-xl lg:hidden" aria-label="移动端主导航">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = view === item.view;
          return (
            <button key={item.view} type="button" onClick={() => onChangeView(item.view)} className={`mobile-nav-item ${active ? "mobile-nav-item-active" : ""}`}>
              <Icon size={18} strokeWidth={active ? 2.2 : 1.8} />
              <span>{item.shortLabel}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}

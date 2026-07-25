interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export function SectionHeader({ eyebrow, title, description, action }: SectionHeaderProps) {
  return (
    <div className="flex flex-col gap-3 border-b border-ink/10 pb-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="section-kicker">{eyebrow}</p>
        <h1 className="mt-2 font-display text-[clamp(2rem,6vw,3.6rem)] leading-[0.95] tracking-[-0.05em] text-ink">{title}</h1>
        {description && <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink/55">{description}</p>}
      </div>
      {action}
    </div>
  );
}

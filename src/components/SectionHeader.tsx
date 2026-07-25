interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export function SectionHeader({ eyebrow, title, description, action }: SectionHeaderProps) {
  return (
    <div className="flex flex-col gap-5 border-b border-ink/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="section-kicker">{eyebrow}</p>
        <h1 className="mt-3 font-display text-[clamp(2.4rem,7vw,5rem)] leading-[0.92] tracking-[-0.055em] text-ink">{title}</h1>
        {description && <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink/55">{description}</p>}
      </div>
      {action}
    </div>
  );
}

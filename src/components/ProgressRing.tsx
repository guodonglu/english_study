interface ProgressRingProps {
  value: number;
  label?: string;
  size?: number;
}

export function ProgressRing({ value, label = "完成", size = 112 }: ProgressRingProps) {
  const stroke = 7;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (Math.min(Math.max(value, 0), 100) / 100) * circumference;

  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg className="-rotate-90" width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-label={`${value}% ${label}`} role="img">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="rgba(247,241,231,.18)" strokeWidth={stroke} />
        <circle className="transition-all duration-1000 ease-out" cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#F2A65A" strokeWidth={stroke} strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={offset} />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-paper">
        <span className="font-display text-2xl leading-none">{value}%</span>
        <span className="mt-1 text-[9px] font-bold uppercase tracking-[0.18em] text-paper/50">{label}</span>
      </div>
    </div>
  );
}

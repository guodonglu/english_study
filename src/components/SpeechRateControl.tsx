import { Gauge } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import type { SpeechRate } from "../types";

export const speechRates: Array<{ value: SpeechRate; label: string }> = [
  { value: 0.75, label: "慢速 0.75x" },
  { value: 0.9, label: "适中 0.9x" },
  { value: 1, label: "标准 1.0x" },
  { value: 1.15, label: "稍快 1.15x" },
];

interface SpeechRateControlProps {
  value: SpeechRate;
  onChange: (value: SpeechRate) => void;
}

export function SpeechRateControl({ value, onChange }: SpeechRateControlProps) {
  return (
    <div className="rate-control" aria-label="全局朗读速度">
      <Gauge size={14} />
      <span>全局语速</span>
      <Select value={String(value)} onValueChange={(nextValue) => {
        const nextRate = speechRates.find((rate) => String(rate.value) === nextValue)?.value;
        if (nextRate !== undefined) onChange(nextRate);
      }}>
        <SelectTrigger className="rate-select" aria-label="调整全局朗读速度">
          <SelectValue />
        </SelectTrigger>
        <SelectContent className="rate-content">
          {speechRates.map((rate) => <SelectItem key={rate.value} value={String(rate.value)}>{rate.label}</SelectItem>)}
        </SelectContent>
      </Select>
    </div>
  );
}

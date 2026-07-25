import { Pause, Volume2 } from "lucide-react";
import { useState } from "react";
import { speak } from "../lib/speech";
import { Button } from "./ui/button";
import type { SpeechRate } from "../types";

interface AudioButtonProps {
  text: string;
  label?: string;
  className?: string;
  dark?: boolean;
  rate?: SpeechRate;
  onPlayed?: () => void;
}

export function AudioButton({ text, label = "听发音", className = "", dark = false, rate = 0.9, onPlayed }: AudioButtonProps) {
  const [playing, setPlaying] = useState(false);

  const handlePlay = () => {
    setPlaying(true);
    onPlayed?.();
    speak(text, {
      rate,
      onEnd: () => setPlaying(false),
      onError: () => setPlaying(false),
    });
  };

  return (
    <Button type="button" variant={dark ? "dark" : "outline"} size="sm" onClick={handlePlay} className={`audio-button ${dark ? "audio-button-dark" : ""} ${className}`} aria-label={`${label}: ${text}`}>
      {playing ? <Pause size={16} fill="currentColor" /> : <Volume2 size={16} />}
      <span>{playing ? "播放中" : label}</span>
    </Button>
  );
}

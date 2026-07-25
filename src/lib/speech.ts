export interface SpeechOptions {
  rate?: number;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: () => void;
}

export function speak(text: string, options: SpeechOptions = {}): boolean {
  if (!("speechSynthesis" in window)) {
    options.onError?.();
    return false;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = options.rate ?? 0.88;
  utterance.pitch = 1;
  utterance.onstart = options.onStart ?? null;
  utterance.onend = options.onEnd ?? null;
  utterance.onerror = options.onError ?? null;
  window.speechSynthesis.speak(utterance);
  return true;
}

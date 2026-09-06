export interface SpeechOptions {
  rate?: number;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: () => void;
}

const DEFAULT_EDGE_TTS_URL = "https://tetsenv-d7g1s7lox7b24e463.service.tcloudbase.com/api/edge-tts";
const edgeTtsUrl = import.meta.env.VITE_EDGE_TTS_URL?.trim() || DEFAULT_EDGE_TTS_URL;

let activeAudio: HTMLAudioElement | null = null;
let stopActiveSpeech: (() => void) | null = null;

export function speak(text: string, options: SpeechOptions = {}): boolean {
  const phrase = text.trim();
  if (!phrase) {
    options.onError?.();
    return false;
  }

  stopCurrentSpeech();

  if (edgeTtsUrl) {
    playEdgeTtsAudio(phrase, options);
    return true;
  }

  return speakWithNativeTts(phrase, options);
}

function playEdgeTtsAudio(text: string, options: SpeechOptions): void {
  const audio = new Audio(buildEdgeTtsUrl(text, options.rate ?? 0.9));
  let timeoutId: number | undefined;
  let finished = false;
  let started = false;

  activeAudio = audio;
  audio.preload = "auto";
  audio.playbackRate = 1;

  const clearAudio = () => {
    if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    audio.onplaying = null;
    audio.onended = null;
    audio.onerror = null;
    if (activeAudio === audio) activeAudio = null;
    if (stopActiveSpeech === stop) stopActiveSpeech = null;
  };

  const finish = (success: boolean) => {
    if (finished) return;
    finished = true;
    clearAudio();
    if (success) options.onEnd?.();
    else options.onError?.();
  };

  const fallbackToNative = () => {
    if (finished) return;
    finished = true;
    clearAudio();
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
    const nativeStarted = speakWithNativeTts(text, options);
    if (!nativeStarted) options.onError?.();
  };

  const stop = () => {
    if (finished) return;
    finished = true;
    clearAudio();
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
    options.onError?.();
  };

  audio.onplaying = () => {
    if (started || finished) return;
    started = true;
    options.onStart?.();
  };
  audio.onended = () => finish(true);
  audio.onerror = fallbackToNative;
  stopActiveSpeech = stop;
  timeoutId = window.setTimeout(fallbackToNative, 20_000);

  // Keep play() in the click call stack so mobile browsers can retain user activation.
  const playPromise = audio.play();
  playPromise.catch(fallbackToNative);
}

function buildEdgeTtsUrl(text: string, rate: number): string {
  const url = new URL(edgeTtsUrl || "", window.location.origin);
  url.searchParams.set("text", text);
  url.searchParams.set("rate", String(rate));
  return url.toString();
}

function speakWithNativeTts(text: string, options: SpeechOptions): boolean {
  if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
    options.onError?.();
    return false;
  }

  const synthesis = window.speechSynthesis;
  synthesis.cancel();
  synthesis.resume();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = options.rate ?? 0.9;
  utterance.pitch = 1;
  const voice = synthesis.getVoices().find((candidate) => candidate.lang.toLowerCase().startsWith("en"));
  if (voice) utterance.voice = voice;
  utterance.onstart = options.onStart ?? null;
  utterance.onend = options.onEnd ?? null;
  utterance.onerror = options.onError ?? null;

  stopActiveSpeech = () => {
    synthesis.cancel();
    options.onError?.();
    stopActiveSpeech = null;
  };
  synthesis.speak(utterance);
  return true;
}

function stopCurrentSpeech(): void {
  stopActiveSpeech?.();
  stopActiveSpeech = null;
  activeAudio?.pause();
  activeAudio = null;
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
}

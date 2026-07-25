import { useEffect, useRef, useState } from "react";
import type { RecorderState } from "../types";

export function useVoiceRecorder() {
  const [state, setState] = useState<RecorderState>({ status: "idle", playbackUrl: null, message: null });
  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  useEffect(() => () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    if (state.playbackUrl) URL.revokeObjectURL(state.playbackUrl);
  }, [state.playbackUrl]);

  const startRecording = async (): Promise<boolean> => {
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      setState({ status: "unsupported", playbackUrl: state.playbackUrl, message: "当前浏览器不支持录音" });
      return false;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      streamRef.current = stream;
      recorderRef.current = recorder;
      chunksRef.current = [];
      recorder.ondataavailable = (event: BlobEvent) => {
        if (event.data.size > 0) chunksRef.current.push(event.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || "audio/webm" });
        const playbackUrl = URL.createObjectURL(blob);
        setState({ status: "ready", playbackUrl, message: "录音完成，可以回听" });
        stream.getTracks().forEach((track) => track.stop());
      };
      recorder.start();
      setState({ status: "recording", playbackUrl: state.playbackUrl, message: "正在录音，请跟读句子" });
      return true;
    } catch {
      setState({ status: "error", playbackUrl: state.playbackUrl, message: "麦克风未授权，请检查浏览器权限" });
      return false;
    }
  };

  const stopRecording = () => {
    if (recorderRef.current?.state === "recording") recorderRef.current.stop();
  };

  return { state, startRecording, stopRecording };
}

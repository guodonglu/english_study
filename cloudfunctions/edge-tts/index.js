import http from "node:http";
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";

const PORT = 9000;
const DEFAULT_VOICE = "en-US-JennyNeural";
const MAX_TEXT_LENGTH = 260;
const ALLOWED_VOICES = new Set([
  "en-US-JennyNeural",
  "en-US-AriaNeural",
  "en-GB-SoniaNeural",
]);

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    ...CORS_HEADERS,
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  res.end(JSON.stringify(payload));
}

function isAllowedPath(pathname) {
  return pathname === "/" || pathname.endsWith("/edge-tts") || pathname.endsWith("/tts");
}

function getRate(value) {
  const rate = Number(value);
  if (!Number.isFinite(rate)) return 0.9;
  return Math.min(1.2, Math.max(0.65, rate));
}

function getVoice(value) {
  return ALLOWED_VOICES.has(value) ? value : DEFAULT_VOICE;
}

function collectAudio(stream) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    stream.on("data", (chunk) => chunks.push(Buffer.from(chunk)));
    stream.on("end", () => resolve(Buffer.concat(chunks)));
    stream.on("error", reject);
  });
}

function escapeXml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function withTimeout(promise, milliseconds) {
  let timeoutId;
  const timeout = new Promise((_, reject) => {
    timeoutId = setTimeout(() => reject(new Error("Edge TTS request timed out")), milliseconds);
  });

  return Promise.race([promise, timeout]).finally(() => clearTimeout(timeoutId));
}

async function synthesize(text, rate, voice) {
  const tts = new MsEdgeTTS();
  try {
    await withTimeout(
      tts.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3),
      15_000,
    );
    const { audioStream } = tts.toStream(escapeXml(text), { rate });
    return await withTimeout(collectAudio(audioStream), 15_000);
  } finally {
    tts.close();
  }
}

const server = http.createServer(async (req, res) => {
  if (req.method === "OPTIONS") {
    res.writeHead(204, CORS_HEADERS);
    res.end();
    return;
  }

  const url = new URL(req.url || "/", "http://127.0.0.1");

  if (req.method === "GET" && url.pathname.endsWith("/health")) {
    sendJson(res, 200, { ok: true, service: "edge-tts" });
    return;
  }

  if (req.method !== "GET" || !isAllowedPath(url.pathname)) {
    sendJson(res, 404, { error: "Not Found" });
    return;
  }

  const text = (url.searchParams.get("text") || "").trim();
  if (!text || text.length > MAX_TEXT_LENGTH) {
    sendJson(res, 400, {
      error: "text is required and must be 1-260 characters",
    });
    return;
  }

  try {
    const audio = await synthesize(
      text,
      getRate(url.searchParams.get("rate")),
      getVoice(url.searchParams.get("voice")),
    );

    res.writeHead(200, {
      ...CORS_HEADERS,
      "Content-Type": "audio/mpeg",
      "Content-Length": audio.length,
      "Cache-Control": "public, max-age=86400",
    });
    res.end(audio);
  } catch (error) {
    console.error("Edge TTS synthesis failed", error);
    sendJson(res, 502, { error: "Edge TTS synthesis failed" });
  }
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Edge TTS HTTP function listening on ${PORT}`);
});

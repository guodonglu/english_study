/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_CLOUDBASE_ENV_ID?: string;
  readonly VITE_EDGE_TTS_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

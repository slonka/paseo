import { Buffer } from "buffer";
import type { AudioPlaybackSource } from "@/audio/audio-engine-types";

export async function loadInputNeededCue(): Promise<AudioPlaybackSource> {
  const { INPUT_NEEDED_TONE_NATIVE_PCM_BASE64 } =
    await import("@/utils/input-needed-tone.native-pcm");
  const pcm16 = Uint8Array.from(Buffer.from(INPUT_NEEDED_TONE_NATIVE_PCM_BASE64, "base64"));
  return {
    size: pcm16.byteLength,
    type: "audio/pcm;rate=16000;bits=16",
    async arrayBuffer() {
      return pcm16.buffer.slice(pcm16.byteOffset, pcm16.byteOffset + pcm16.byteLength);
    },
  };
}

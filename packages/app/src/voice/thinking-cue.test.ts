import { describe, expect, it } from "vitest";
import { loadThinkingCue } from "@/voice/thinking-cue";

describe("thinking cue", () => {
  it("is a quiet 16 kHz clip as long as it says it is", async () => {
    const cue = await loadThinkingCue();
    const samples = new Int16Array(await cue.source.arrayBuffer());

    expect(cue.source.type).toBe("audio/pcm;rate=16000;bits=16");
    expect((samples.length / 16000) * 1000).toBe(cue.durationMs);
    expect(Math.max(...samples.map(Math.abs))).toBeLessThanOrEqual(1500);
    expect(Math.max(...samples.map(Math.abs))).toBeGreaterThan(500);
  });
});

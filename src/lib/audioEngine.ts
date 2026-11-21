import type { Accords } from "@/types";

/**
 * Scent Vibe Audio — uses the Web Audio API to synthesize a gentle chord from
 * oscillators. No external audio files. Audio only starts on a user click.
 *
 * Mapping (transparent):
 *  - High woody / smoky / sweet  → warmer, lower-register tones (sawtooth/triangle)
 *  - High fresh / citrus          → brighter, higher-register tones (sine/triangle)
 *  - Floral / spicy              → mid-register color tones
 *
 * The chord is built from 3–4 oscillators with a shared soft gain envelope
 * and a low-pass filter to keep it gentle.
 */
export class ScentAudioEngine {
  private ctx: AudioContext | null = null;
  private nodes: { osc: OscillatorNode; gain: GainNode }[] = [];
  private masterGain: GainNode | null = null;
  private playing = false;

  isPlaying(): boolean {
    return this.playing;
  }

  play(accords: Accords): void {
    if (this.playing) this.stop();
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    this.ctx = new Ctx();
    const now = this.ctx.currentTime;

    const master = this.ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.exponentialRampToValueAtTime(0.18, now + 0.6);
    master.connect(this.ctx.destination);
    this.masterGain = master;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(2200, now);
    filter.Q.value = 0.7;
    filter.connect(master);

    const tones = this.buildTones(accords);
    this.nodes = tones.map(({ freq, type, gain }) => {
      const osc = this.ctx!.createOscillator();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      const g = this.ctx!.createGain();
      g.gain.setValueAtTime(gain, now);
      // gentle vibrato
      const lfo = this.ctx!.createOscillator();
      lfo.frequency.setValueAtTime(4 + Math.random() * 2, now);
      const lfoGain = this.ctx!.createGain();
      lfoGain.gain.setValueAtTime(freq * 0.004, now);
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);
      lfo.start(now);
      osc.connect(g);
      g.connect(filter);
      osc.start(now);
      // keep lfo reference so it stops too
      (osc as unknown as { _lfo: OscillatorNode })._lfo = lfo;
      return { osc, gain: g };
    });

    this.playing = true;
  }

  stop(): void {
    if (!this.ctx || !this.playing) return;
    const now = this.ctx.currentTime;
    if (this.masterGain) {
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
    }
    const stopAt = now + 0.5;
    this.nodes.forEach(({ osc }) => {
      try {
        osc.stop(stopAt);
        const lfo = (osc as unknown as { _lfo?: OscillatorNode })._lfo;
        lfo?.stop(stopAt);
      } catch {
        /* already stopped */
      }
    });
    this.nodes = [];
    this.playing = false;
    window.setTimeout(() => {
      this.ctx?.close().catch(() => {});
      this.ctx = null;
      this.masterGain = null;
    }, 600);
  }

  private buildTones(accords: Accords): { freq: number; type: OscillatorType; gain: number }[] {
    const tones: { freq: number; type: OscillatorType; gain: number }[] = [];
    const { woody, sweet, fresh, citrus, smoky, floral, spicy } = accords;

    // Warm low register for woody / smoky / sweet
    if (woody + smoky + sweet > 120) {
      const warmth = Math.min(1, (woody + smoky + sweet) / 240);
      tones.push({ freq: 110 * (1 + warmth * 0.1), type: "triangle", gain: 0.5 });
      tones.push({ freq: 164.81, type: "sawtooth", gain: 0.25 * warmth });
    }
    // Bright high register for fresh / citrus
    if (fresh + citrus > 100) {
      const bright = Math.min(1, (fresh + citrus) / 180);
      tones.push({ freq: 523.25, type: "sine", gain: 0.35 * bright });
      tones.push({ freq: 659.25, type: "sine", gain: 0.2 * bright });
    }
    // Mid register color for floral / spicy
    if (floral + spicy > 80) {
      const mid = Math.min(1, (floral + spicy) / 160);
      tones.push({ freq: 329.63, type: "triangle", gain: 0.3 * mid });
    }
    // Always ensure at least a soft root
    if (tones.length === 0) {
      tones.push({ freq: 261.63, type: "sine", gain: 0.3 });
    }
    return tones;
  }
}

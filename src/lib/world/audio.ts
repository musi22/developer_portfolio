/**
 * Procedural Web Audio synthesizer for Rashmi's Engineering Universe.
 * Muted by default and initialized strictly upon explicit user interaction.
 */
export class WorldAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private motorOsc: OscillatorNode | null = null;
  private motorGain: GainNode | null = null;
  private enabled = false;
  private volume = 0.35;

  public isEnabled(): boolean {
    return this.enabled;
  }

  public getVolume(): number {
    return this.volume;
  }

  public setVolume(next: number): void {
    this.volume = Math.max(0, Math.min(1, next));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        this.enabled ? this.volume : 0,
        this.ctx.currentTime,
        0.04
      );
    }
  }

  public toggle(enable?: boolean): boolean {
    const target = typeof enable === "boolean" ? enable : !this.enabled;
    this.enabled = target;

    if (target) {
      this.ensureInitialized();
      if (this.ctx && this.ctx.state === "suspended") {
        void this.ctx.resume();
      }
    }

    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        this.enabled ? this.volume : 0,
        this.ctx.currentTime,
        0.04
      );
    }

    return this.enabled;
  }

  private ensureInitialized(): void {
    if (this.ctx || typeof window === "undefined") return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    try {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.enabled ? this.volume : 0;
      this.masterGain.connect(this.ctx.destination);

      // Gentle futuristic electric motor hum
      this.motorOsc = this.ctx.createOscillator();
      this.motorOsc.type = "triangle";
      this.motorOsc.frequency.value = 72;

      this.motorGain = this.ctx.createGain();
      this.motorGain.gain.value = 0;

      this.motorOsc.connect(this.motorGain);
      this.motorGain.connect(this.masterGain);
      this.motorOsc.start();
    } catch {
      this.ctx = null;
    }
  }

  public updateMotor(speedAbs: number): void {
    if (!this.enabled || !this.ctx || !this.motorOsc || !this.motorGain) return;
    const norm = Math.min(1, speedAbs / 24);
    this.motorOsc.frequency.setTargetAtTime(68 + norm * 140, this.ctx.currentTime, 0.06);
    this.motorGain.gain.setTargetAtTime(0.02 + norm * 0.08, this.ctx.currentTime, 0.06);
  }

  public playHorn(): void {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.setValueAtTime(640, now + 0.09);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.22, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.25);
  }

  public playChime(): void {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(587.33, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.14);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.15, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.3);
  }

  public dispose(): void {
    try {
      this.motorOsc?.stop();
      void this.ctx?.close();
    } catch {
      // Ignore cleanup errors
    }
    this.ctx = null;
    this.masterGain = null;
    this.motorOsc = null;
    this.motorGain = null;
  }
}

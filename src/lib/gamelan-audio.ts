import { WEDDING_CONFIG } from "@/config/wedding";

/**
 * Plays the configured MP3 backsound lazily after explicit user interaction
 * (Buka Undangan), with smooth volume fade-in and automatic fallback to a
 * Web Audio Pelog chime if the MP3 fails to load.
 */
class WeddingAudioPlayer {
  private audioEl: HTMLAudioElement | null = null;
  private fadeTimerId: number | null = null;
  private usingFallback = false;
  private playing = false;
  private userMuted = false;

  // Fallback Web Audio synthesizer fields
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private synthTimerId: number | null = null;
  private step = 0;

  private readonly melodyNotes = [
    261.63, 293.66, 329.63, 392.0, 440.0, 392.0, 329.63, 293.66, 261.63, 196.0,
    293.66, 329.63,
  ];

  private clearFade(): void {
    if (this.fadeTimerId !== null) {
      window.clearInterval(this.fadeTimerId);
      this.fadeTimerId = null;
    }
  }

  private rampVolume(audio: HTMLAudioElement, targetVolume: number): void {
    this.clearFade();
    audio.volume = 0.02;
    const stepMs = 60;
    const stepDelta = targetVolume / 16;

    this.fadeTimerId = window.setInterval(() => {
      if (!this.playing || audio.paused) {
        this.clearFade();
        return;
      }
      const next = Math.min(targetVolume, audio.volume + stepDelta);
      audio.volume = next;
      if (next >= targetVolume) {
        this.clearFade();
      }
    }, stepMs);
  }

  private triggerFallbackChime(freq: number, isGong = false): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    const env = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = "triangle";
    harmonic.frequency.setValueAtTime(freq * (isGong ? 1.5 : 2.01), now);

    const harmonicGain = this.ctx.createGain();
    harmonicGain.gain.setValueAtTime(isGong ? 0.14 : 0.08, now);
    harmonicGain.gain.exponentialRampToValueAtTime(
      0.001,
      now + (isGong ? 3.2 : 1.4)
    );

    const peak = isGong ? 0.24 : 0.15;
    const decay = isGong ? 4.4 : 2.3;

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(peak, now + 0.04);
    env.gain.exponentialRampToValueAtTime(0.0001, now + decay);

    osc.connect(env);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(env);
    env.connect(this.masterGain);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + decay + 0.05);
    harmonic.stop(now + decay + 0.05);
  }

  private startFallbackSynth(): boolean {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return false;

      if (!this.ctx) {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(0.42, this.ctx.currentTime);
        this.masterGain.connect(this.ctx.destination);
      }

      if (this.ctx.state === "suspended") {
        void this.ctx.resume();
      }

      this.usingFallback = true;
      this.playing = true;

      const playStep = () => {
        if (!this.playing) return;
        const idx = this.step % this.melodyNotes.length;
        const note = this.melodyNotes[idx];
        this.triggerFallbackChime(note, idx === 0 || idx === 9);
        this.step += 1;
      };

      playStep();
      this.synthTimerId = window.setInterval(playStep, 1150);
      return true;
    } catch {
      this.playing = false;
      return false;
    }
  }

  private ensureAudioElement(): HTMLAudioElement {
    if (!this.audioEl) {
      const el = new Audio(WEDDING_CONFIG.audio.src);
      el.loop = true;
      el.preload = "none";
      el.addEventListener("error", () => {
        if (this.playing && !this.usingFallback) {
          this.startFallbackSynth();
        }
      });
      this.audioEl = el;
    }
    return this.audioEl;
  }

  public start(): boolean {
    if (typeof window === "undefined") return false;
    this.userMuted = false;
    if (this.playing) return true;

    if (this.usingFallback) {
      return this.startFallbackSynth();
    }

    try {
      const audio = this.ensureAudioElement();
      this.playing = true;
      const playPromise = audio.play();
      this.rampVolume(audio, WEDDING_CONFIG.audio.volume);

      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          if (this.playing && !this.userMuted) {
            this.startFallbackSynth();
          }
        });
      }
      return true;
    } catch {
      return this.startFallbackSynth();
    }
  }

  public pause(byUser = true): void {
    this.playing = false;
    if (byUser) {
      this.userMuted = true;
    }
    this.clearFade();

    if (this.audioEl && !this.audioEl.paused) {
      this.audioEl.pause();
    }
    if (this.synthTimerId !== null) {
      window.clearInterval(this.synthTimerId);
      this.synthTimerId = null;
    }
  }

  public handleVisibilityChange(hidden: boolean): boolean {
    if (hidden) {
      if (this.playing) {
        this.pause(false);
      }
      return false;
    }
    if (!this.userMuted && !this.playing) {
      return this.start();
    }
    return this.playing;
  }

  public toggle(): boolean {
    if (this.playing) {
      this.pause(true);
      return false;
    }
    return this.start();
  }

  public isPlaying(): boolean {
    return this.playing;
  }
}

export const gamelanPlayer = new WeddingAudioPlayer();

/**
 * Music controller. Must be started from inside a tap handler so mobile browsers allow audio.
 * Uses /audio/instrumental.mp3 when present, otherwise a soft synthesised placeholder.
 */
const VOLUME = 0.5;
const FADE_IN = 3200; // ms

export class Music {
  private el: HTMLAudioElement | null = null;
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private bells: ReturnType<typeof setInterval> | null = null;
  private fadeTimer: ReturnType<typeof setInterval> | null = null;
  failed = false;
  started = false;
  muted = false;

  constructor(private src: string) {}

  /** Call synchronously inside the tap handler. */
  start(onFail: () => void) {
    this.started = true;
    if (this.src) {
      const a = (this.el = new Audio(this.src));
      a.loop = true;
      a.preload = 'auto';
      a.volume = 0;
      const p = a.play();
      if (p && p.catch) p.catch(() => { this.failed = true; this.muted = true; onFail(); });
      this.fade(VOLUME, FADE_IN);
      return;
    }
    try {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) throw new Error('no audio');
      const ctx = (this.ctx = new AC());
      const master = (this.master = ctx.createGain());
      master.gain.setValueAtTime(0, ctx.currentTime);
      master.gain.linearRampToValueAtTime(VOLUME, ctx.currentTime + FADE_IN / 1000);
      master.connect(ctx.destination);
      [[130.81, 0.09], [196.0, 0.06], [261.63, 0.035], [262.4, 0.025]].forEach(([f, v]) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine'; o.frequency.value = f; g.gain.value = v;
        o.connect(g); g.connect(master); o.start();
      });
      const notes = [523.25, 587.33, 659.25, 783.99, 880, 783.99, 659.25, 587.33];
      let i = 0;
      this.bells = setInterval(() => {
        if (ctx.state !== 'running') return;
        const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'triangle'; o.frequency.value = notes[i++ % notes.length];
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(0.07, t + 0.05);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 2.6);
        o.connect(g); g.connect(master); o.start(t); o.stop(t + 2.7);
      }, 1900);
      const p = ctx.resume();
      if (p && p.catch) p.catch(() => { this.failed = true; this.muted = true; onFail(); });
    } catch {
      this.failed = true; this.muted = true; onFail();
    }
  }

  private fade(to: number, ms: number, done?: () => void) {
    if (!this.el) return;
    const el = this.el;
    if (this.fadeTimer) clearInterval(this.fadeTimer);
    const from = el.volume, t0 = performance.now();
    this.fadeTimer = setInterval(() => {
      const k = Math.min(1, (performance.now() - t0) / ms);
      el.volume = Math.max(0, Math.min(1, from + (to - from) * k));
      if (k >= 1) { clearInterval(this.fadeTimer!); this.fadeTimer = null; done?.(); }
    }, 50);
  }

  setMuted(muted: boolean) {
    this.muted = muted;
    if (this.el) {
      if (muted) this.fade(0, 400, () => this.el?.pause());
      else { this.el.play().catch(() => {}); this.fade(VOLUME, 400); }
    } else if (this.ctx && this.master) {
      const t = this.ctx.currentTime, g = this.master.gain;
      if (!muted) this.ctx.resume();
      g.cancelScheduledValues(t); g.setValueAtTime(g.value, t);
      g.linearRampToValueAtTime(muted ? 0 : VOLUME, t + 0.4);
      if (muted) setTimeout(() => { if (this.muted) this.ctx?.suspend(); }, 450);
    }
  }

  /** Tab hidden / shown. */
  setHidden(hidden: boolean) {
    if (this.el) { if (hidden) this.el.pause(); else if (!this.muted && this.started) this.el.play().catch(() => {}); }
    if (this.ctx) { if (hidden) this.ctx.suspend(); else if (!this.muted) this.ctx.resume(); }
  }

  destroy() {
    if (this.bells) clearInterval(this.bells);
    if (this.fadeTimer) clearInterval(this.fadeTimer);
    this.el?.pause();
    this.ctx?.close();
  }
}

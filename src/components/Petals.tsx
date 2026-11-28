'use client';
import { useEffect, useRef } from 'react';

const COLORS = ['#E8A23A', '#E8A23A', '#C4636B'];

type P = { x: number; sp: number; sw: number; swSp: number; ph: number; rot: number; rotSp: number; w: number; h: number; c: string; a: number; y: number };

/** Falling marigold / rose petals along the page edges. Canvas, paused when tab hidden. */
export default function Petals() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let W = 0, H = 0, raf = 0, last = 0, running = false;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rnd = (a: number, b: number) => a + Math.random() * (b - a);
    let petals: P[] = [];

    const make = (initial: boolean): P => {
      const big = Math.random() > 0.5;
      const left = Math.random() > 0.5;
      return {
        x: (left ? rnd(0, 0.055) : rnd(0.915, 0.97)) * W,
        sp: (H + 80) / rnd(13, 22),
        sw: rnd(8, 14), swSp: rnd(0.2, 0.35), ph: rnd(0, 6.28),
        rot: rnd(0, 6.28), rotSp: rnd(-1, 1),
        w: big ? 13 : 8, h: big ? 16 : 10,
        c: COLORS[(Math.random() * COLORS.length) | 0],
        a: rnd(0.32, 0.65),
        y: initial ? rnd(-40, H) : -40,
      };
    };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      W = r.width; H = r.height;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = W < 600 ? 25 : 40;
      petals = Array.from({ length: n }, () => make(true));
    };

    const frame = (t: number) => {
      if (!running) return;
      const dt = Math.min(0.05, (t - last) / 1000 || 0.016);
      last = t;
      ctx.clearRect(0, 0, W, H);
      for (const p of petals) {
        p.y += p.sp * dt;
        p.rot += p.rotSp * dt;
        if (p.y > H + 40) Object.assign(p, make(false));
        const x = p.x + Math.sin(t / 1000 * p.swSp * 6.28 + p.ph) * p.sw;
        ctx.save();
        ctx.translate(x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.a;
        ctx.fillStyle = p.c;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.w / 2, p.h / 2, 0.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      raf = requestAnimationFrame(frame);
    };
    const start = () => { if (running) return; running = true; last = performance.now(); raf = requestAnimationFrame(frame); };
    const stop = () => { running = false; cancelAnimationFrame(raf); };
    const onVis = () => (document.hidden ? stop() : start());

    resize();
    start();
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('resize', resize);
    return () => { stop(); document.removeEventListener('visibilitychange', onVis); window.removeEventListener('resize', resize); };
  }, []);

  return <canvas ref={ref} className="petals" aria-hidden="true" />;
}

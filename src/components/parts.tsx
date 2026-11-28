'use client';
import { useEffect, useRef, useState } from 'react';
import { GANESHA_INNER, GARLAND_INNER, DIYA_INNER } from './art';

export function Rule({ width }: { width: number }) {
  return (
    <div data-reveal="rule" aria-hidden="true" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, margin: '12px auto 0', width }}>
      <span className="hl hl-l" />
      <span style={{ width: 5, height: 5, transform: 'rotate(45deg)', border: '1px solid var(--gold)' }} />
      <span className="hl hl-r" />
    </div>
  );
}

export function Ganesha({ width, height, stroke, image }: { width: number; height: number; stroke: number; image?: string }) {
  if (image) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={image} alt="Lord Ganesha" width={width} height={height} style={{ display: 'block', objectFit: 'contain' }} />;
  }
  return (
    <svg role="img" aria-label="Lord Ganesha, gold line art" width={width} height={height} viewBox="0 0 200 240"
      style={{ display: 'block', overflow: 'visible', color: 'var(--gold)' }}
      dangerouslySetInnerHTML={{ __html: GANESHA_INNER.replace('__SW__', String(stroke)) }} />
  );
}

export function Garland() {
  return <svg aria-hidden="true" width="300" height="64" viewBox="0 0 300 64" style={{ display: 'block', maxWidth: '100%' }} dangerouslySetInnerHTML={{ __html: GARLAND_INNER }} />;
}

export function Diya() {
  return <svg aria-hidden="true" width="26" height="30" viewBox="0 0 26 30" style={{ flex: 'none', overflow: 'visible' }} dangerouslySetInnerHTML={{ __html: DIYA_INNER }} />;
}

/** Two stacked digit pairs that cross-fade when the value changes. */
function Digits({ value }: { value: string }) {
  const [s, setS] = useState({ a: value, b: value, front: 'a' as 'a' | 'b' });
  useEffect(() => {
    setS((u) => {
      if (u[u.front] === value) return u;
      const back = u.front === 'a' ? 'b' : 'a';
      return { ...u, [back]: value, front: back } as typeof u;
    });
  }, [value]);
  return (
    <div aria-hidden="true" style={{ display: 'grid', fontFamily: 'var(--font-serif)', fontSize: 'var(--fs-count)', fontWeight: 500, lineHeight: 1, color: 'var(--maroon)', fontVariantNumeric: 'lining-nums tabular-nums' }}>
      <span className="num" data-on={s.front === 'a' ? '1' : '0'}>{s.a}</span>
      <span className="num" data-on={s.front === 'b' ? '1' : '0'}>{s.b}</span>
    </div>
  );
}

export function useCountdown(startIso: string) {
  const target = Date.parse(startIso);
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setLeft(target - Date.now());
    tick();
    const id = setInterval(tick, 1000);
    const onVis = () => { if (!document.hidden) tick(); };
    document.addEventListener('visibilitychange', onVis);
    return () => { clearInterval(id); document.removeEventListener('visibilitychange', onVis); };
  }, [target]);
  return left;
}

export function Countdown({ left }: { left: number | null }) {
  const s = Math.max(0, Math.floor((left ?? 0) / 1000));
  const p = (n: number) => String(n).padStart(2, '0');
  const units = [
    ['Days', p(Math.floor(s / 86400))],
    ['Hours', p(Math.floor(s / 3600) % 24)],
    ['Minutes', p(Math.floor(s / 60) % 60)],
    ['Seconds', p(s % 60)],
  ];
  return (
    <div data-reveal="" role="timer" aria-label={`${units[0][1]} days, ${units[1][1]} hours remaining`}
      style={{ alignSelf: 'stretch', display: 'grid', gridTemplateColumns: 'repeat(4,minmax(0,1fr))', gap: 'var(--sp-2)', marginTop: 'var(--sp-6)', padding: 'var(--sp-5) 0', background: 'var(--blush)', borderRadius: 'var(--radius-md)' }}>
      {units.map(([label, v]) => (
        <div key={label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--sp-1)', minWidth: 0 }}>
          <Digits value={v} />
          <p className="label">{label}</p>
        </div>
      ))}
    </div>
  );
}

export function useReveals(armed: boolean, scrollerRef: React.RefObject<HTMLElement | null>, rootRef: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!armed) return;
    const root = rootRef.current, scroller = scrollerRef.current;
    if (!root || !scroller || !('IntersectionObserver' in window)) return;
    root.setAttribute('data-anim', '1');
    const io = new IntersectionObserver((entries) => {
      let i = 0;
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        (e.target as HTMLElement).style.transitionDelay = i++ * 110 + 'ms';
        e.target.setAttribute('data-in', '');
        io.unobserve(e.target);
      });
    }, { root: scroller, threshold: 0.15 });
    root.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [armed, scrollerRef, rootRef]);
}

export const useLatest = <T,>(v: T) => { const r = useRef(v); r.current = v; return r; };

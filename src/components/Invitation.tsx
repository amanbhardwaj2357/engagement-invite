'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { content, TBD } from '@/content/invitation';
import { Music } from '@/lib/music';
import Petals from './Petals';
import { Rule, Ganesha, Garland, Diya, Countdown, useCountdown, useReveals } from './parts';
import { ARCH_INNER } from './art';

type Photo = { src: string; alt: string; exists: boolean };
type Ev = (typeof content.events.list)[number];
type Phase = 'closed' | 'bloom' | 'reveal' | 'open';

const T = { revealAt: 3000, openAt: 4000, reducedFade: 800, toast: 2800 };
const STEP = 278; // photo width 262 + gap 16

const isTbd = (s: string) => !s || s.includes('TBD');

function calendarUrl(ev: Ev) {
  if (!ev.calendar) return '';
  const { start, end, allDay } = ev.calendar;
  const clean = (s: string) => s.replace(/[-:]/g, '');
  const dates = allDay ? `${clean(start)}/${clean(end)}` : `${clean(start)}00/${clean(end)}00`;
  const loc = !isTbd(ev.venue) ? [ev.venue, !isTbd(ev.address) ? ev.address : ''].filter(Boolean).join(', ') : content.events.calendarCity;
  const q = new URLSearchParams({
    action: 'TEMPLATE',
    text: ev.title + content.events.calendarTitleSuffix,
    dates,
    location: loc,
    details: 'Time and venue to be confirmed.',
  });
  if (!allDay) q.set('ctz', 'Asia/Kolkata');
  return 'https://calendar.google.com/calendar/render?' + q.toString();
}

export default function Invitation({ photos, assets }: { photos: Photo[]; assets: { ganesha: string; music: string } }) {
  const [phase, setPhase] = useState<Phase>('closed');
  const [muted, setMuted] = useState(false);
  const [toast, setToast] = useState('');
  const [photo, setPhoto] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const musicRef = useRef<Music | null>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const left = useCountdown(content.eventStart);

  const started = phase === 'reveal' || phase === 'open';
  useReveals(started, scrollRef, rootRef);

  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const later = (fn: () => void, ms: number) => { timers.current.push(setTimeout(fn, ms)); };
  const say = useCallback((msg: string) => {
    clearTimeout(toastTimer.current);
    setToast(msg);
    toastTimer.current = setTimeout(() => setToast(''), T.toast);
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    const onVis = () => {
      el?.setAttribute('data-paused', document.hidden ? '1' : '0');
      musicRef.current?.setHidden(document.hidden);
    };
    document.addEventListener('visibilitychange', onVis);
    const ts = timers.current;
    return () => {
      document.removeEventListener('visibilitychange', onVis);
      ts.forEach(clearTimeout);
      clearTimeout(toastTimer.current);
      musicRef.current?.destroy();
    };
  }, []);

  const open = () => {
    if (phase !== 'closed') return;
    // Audio must start inside this tap so mobile browsers allow it.
    const m = (musicRef.current = new Music(assets.music));
    m.start(() => setMuted(true));
    if (reduced()) {
      setPhase('reveal');
      later(() => setPhase('open'), T.reducedFade + 200);
      return;
    }
    setPhase('bloom');
    later(() => setPhase('reveal'), T.revealAt);
    later(() => setPhase('open'), T.openAt);
  };

  const toggleMusic = () => {
    const m = musicRef.current;
    if (!m) return;
    if (m.failed) { say(content.toasts.musicUnavailable); return; }
    const next = !m.muted;
    m.setMuted(next);
    setMuted(next);
  };

  const goPhoto = (i: number) => {
    const n = Math.max(0, Math.min(photos.length - 1, i));
    trackRef.current?.scrollTo({ left: n * STEP, behavior: reduced() ? 'auto' : 'smooth' });
    setPhoto(n);
  };

  const rsvp = () => {
    const num = content.rsvp.whatsappNumber.replace(/\D/g, '');
    if (!num) { say(content.toasts.rsvp); return; }
    window.open(`https://wa.me/${num}?text=${encodeURIComponent(content.rsvp.message)}`, '_blank', 'noopener');
  };

  const title = left === null || left > 0 ? content.countdown.titleBefore : left > -86400000 ? content.countdown.titleDay : content.countdown.titleAfter;
  const c = content;

  return (
    <div className="inv" ref={rootRef} data-phase={phase}>
      <div className="grain" aria-hidden="true" />
      <Petals />

      <main className="scroll" ref={scrollRef} tabIndex={0} aria-label="Engagement invitation">
        <div className="page">
          {/* 1 INVOCATION + 2 NAMES */}
          <section aria-label="Invitation" className="sec" style={{ minHeight: 844, padding: '64px var(--sp-6) 0' }}>
            <div data-reveal="" style={{ width: 76 }}><Ganesha width={76} height={91} stroke={2.8} image={assets.ganesha} /></div>
            <p data-reveal="" style={{ margin: 'var(--sp-4) 0 0', fontSize: 21, fontWeight: 600, letterSpacing: '.04em', color: 'var(--maroon)' }}>{c.opening.mantra}</p>
            <Rule width={120} />
            <p data-reveal="" style={{ margin: 'var(--sp-6) 0 0', maxWidth: 300, fontSize: 'var(--fs-lead)', fontStyle: 'italic', fontWeight: 500, lineHeight: 1.5, textWrap: 'balance' }}>{c.invocation}</p>
            <h1 data-reveal="" style={{ margin: 'var(--sp-6) 0 0', display: 'flex', flexDirection: 'column', alignItems: 'center', fontWeight: 500, fontSize: 'var(--fs-display)', lineHeight: 1, color: 'var(--maroon)' }}>
              <span>{c.couple.first}</span>
              <span style={{ fontStyle: 'italic', fontWeight: 400, fontSize: 42, lineHeight: 1.2, color: 'var(--gold-ink)' }}>&amp;</span>
              <span>{c.couple.second}</span>
            </h1>
            <p data-reveal="" style={{ margin: 'var(--sp-6) 0 0', fontFamily: 'var(--font-sans)', fontSize: 17, fontWeight: 500, letterSpacing: '.1em', fontVariantCaps: 'small-caps' }}>{c.dateLine}</p>
            <Rule width={220} />
          </section>

          {/* 3 FAMILIES */}
          <section aria-label="Families" className="sec" style={{ padding: 'var(--sp-6) var(--sp-5) 0' }}>
            <h2 data-reveal="" className="h2">{c.families.heading}</h2>
            <Rule width={100} />
            <div style={{ alignSelf: 'stretch', display: 'flex', flexDirection: 'column', gap: 'var(--sp-4)', marginTop: 'var(--sp-6)' }}>
              <FamilyCard label={c.families.jaya.label}>
                <Name>{c.families.jaya.names[0]}</Name><Amp /><Name>{c.families.jaya.names[1]}</Name>
              </FamilyCard>
              <FamilyCard label={c.families.aman.label}>
                <Name>{c.families.aman.father}</Name><Amp />
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
                  <p style={{ margin: 0, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 8 }}>
                    <Diya /><Name inline>{c.families.aman.lateMother}</Name>
                  </p>
                  <p style={{ margin: 0, fontStyle: 'italic', fontSize: 17, color: 'var(--gold-ink)' }}>{c.families.aman.lateNote}</p>
                </div>
              </FamilyCard>
            </div>
          </section>

          {/* 4 EVENTS */}
          <section aria-label="Events" className="sec" style={{ padding: 'var(--sp-8) var(--sp-5) 0' }}>
            <p className="label">{c.events.kicker}</p>
            <h2 data-reveal="" className="h2">{c.events.heading}</h2>
            <Rule width={100} />
            <div style={{ alignSelf: 'stretch', display: 'flex', flexDirection: 'column', gap: 'var(--sp-5)', marginTop: 'var(--sp-6)' }}>
              {c.events.list.map((ev) => <EventCard key={ev.id} ev={ev} say={say} />)}
            </div>
            <p data-reveal="" style={{ margin: 'var(--sp-5) 0 0', fontFamily: 'var(--font-sans)', fontSize: 15, letterSpacing: '.1em', fontVariantCaps: 'small-caps' }}>
              Order of events: {c.events.orderOfEvents}<br />Dress code: {c.events.dressCode}
            </p>
          </section>

          {/* 5 GALLERY */}
          <section aria-label="Gallery" className="sec" style={{ padding: 'var(--sp-8) 0 0' }}>
            <h2 data-reveal="" className="h2">{c.gallery.heading}</h2>
            <Rule width={100} />
            <div data-reveal="" style={{ alignSelf: 'stretch', marginTop: 'var(--sp-6)' }}>
              <div className="track" ref={trackRef} tabIndex={0} aria-label="Couple photos, swipe to browse"
                onScroll={(e) => {
                  const n = Math.max(0, Math.min(photos.length - 1, Math.round(e.currentTarget.scrollLeft / STEP)));
                  if (n !== photo) setPhoto(n);
                }}
                style={{ display: 'flex', gap: 'var(--sp-4)', overflowX: 'auto', scrollSnapType: 'x mandatory', paddingInline: 'calc((100% - 262px) / 2)', touchAction: 'pan-x pan-y' }}>
                {photos.map((p, i) => (
                  <figure key={p.src} style={{ flex: 'none', width: 262, margin: 0, scrollSnapAlign: 'center' }}>
                    <div style={{ height: 360, padding: 7, border: '1px solid var(--gold)', borderRadius: '131px 131px var(--radius-sm) var(--radius-sm)' }}>
                      {p.exists ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={p.src} alt={p.alt} loading={i === 0 ? 'eager' : 'lazy'} decoding="async" width={248} height={346}
                          style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover', border: '1px solid var(--gold)', borderRadius: '124px 124px 4px 4px', background: 'var(--blush)' }} />
                      ) : (
                        <div role="img" aria-label={`Placeholder for couple photo ${i + 1}`} style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, border: '1px solid var(--gold)', borderRadius: '124px 124px 4px 4px', background: 'var(--blush)' }}>
                          <svg aria-hidden="true" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#7A5C1E" strokeWidth="1"><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="9" cy="10" r="1.8" /><path d="M4 18l5-5 3.5 3.5L16 12l4.5 5" /></svg>
                          <p className="label">Couple Photo {i + 1}</p>
                        </div>
                      )}
                    </div>
                  </figure>
                ))}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--sp-4)', marginTop: 'var(--sp-4)' }}>
                <RoundBtn label="Previous photo" onClick={() => goPhoto(photo - 1)}><path d="M15 5l-7 7 7 7" /></RoundBtn>
                <div aria-hidden="true" style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  {photos.map((p, i) => <span key={p.src} className="dot" data-on={photo === i ? '1' : '0'} />)}
                </div>
                <RoundBtn label="Next photo" onClick={() => goPhoto(photo + 1)}><path d="M9 5l7 7-7 7" /></RoundBtn>
              </div>
            </div>
          </section>

          {/* 6 COUNTDOWN */}
          <section aria-label="Countdown" className="sec" style={{ padding: 'var(--sp-8) var(--sp-5) 0' }}>
            <p className="label">{c.countdown.dateLabel}</p>
            <h2 data-reveal="" className="h2">{title}</h2>
            <Rule width={100} />
            <Countdown left={left} />
          </section>

          {/* 7 RSVP + CLOSING */}
          <section aria-label="RSVP" className="sec" style={{ padding: 'var(--sp-8) var(--sp-6) 56px' }}>
            <p data-reveal="" style={{ margin: 0, maxWidth: 300, fontSize: 26, fontStyle: 'italic', fontWeight: 500, lineHeight: 1.4, color: 'var(--maroon)', textWrap: 'balance' }}>{c.rsvp.closing}</p>
            <div data-reveal="" style={{ alignSelf: 'stretch', marginTop: 'var(--sp-6)' }}>
              <button type="button" className="btn btn-solid" onClick={rsvp} style={{ width: '100%', minHeight: 54, fontSize: 18, borderColor: 'var(--gold)' }}>{c.rsvp.button}</button>
              {!c.rsvp.whatsappNumber && <p className="label" style={{ margin: 'var(--sp-3) 0 0', letterSpacing: '.1em' }}>{c.rsvp.detailsLabel}</p>}
            </div>
            <div data-reveal="" style={{ marginTop: 'var(--sp-7)' }}><Garland /></div>
            <div data-reveal="" role="img" aria-label={`Monogram ${c.couple.monogram[0]} and ${c.couple.monogram[1]}`} style={{ display: 'flex', alignItems: 'center', gap: 'var(--sp-4)', marginTop: 'var(--sp-5)', fontSize: 40, fontWeight: 500, color: 'var(--maroon)' }}>
              <span>{c.couple.monogram[0]}</span><span style={{ width: 1, height: 40, background: 'var(--gold)' }} /><span>{c.couple.monogram[1]}</span>
            </div>
          </section>
        </div>
      </main>

      {started && (
        <button type="button" className="btn music" onClick={toggleMusic} aria-label={muted ? 'Unmute music' : 'Mute music'}>
          {muted ? (
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" /><path d="M16 9.5l5 5M21 9.5l-5 5" /></svg>
          ) : (
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" /><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11" /></svg>
          )}
        </button>
      )}

      <div role="status" aria-live="polite" style={{ position: 'absolute', zIndex: 40, left: 24, right: 24, bottom: 24, pointerEvents: 'none' }}>
        {toast && <div className="toast" style={{ padding: '14px 18px', borderRadius: 'var(--radius-md)', background: 'var(--maroon)', color: 'var(--ivory)', border: '1px solid var(--gold)', textAlign: 'center', fontSize: 18 }}>{toast}</div>}
      </div>

      {/* OPENING */}
      {phase !== 'open' && (
        <div className="cover">
          <div className="cover-stage">
            <svg aria-hidden="true" width="330" height="484" viewBox="0 0 300 440" style={{ display: 'block', overflow: 'visible', color: 'var(--gold)' }} dangerouslySetInnerHTML={{ __html: ARCH_INNER }} />
            <div className="warm" />
            <div style={{ position: 'absolute', left: 62, top: 140 }}>
              <div className="glow"><Ganesha width={206} height={247} stroke={1.7} image={assets.ganesha} /></div>
            </div>
          </div>
          <div className="bloom" /><div className="veil" />
          <div className="cue" aria-hidden="true">
            <span style={{ position: 'relative', width: 34, height: 34, display: 'block' }}>
              <span className="cue-ring" style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: '1px solid var(--gold)' }} />
              <span style={{ position: 'absolute', left: 13, top: 13, width: 8, height: 8, borderRadius: '50%', background: 'var(--gold)' }} />
            </span>
            <p className="label" style={{ color: '#E6CC8C', fontSize: 17, letterSpacing: '.24em' }}>{c.opening.tapLabel}</p>
          </div>
          <button type="button" aria-label="Tap to open the invitation" onClick={open} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, background: 'transparent', cursor: 'pointer' }} />
        </div>
      )}
    </div>
  );
}

function RoundBtn({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" aria-label={label} onClick={onClick} style={{ width: 44, height: 44, borderRadius: '50%', border: '1px solid var(--gold)', background: 'var(--ivory)', color: 'var(--maroon)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', padding: 0 }}>
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">{children}</svg>
    </button>
  );
}

function Name({ children, inline }: { children: React.ReactNode; inline?: boolean }) {
  const s = <span style={{ fontSize: 'var(--fs-name-sm)', fontWeight: 600, color: 'var(--charcoal)', lineHeight: 1.3 }}>{children}</span>;
  return inline ? s : <p style={{ margin: 0 }}>{s}</p>;
}
const Amp = () => <span aria-hidden="true" style={{ fontStyle: 'italic', fontSize: 18, color: 'var(--gold-ink)' }}>&amp;</span>;

function FamilyCard({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div data-reveal="" style={{ minHeight: 198, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 'var(--sp-3)', padding: 'var(--sp-5) var(--sp-4)', border: '1px solid var(--gold)', borderRadius: 'var(--radius-arch-soft) var(--radius-arch-soft) var(--radius-sm) var(--radius-sm)', background: 'var(--ivory)' }}>
      <p className="label">{label}</p>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--sp-1)' }}>{children}</div>
    </div>
  );
}

function EventCard({ ev, say }: { ev: Ev; say: (m: string) => void }) {
  const cal = calendarUrl(ev);
  const rows: [string, React.ReactNode][] = [
    ['Date', ev.date],
    ['Time', ev.time],
    ['Venue', <>{ev.venue}<br /><span style={{ fontSize: 17, fontWeight: 400 }}>Address {isTbd(ev.address) ? TBD : ev.address}</span></>],
  ];
  const directions = ev.mapsUrl
    ? <a className="btn btn-ghost" href={ev.mapsUrl} target="_blank" rel="noopener"><PinIcon />Directions</a>
    : <button type="button" className="btn btn-ghost" onClick={() => say(content.toasts.directions)}><PinIcon />Directions</button>;
  const calendar = cal
    ? <a className="btn btn-solid" href={cal} target="_blank" rel="noopener"><CalIcon />Add to Calendar</a>
    : <button type="button" className="btn btn-solid" onClick={() => say(content.toasts.calendar)}><CalIcon />Add to Calendar</button>;
  return (
    <article data-reveal="" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sp-4)', padding: 'var(--sp-5) var(--sp-4) var(--sp-4)', background: 'var(--ivory)', border: '1px solid var(--gold)', borderRadius: 'var(--radius-md)', boxShadow: 'inset 0 0 0 4px var(--ivory), inset 0 0 0 5px rgba(201,162,75,.45)' }}>
      <h3 style={{ margin: 0, fontSize: 28, fontWeight: 600, color: 'var(--maroon)' }}>{ev.title}</h3>
      <span aria-hidden="true" style={{ display: 'block', width: 40, height: 1, margin: '0 auto', background: 'var(--gold)' }} />
      <dl style={{ margin: 0, display: 'flex', flexDirection: 'column', gap: 'var(--sp-2)', padding: '0 var(--sp-2)' }}>
        {rows.map(([k, v]) => (
          <div key={k} style={{ display: 'grid', gridTemplateColumns: '72px minmax(0,1fr)', alignItems: 'baseline', gap: 12, textAlign: 'left' }}>
            <dt style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--fs-label)', letterSpacing: '.14em', fontVariantCaps: 'small-caps', color: 'var(--gold-ink)' }}>{k}</dt>
            <dd style={{ margin: 0, fontSize: 20, fontWeight: 500 }}>{v}</dd>
          </div>
        ))}
      </dl>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sp-2)' }}>{directions}{calendar}</div>
    </article>
  );
}

const PinIcon = () => <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.4" /></svg>;
const CalIcon = () => <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3.5" y="5" width="17" height="15.5" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4" /></svg>;

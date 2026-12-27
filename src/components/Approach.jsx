import { useEffect, useRef, useState } from 'react';
import { Underlined } from './Note.jsx';

const STEPS = [
  {
    title: 'Measure first',
    body: 'Before changing anything, I get a number I trust: latency benchmarks and k6 load tests for MySlate, 21 rolling 16-day forecasts for the forecaster, fault-injection runs for the file server.',
    example:
      'k6 ramped to 100 virtual users against the catalog API, and p95 took 13 s. A 20-client benchmark measured 7.7 s.',
  },
  {
    title: 'Fix the cause',
    body: (
      <>
        The catalog was slow because each request ran about 25 queries, one after another,{' '}
        <Underlined>not because the database was slow</Underlined>. The resume bug came from <code>readdir()</code> returning files in a different order after
        each reconnect.
      </>
    ),
    example:
      'One request ran about 25 queries in a row against a remote database. Three batched queries cut p95 to 1.1 s, and a cache took it to 118 ms.',
  },
  {
    title: 'Prove it, caveats included',
    body: 'Same scripts before and after, results committed, and the limits written down: single runs, cold-cache misses, a lab network.',
    example:
      'Same scripts after the fix: 118 ms p95 and 290 req/s. The limits are written down too: cache misses cost 0.5–0.7 s, and p99 still missed its 300 ms target.',
  },
];

const STORY_QUERY = '(min-width: 900px) and (prefers-reduced-motion: no-preference)';

function useMedia(query) {
  const [match, setMatch] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setMatch(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [query]);
  return match;
}

/*
 * Desktop: the section pins (CSS sticky) while you scroll through it. The steps light up one by
 * one, and each step's MySlate example writes itself into focus word by word.
 * No animation library: one scroll listener turns scroll position into progress.
 */
function Story() {
  const trackRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const span = rect.height - window.innerHeight;
      const p = span > 0 ? Math.min(1, Math.max(0, -rect.top / span)) : 0;
      setProgress(prev => (Math.abs(prev - p) > 0.002 || p === 0 || p === 1 ? p : prev));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const n = STEPS.length;
  const position = progress * n;
  const active = Math.min(n - 1, Math.floor(position));

  return (
    <div className="story-track" ref={trackRef} style={{ '--steps': n }}>
      <div className="story-sticky">
        <div className="wrap story-inner">
          <div className="section-head">
            <h2 id="approach-h">How I work</h2>
            <p className="lede">The same three steps run through every project on this page. Here they are on MySlate.</p>
          </div>
          <div className="story-stage">
            <ol className="story-rail" style={{ '--p': progress }}>
              {STEPS.map((s, i) => (
                <li key={s.title} className={i < active ? 'is-done' : i === active ? 'is-active' : ''}>
                  <span className="step-n" aria-hidden="true">
                    {i + 1}
                  </span>
                  <div>
                    <h3>{s.title}</h3>
                    {i === active && <p className="story-body">{s.body}</p>}
                  </div>
                </li>
              ))}
            </ol>
            <figure className="story-example">
              <figcaption>From MySlate</figcaption>
              {STEPS.map((s, i) => {
                const words = s.example.split(' ');
                const reveal = Math.min(1, Math.max(0, (position - i) / 0.75));
                const shown = Math.ceil(reveal * words.length);
                return (
                  <p key={s.title} className={`story-line${i === active ? ' is-active' : ''}`}>
                    <span className="story-tag">{s.title}</span>
                    <span className="sr-only">{s.example}</span>
                    <span aria-hidden="true">
                      {words.map((w, j) => (
                        <span key={j} className={j < shown ? 'w is-in' : 'w'}>
                          {w}{' '}
                        </span>
                      ))}
                    </span>
                  </p>
                );
              })}
            </figure>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Phones and reduced motion: the plain list, with a line that draws down through it. */
function List({ reduced }) {
  const listRef = useRef(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return undefined;
    if (reduced) {
      list.style.setProperty('--p', '1');
      list.querySelectorAll('.step').forEach(s => s.classList.add('is-lit'));
      return undefined;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = list.getBoundingClientRect();
      const start = window.innerHeight * 0.72;
      const p = Math.min(1, Math.max(0, (start - rect.top) / rect.height));
      list.style.setProperty('--p', p.toFixed(4));
      list.querySelectorAll('.step').forEach(step => {
        const at = (step.offsetTop + 14) / rect.height;
        step.classList.toggle('is-lit', p >= at);
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [reduced]);

  return (
    <div className="wrap">
      <div className="section-head">
        <h2 id="approach-h">How I work</h2>
        <p className="lede">The same three steps run through every project on this page.</p>
      </div>
      <ol className="steps" ref={listRef}>
        {STEPS.map((s, i) => (
          <li className="step" key={s.title}>
            <span className="step-n" aria-hidden="true">
              {i + 1}
            </span>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Approach({ reduced }) {
  const story = useMedia(STORY_QUERY) && !reduced;
  return (
    <section className={`section${story ? ' approach-story' : ''}`} id="approach" aria-labelledby="approach-h">
      {story ? <Story /> : <List reduced={reduced} />}
    </section>
  );
}

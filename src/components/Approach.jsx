import { useEffect, useRef } from 'react';
import { Underlined } from './Note.jsx';

const STEPS = [
  {
    title: 'Measure first',
    body: 'Before changing anything, I get a number I trust: latency benchmarks and k6 load tests for MySlate, 21 rolling 16-day forecasts for the forecaster, fault-injection runs for the file server.',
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
  },
  {
    title: 'Prove it, caveats included',
    body: 'Same scripts before and after, results committed, and the limits written down: single runs, cold-cache misses, a lab network.',
  },
];

export default function Approach({ reduced }) {
  const listRef = useRef(null);

  // A line draws down through the steps as you read; each step lights up when the line reaches it.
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
    <section className="section" id="approach" aria-labelledby="approach-h">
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
    </section>
  );
}

import { useEffect } from 'react';
import SpotlightCard from '../reactbits/SpotlightCard.jsx';
import RaceConsole, { useRace } from './Race.jsx';
import Note from './Note.jsx';
import Proof from './Proof.jsx';
import Stamp from './Stamp.jsx';
import { useFinePointer } from '../hooks.js';
import Figs from './Figs.jsx';
import { PROJECTS, ORDER } from '../data/projects.js';

// Short, readable stack per row; the full stack lives in each case study.
const ROW_STACK = {
  myslate: 'Java, Spring Boot, Python, React, PostgreSQL',
  'retail-forecasting': 'Python, LightGBM, SHAP, Streamlit, Gemini',
  'file-distribution': 'C, POSIX sockets and threads',
  stockvault: 'PostgreSQL, PL/pgSQL',
  sdac: 'PyTorch, k-d trees',
  'tcp-auction': 'C, POSIX threads, TCP',
};

export default function Work({ theme, reduced }) {
  const projects = ORDER.map(slug => PROJECTS.find(p => p.slug === slug));
  const race = useRace(projects.length);
  const fine = useFinePointer();
  const tilt = fine && !reduced;

  // Rows lean a few degrees toward the cursor, like a card lifted off the page.
  const onTilt = e => {
    const row = e.currentTarget;
    const r = row.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    row.style.setProperty('--ry', `${(x * 4).toFixed(2)}deg`);
    row.style.setProperty('--rx', `${(-y * 6).toFixed(2)}deg`);
  };
  const onTiltEnd = e => {
    e.currentTarget.style.setProperty('--ry', '0deg');
    e.currentTarget.style.setProperty('--rx', '0deg');
  };
  const { run } = race;

  // The hero link and the command palette start a run with a 'race' event.
  useEffect(() => {
    const onRace = e => run(e.detail === 'v2' ? 'v2' : 'v1');
    window.addEventListener('race', onRace);
    return () => window.removeEventListener('race', onRace);
  }, [run]);

  return (
    <section className="section" id="work" aria-labelledby="work-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="work-h">Work</h2>
          <p className="lede">
            Six projects, each with the thing I measured. Open one for the full write-up, including what the numbers
            don't prove.
          </p>
        </div>

        <Proof reduced={reduced} />

        <div className="race-wrap">
          <RaceConsole race={race} />
          <Note className="note-race" arrow="down-left">
            try v1 first, then v2
          </Note>
        </div>

        <SpotlightCard
          className="ledger-card"
          theme={theme}
          spotlightColor="#F2D64B"
          intensity={theme === 'dark' ? 0.12 : 0.9}
          spotlightSize={320}
          borderGlow={theme === 'dark' ? 0.5 : 0.8}
          style={{
            '--spotlight-card-surface': 'var(--raised)',
            '--spotlight-card-border': 'var(--rule)',
            '--spotlight-card-shadow': 'none',
          }}
        >
          <ul className="ledger" aria-busy={race.running}>
            {projects.map((p, i) => (
              <li key={p.slug} className={i >= race.loaded ? 'is-pending' : race.mode ? 'is-arrived' : undefined}>
                <a
                  className={`row${tilt ? ' can-tilt' : ''}`}
                  href={`#work/${p.slug}`}
                  data-slug={p.slug}
                  style={{ '--c': p.color }}
                  onPointerMove={tilt ? onTilt : undefined}
                  onPointerLeave={tilt ? onTiltEnd : undefined}
                >
                  <span className="row-main">
                    <Stamp name={p.slug} className="row-stamp" />
                    <span className="row-title">{p.title.replace(/:.*$/, '')}</span>
                    <span className="row-line">{p.line}</span>
                    <span className="row-stack">{ROW_STACK[p.slug]}</span>
                  </span>
                  <span className="row-result">
                    <span className="row-label">{p.result.label}</span>
                    <Figs before={p.result.before} after={p.result.after} />
                  </span>
                  <svg className="row-chevron" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                    <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </SpotlightCard>
      </div>
    </section>
  );
}

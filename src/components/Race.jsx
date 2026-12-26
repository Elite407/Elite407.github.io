import { useCallback, useEffect, useRef, useState } from 'react';
import Figs from './Figs.jsx';

/*
 * "Feel the 7.7 seconds": reload the project list the way MySlate's catalog loaded.
 * v1 replays the 5N+1 pattern at the measured p95 (7,742 ms); v2 replays the fix
 * (three batched queries and a cache hit) at 118 ms. Each project row stands in for a course.
 */

const V1_MS = 7742;
const V2_MS = 118;

const PER_COURSE = [
  id => `SELECT * FROM lecture WHERE course_id = ${id}`,
  id => `SELECT * FROM review WHERE course_id = ${id}`,
  id => `SELECT * FROM enrollment WHERE course_id = ${id}`,
  id => `SELECT * FROM bookmark WHERE course_id = ${id}`,
  id => `SELECT * FROM users WHERE id = :instructor_of_${id}`,
];

const buildPlan = (mode, rows) => {
  if (mode === 'v1') {
    const steps = [{ sql: 'SELECT * FROM course WHERE published = true', reveal: 0 }];
    for (let r = 0; r < rows; r++) {
      PER_COURSE.forEach((q, i) => steps.push({ sql: q(r + 1), reveal: i === PER_COURSE.length - 1 ? r + 1 : null }));
    }
    const each = V1_MS / steps.length;
    return { steps: steps.map((s, i) => ({ ...s, at: (i + 1) * each })), total: V1_MS };
  }
  return {
    steps: [
      { sql: 'SELECT c FROM Course c JOIN FETCH c.instructor', at: 34, reveal: 0 },
      { sql: 'SELECT course_id, count(*) FROM lecture GROUP BY course_id', at: 68, reveal: 0 },
      { sql: 'SELECT course_id, avg(rating) FROM review GROUP BY course_id', at: 100, reveal: 0 },
      { sql: 'cache: catalog snapshot stored', at: V2_MS, reveal: rows },
    ],
    total: V2_MS,
  };
};

export function useRace(rows) {
  const [mode, setMode] = useState(null); // 'v1' | 'v2' | null
  const [running, setRunning] = useState(false);
  const [loaded, setLoaded] = useState(rows);
  const [elapsed, setElapsed] = useState(0);
  const [queries, setQueries] = useState(0);
  const [sql, setSql] = useState('');
  const [results, setResults] = useState({}); // { v1: {ms, queries}, v2: {...} }
  const raf = useRef(0);

  const stop = useCallback(() => cancelAnimationFrame(raf.current), []);
  useEffect(() => stop, [stop]);

  const run = useCallback(
    next => {
      stop();
      const plan = buildPlan(next, rows);
      setMode(next);
      setRunning(true);
      setLoaded(0);
      setQueries(0);
      setElapsed(0);
      setSql('');
      const start = performance.now();
      let index = 0;
      const tick = now => {
        const t = now - start;
        while (index < plan.steps.length && plan.steps[index].at <= t) {
          const step = plan.steps[index];
          setSql(step.sql);
          if (!step.sql.startsWith('cache')) setQueries(q => q + 1);
          if (step.reveal !== null) setLoaded(step.reveal);
          index++;
        }
        if (t >= plan.total) {
          setElapsed(plan.total);
          setLoaded(rows);
          setRunning(false);
          const count = plan.steps.filter(s => !s.sql.startsWith('cache')).length;
          setResults(r => ({ ...r, [next]: { ms: plan.total, queries: count } }));
          return;
        }
        setElapsed(t);
        raf.current = requestAnimationFrame(tick);
      };
      raf.current = requestAnimationFrame(tick);
    },
    [rows, stop]
  );

  return { mode, running, loaded, elapsed, queries, sql, results, run };
}

const fmt = ms => (ms >= 1000 ? `${(ms / 1000).toFixed(2)} s` : `${Math.round(ms)} ms`);

export default function RaceConsole({ race }) {
  const { mode, running, elapsed, queries, sql, results, run } = race;
  const both = results.v1 && results.v2;

  return (
    <div className={`race${running ? ' is-running' : ''}`} id="race">
      <div className="race-top">
        <p className="race-intro">Load this list the way MySlate's catalog used to load, at the speed I measured.</p>
        <div className="race-buttons" role="group" aria-label="Load the list">
          <button type="button" className={`btn btn-sm${mode === 'v1' ? ' is-active' : ''}`} onClick={() => run('v1')}>
            Run v1: 5N+1 queries
          </button>
          <button type="button" className={`btn btn-sm${mode === 'v2' ? ' is-active' : ''}`} onClick={() => run('v2')}>
            Run v2: batched and cached
          </button>
        </div>
      </div>

      <div className="race-readout">
        <code className="race-sql" aria-hidden="true">
          {sql || (mode ? '' : 'waiting for a run…')}
        </code>
        <span className="race-stats" aria-hidden="true">
          <span className="race-q">{queries} {queries === 1 ? 'query' : 'queries'}</span>
          <span className={`race-time${mode === 'v1' ? ' is-slow' : mode === 'v2' ? ' is-fast' : ''}`}>{fmt(elapsed)}</span>
        </span>
      </div>

      <p className="race-result" aria-live="polite">
        {both ? (
          <>
            <Figs before={fmt(results.v1.ms)} after={fmt(results.v2.ms)} play />{' '}
            <span className="race-verdict">
              {results.v1.queries} queries became {results.v2.queries}. 65× faster at p95.
            </span>
          </>
        ) : running ? (
          ''
        ) : results.v1 ? (
          `v1 took ${fmt(results.v1.ms)} and ${results.v1.queries} queries. Now try v2.`
        ) : results.v2 ? (
          `v2 took ${fmt(results.v2.ms)} and ${results.v2.queries} queries. Try v1 to feel the difference.`
        ) : (
          ''
        )}
      </p>
    </div>
  );
}

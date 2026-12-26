import { useEffect, useRef, useState } from 'react';

/*
 * "The page profiles itself": real measurements of this visit from the browser's
 * Performance API, rated against Google's Web Vitals thresholds. Nothing leaves the browser.
 */

const fmtMs = ms => (ms == null ? '…' : ms >= 1000 ? `${(ms / 1000).toFixed(2)} s` : `${Math.round(ms)} ms`);
const rate = (value, good, poor) => (value == null ? 'wait' : value <= good ? 'good' : value <= poor ? 'ok' : 'poor');
const RATING = { good: 'good', ok: 'needs work', poor: 'slow', wait: 'measuring' };

function useVitals(fpsOn) {
  const [v, setV] = useState({ ttfb: null, fcp: null, lcp: null, cls: 0, kb: null, fps: null });

  useEffect(() => {
    const nav = performance.getEntriesByType('navigation')[0];
    const set = patch => setV(prev => ({ ...prev, ...patch }));
    if (nav) set({ ttfb: nav.responseStart });

    const observers = [];
    const watch = (type, fn) => {
      try {
        const po = new PerformanceObserver(list => fn(list.getEntries()));
        po.observe({ type, buffered: true });
        observers.push(po);
      } catch {
        /* entry type not supported in this browser */
      }
    };
    watch('paint', entries => {
      const fcp = entries.find(e => e.name === 'first-contentful-paint');
      if (fcp) set({ fcp: fcp.startTime });
    });
    watch('largest-contentful-paint', entries => {
      const last = entries[entries.length - 1];
      if (last) set({ lcp: last.startTime });
    });
    let cls = 0;
    watch('layout-shift', entries => {
      entries.forEach(e => {
        if (!e.hadRecentInput) cls += e.value;
      });
      set({ cls });
    });

    const weigh = () => {
      const bytes = [nav, ...performance.getEntriesByType('resource')].reduce((sum, e) => sum + (e?.transferSize || 0), 0);
      set({ kb: bytes / 1024 });
    };
    weigh();
    const t = window.setInterval(weigh, 2000);
    return () => {
      observers.forEach(o => o.disconnect());
      window.clearInterval(t);
    };
  }, []);

  // Frame rate, sampled only while the panel is open.
  useEffect(() => {
    if (!fpsOn) return undefined;
    let frames = 0;
    let start = performance.now();
    let raf = 0;
    const loop = () => {
      frames++;
      const now = performance.now();
      const span = now - start;
      if (span >= 1000) {
        const fps = Math.round((frames * 1000) / span);
        if (Number.isFinite(fps)) setV(prev => ({ ...prev, fps }));
        frames = 0;
        start = now;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [fpsOn]);

  return v;
}

export default function Profiler({ open, onToggle }) {
  const v = useVitals(open);
  const [ready, setReady] = useState(false);
  const panelRef = useRef(null);

  // Slide the pill in once the page has had its largest paint.
  useEffect(() => {
    if (v.lcp != null && !ready) {
      const t = window.setTimeout(() => setReady(true), 900);
      return () => window.clearTimeout(t);
    }
    return undefined;
  }, [v.lcp, ready]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = e => e.key === 'Escape' && onToggle(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onToggle]);

  const rows = [
    ['Server response', fmtMs(v.ttfb), rate(v.ttfb, 800, 1800), 'time to first byte'],
    ['First paint', fmtMs(v.fcp), rate(v.fcp, 1800, 3000), 'first contentful paint'],
    ['Largest paint', fmtMs(v.lcp), rate(v.lcp, 2500, 4000), 'largest contentful paint'],
    ['Layout shift', v.cls.toFixed(3), rate(v.cls, 0.1, 0.25), 'cumulative layout shift'],
    ['Data transferred', v.kb == null ? '…' : `${Math.round(v.kb)} KB`, rate(v.kb, 1600, 4000), 'this visit so far'],
    ['Frame rate', v.fps == null ? '…' : `${v.fps} fps`, v.fps == null ? 'wait' : v.fps >= 50 ? 'good' : v.fps >= 30 ? 'ok' : 'poor', 'live'],
  ];

  return (
    <div className={`profiler${ready ? ' is-ready' : ''}${open ? ' is-open' : ''}`}>
      {open && (
        <div className="profiler-panel" ref={panelRef} role="dialog" aria-label="This visit, measured live">
          <div className="profiler-head">
            <p className="profiler-title">This visit, measured on your device</p>
            <button className="icon-btn icon-btn-sm" type="button" aria-label="Close profiler" onClick={() => onToggle(false)}>
              <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <dl className="profiler-rows">
            {rows.map(([label, value, r, hint]) => (
              <div key={label} className={`is-${r}`}>
                <dt>
                  {label}
                  <span className="profiler-hint">{hint}</span>
                </dt>
                <dd>
                  <span className="profiler-val">{value}</span>
                  <span className="profiler-rate">{RATING[r]}</span>
                </dd>
              </div>
            ))}
          </dl>
          <p className="profiler-foot">
            Read from your browser's Performance API and rated against Google's Web Vitals thresholds. Nothing is sent
            anywhere.
          </p>
        </div>
      )}
      <button
        className="profiler-pill"
        type="button"
        aria-expanded={open}
        onClick={() => onToggle(!open)}
        tabIndex={ready ? 0 : -1}
      >
        <span className={`profiler-dot is-${rate(v.lcp, 2500, 4000)}`} aria-hidden="true" />
        <span className="profiler-pill-text">This page painted in </span>
        <b>{fmtMs(v.lcp)}</b>
      </button>
    </div>
  );
}

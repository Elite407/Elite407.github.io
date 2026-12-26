import { useRef } from 'react';
import { useInViewOnce } from '../hooks.js';

// p95 latency of GET /api/courses on MySlate v1, from the benchmark report in the repo.
const BEFORE_MS = 7742;
const AFTER_MS = 118;
const ZOOM = 40;

// Illustrative blocks: before, about 25 sequential queries per request; after, a cache hit.
const BEFORE_BLOCKS = 25;

export default function Trace() {
  const ref = useRef(null);
  const play = useInViewOnce(ref, '0px 0px -20% 0px');
  const afterPct = (AFTER_MS / BEFORE_MS) * 100;
  const zoomPct = Math.min(100, afterPct * ZOOM);

  return (
    <figure ref={ref} className={`trace${play ? ' is-playing' : ''}`}>
      <div className="trace-rows">
        <div className="trace-row">
          <span className="trace-label">Before</span>
          <span className="trace-track">
            <span className="trace-bar is-before" style={{ width: '100%' }}>
              {Array.from({ length: BEFORE_BLOCKS }, (_, i) => (
                <span key={i} className={i === 0 ? 'blk blk-list' : 'blk'} />
              ))}
            </span>
          </span>
          <span className="trace-val">7.7 s</span>
        </div>

        <div className="trace-row">
          <span className="trace-label">After</span>
          <span className="trace-track">
            <span className="trace-bar is-after" style={{ width: `${afterPct}%` }} />
          </span>
          <span className="trace-val">118 ms</span>
        </div>

        <div className="trace-row is-zoom">
          <span className="trace-label">After, {ZOOM}× zoom</span>
          <span className="trace-track">
            <span className="trace-bar is-after is-zoomed" style={{ width: `${zoomPct}%` }}>
              <span className="blk blk-cache" data-short="cache">served from cache</span>
            </span>
          </span>
          <span className="trace-val" />
        </div>

        <div className="trace-axis" aria-hidden="true">
          <span style={{ left: '0%' }}>0</span>
          <span style={{ left: `${(2000 / BEFORE_MS) * 100}%` }}>2 s</span>
          <span style={{ left: `${(4000 / BEFORE_MS) * 100}%` }}>4 s</span>
          <span style={{ left: `${(6000 / BEFORE_MS) * 100}%` }}>6 s</span>
        </div>
      </div>
      <p className="trace-verdict">
        <mark>65× faster</mark> at p95
      </p>
      <figcaption>
        p95 latency of the v1 course catalog API with 20 concurrent clients. Bar lengths are to scale; the blocks
        inside them are illustrative. Before, one request ran about 25 queries in sequence. After, 3 batched queries
        fill a cache, and most requests are served from it.
      </figcaption>
    </figure>
  );
}

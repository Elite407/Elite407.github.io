import { useRef } from 'react';
import { useInViewOnce } from '../hooks.js';
import { MOTIFS } from '../creative/Sigil.jsx';

// A loose, hand-drawn loop that overshoots where it closes, like a ballpoint circle.
const LOOP = 'M54 7 C 78 6, 95 25, 94 50 C 93 76, 74 95, 49 94 C 24 93, 6 74, 6 49 C 7 25, 27 6, 58 9';

/*
 * The professional mode's take on the creative sigils: the same emblem for each project,
 * drawn in blue ballpoint inside a hand-drawn circle. It draws itself when it scrolls into view.
 */
export default function Stamp({ name, className = '' }) {
  const ref = useRef(null);
  const drawn = useInViewOnce(ref, '0px 0px -10% 0px');
  const paths = MOTIFS[name] || [];
  return (
    <svg ref={ref} className={`stamp${drawn ? ' is-drawn' : ''} ${className}`} viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path pathLength="1" d={LOOP} className="stamp-loop" style={{ '--j': 0 }} />
      {paths.map((d, j) => (
        <path key={j} pathLength="1" d={d} style={{ '--j': j + 1 }} />
      ))}
    </svg>
  );
}

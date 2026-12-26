import { useRef } from 'react';
import { useInViewOnce } from '../hooks.js';

/*
 * Ballpoint margin notes that write themselves when they scroll into view.
 * Paths use pathLength="1" so one CSS dash animation draws any shape.
 */

const ARROWS = {
  left: { box: '0 0 80 40', body: 'M78 8 C 52 2, 22 10, 7 30', head: 'M5 17 L 6 31 L 19 29' },
  'down-left': { box: '0 0 60 70', body: 'M54 4 C 52 30, 34 50, 9 63', head: 'M6 49 L 8 64 L 22 61' },
  down: { box: '0 0 40 60', body: 'M22 3 C 30 20, 12 38, 20 56', head: 'M11 46 L 20 57 L 28 45' },
  up: { box: '0 0 40 60', body: 'M18 57 C 10 40, 30 22, 20 5', head: 'M11 15 L 20 4 L 28 16' },
};

function useDrawn() {
  const ref = useRef(null);
  const drawn = useInViewOnce(ref, '0px 0px -18% 0px');
  return [ref, drawn];
}

export default function Note({ children, arrow = 'left', className = '' }) {
  const [ref, drawn] = useDrawn();
  const a = ARROWS[arrow];
  return (
    <span ref={ref} className={`note note-arrow-${arrow}${drawn ? ' is-drawn' : ''} ${className}`} aria-hidden="true">
      <svg className="note-svg" viewBox={a.box} fill="none">
        <path pathLength="1" d={a.body} />
        <path pathLength="1" d={a.head} className="note-head" />
      </svg>
      <span className="note-text">{children}</span>
    </span>
  );
}

/** A loose pencil loop around inline content. */
export function Circled({ children, className = '' }) {
  const [ref, drawn] = useDrawn();
  return (
    <span ref={ref} className={`circled${drawn ? ' is-drawn' : ''} ${className}`}>
      {children}
      <svg className="circled-svg" viewBox="0 0 200 60" preserveAspectRatio="none" fill="none" aria-hidden="true">
        <path pathLength="1" d="M34 9 C 86 -1, 172 3, 193 22 C 207 41, 150 58, 96 56 C 40 54, 2 46, 6 28 C 9 14, 42 6, 74 5" />
      </svg>
    </span>
  );
}

/** A scribbled underline. */
export function Underlined({ children, className = '' }) {
  const [ref, drawn] = useDrawn();
  return (
    <span ref={ref} className={`underlined${drawn ? ' is-drawn' : ''} ${className}`}>
      {children}
      <svg className="underlined-svg" viewBox="0 0 200 12" preserveAspectRatio="none" fill="none" aria-hidden="true">
        <path pathLength="1" d="M2 8 C 40 3, 90 10, 130 5 S 185 3, 198 7" />
      </svg>
    </span>
  );
}

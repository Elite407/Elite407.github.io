import { useRef } from 'react';
import { useInViewOnce } from '../hooks.js';
import { Circled } from './Note.jsx';

/**
 * The page's signature notation: the old value struck through, a hand-drawn arrow,
 * and the new value under a highlighter. Draws itself when scrolled into view,
 * or when `play` turns true.
 */
export default function Figs({ before, after, size = 'md', play, circle = false, className = '', children }) {
  const ref = useRef(null);
  const seen = useInViewOnce(ref);
  const drawn = play ?? seen;

  return (
    <span ref={ref} className={`figs figs-${size}${drawn ? ' is-drawn' : ''}${className ? ` ${className}` : ''}`}>
      {before && (
        <>
          <s className="before">{before}</s>
          <svg className="arrow" aria-hidden="true">
            <use href="#arrow" />
          </svg>
          <span className="sr-only"> to </span>
        </>
      )}
      {circle ? (
        <Circled>
          <mark className="after">{children ?? after}</mark>
        </Circled>
      ) : (
        <mark className="after">{children ?? after}</mark>
      )}
    </span>
  );
}

export function ArrowSymbol() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <symbol id="arrow" viewBox="0 0 40 16">
        <path d="M2 9 C 12 6, 24 6, 35 8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M29 3 L 36 8 L 29 13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </symbol>
    </svg>
  );
}

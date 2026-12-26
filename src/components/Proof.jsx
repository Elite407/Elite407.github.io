import { useRef } from 'react';
import CountUp from '../reactbits/CountUp.jsx';
import Figs from './Figs.jsx';
import Note from './Note.jsx';
import { useInViewOnce } from '../hooks.js';

/*
 * The engineering proof, shown at the top of Work rather than on the first screen:
 * the MySlate result in the page's before/after notation, then three more results.
 * It draws itself when it scrolls into view.
 */
export default function Proof({ reduced }) {
  const ref = useRef(null);
  const seen = useInViewOnce(ref, '0px 0px -20% 0px');
  const on = reduced || seen;

  const feelIt = () => {
    document.getElementById('race')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
    window.setTimeout(() => window.dispatchEvent(new CustomEvent('race', { detail: 'v1' })), reduced ? 0 : 650);
  };

  return (
    <div className="proof-block" ref={ref}>
      <div className={`proof${on ? ' is-on' : ''}`}>
        <span className="proof-label">MySlate catalog API, p95 latency</span>
        <span className="proof-line">
          <Figs before="7.7 s" size="xl" play={on} circle>
            <CountUp from={7700} to={118} mode="roll" separator="," suffix=" ms" duration={1.3} easing="expo" trigger="load" startWhen={on} delay={0.5} />
          </Figs>
          {on && (
            <Note className="note-hero" arrow="left">
              same benchmark script, same database. only the code changed
            </Note>
          )}
        </span>
        <button type="button" className="feel-link" onClick={feelIt}>
          Feel the difference: load my project list the way v1 did
        </button>
      </div>

      <dl className={`proof-strip${on ? ' is-on' : ''}`}>
        <div>
          <dt>Retail forecast error, 16 days ahead, vs a 4-week average (MAE)</dt>
          <dd>
            <Figs before="86.2k" play={on}>
              <CountUp from={86.2} to={55.0} decimals={1} suffix="k" mode="roll" duration={1.2} delay={0.7} trigger="load" startWhen={on} />
            </Figs>
          </dd>
        </div>
        <div>
          <dt>File transfer at 2% injected faults</dt>
          <dd>
            <Figs before="0.05" play={on}>
              <CountUp from={0.05} to={1.34} decimals={2} suffix=" MB/s" mode="roll" duration={1.2} delay={0.85} trigger="load" startWhen={on} />
            </Figs>
          </dd>
        </div>
        <div>
          <dt>Codebook lookup in sDAC</dt>
          <dd>
            <Figs before="O(M)" after="O(log M)" play={on} />
          </dd>
        </div>
      </dl>
    </div>
  );
}

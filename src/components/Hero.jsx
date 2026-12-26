import { useEffect, useMemo, useState } from 'react';
import BlurText from '../reactbits/BlurText.jsx';
import CountUp from '../reactbits/CountUp.jsx';
import DotGrid from '../reactbits/DotGrid.jsx';
import Magnet from '../reactbits/Magnet.jsx';
import ClickSpark from '../reactbits/ClickSpark.jsx';
import Figs from './Figs.jsx';
import Note from './Note.jsx';
import { copyText, useFinePointer } from '../hooks.js';

const HEADLINE = 'I make backends and data pipelines faster, and I show the numbers.';
const EMAIL = 'pranamyasanghvi@gmail.com';

const DOTS = {
  light: { base: '#C3CCD8', active: '#14213D' },
  dark: { base: '#2A3A57', active: '#F2D64B' },
};

const supportsWebGL2 = () => {
  try {
    return !!document.createElement('canvas').getContext('webgl2');
  } catch {
    return false;
  }
};

export default function Hero({ theme, reduced, toast }) {
  // 0: headline arriving, 1: strike-through drawn, 2: number rolls and the strip follows.
  const [stage, setStage] = useState(reduced ? 2 : 0);
  const fine = useFinePointer();
  const webgl = useMemo(supportsWebGL2, []);

  useEffect(() => {
    if (stage !== 1) return undefined;
    const t = window.setTimeout(() => setStage(2), 420);
    return () => window.clearTimeout(t);
  }, [stage]);

  const onCopy = async () => {
    const ok = await copyText(EMAIL);
    toast(ok ? 'Email copied' : EMAIL);
  };

  const feelIt = () => {
    document.getElementById('race')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
    window.setTimeout(() => window.dispatchEvent(new CustomEvent('race', { detail: 'v1' })), reduced ? 0 : 650);
  };

  const magnet = { padding: 40, magnetStrength: 5, maxOffset: 6 };
  const dots = DOTS[theme];

  return (
    <section className={`hero${webgl ? ' has-dots' : ''}`} id="hero" aria-labelledby="headline">
      {webgl && (
        <DotGrid
          className="hero-dots"
          dotSize={3}
          gap={21}
          baseColor={dots.base}
          activeColor={dots.active}
          proximity={130}
          strength={0.8}
          shockRadius={240}
          shockStrength={3}
          swell={0.9}
          stretch={0.35}
          glow={theme === 'dark' ? 0.5 : 0.15}
          fade={0.35}
          mouseInteraction={fine && !reduced}
          clickShock={fine && !reduced}
          intro={!reduced}
        />
      )}

      <div className="wrap hero-inner">
        <figure className="portrait">
          <img src="/images/pranamya.jpg" alt="Pranamya Sanghvi" width="640" height="800" decoding="async" fetchPriority="high" />
        </figure>

        <div className="hero-text">
          <p className="hello">
            Hi, I'm Pranamya Sanghvi, a third-year B.Tech ICT student at DA-IICT looking for internships in backend and
            data engineering.
          </p>

          {reduced ? (
            <h1 className="headline" id="headline">
              {HEADLINE}
            </h1>
          ) : (
            <BlurText
              as="h1"
              id="headline"
              className="headline"
              text={HEADLINE}
              trigger="load"
              delay={55}
              stepDuration={0.32}
              blur={8}
              distance={18}
              onAnimationComplete={() => setStage(s => (s === 0 ? 1 : s))}
            />
          )}

          <div className={`proof${stage >= 1 ? ' is-on' : ''}`}>
            <span className="proof-label">MySlate catalog API, p95 latency</span>
            <span className="proof-line">
            <Figs before="7.7 s" size="xl" play={stage >= 1} circle>
              <CountUp
                from={7700}
                to={118}
                mode="roll"
                separator=","
                suffix=" ms"
                duration={1.3}
                easing="expo"
                trigger="load"
                startWhen={stage >= 2}
              />
            </Figs>
            {stage >= 2 && (
              <Note className="note-hero" arrow="left">
                same benchmark script, same database. only the code changed
              </Note>
            )}
            </span>
            <button type="button" className="feel-link" onClick={feelIt}>
              Feel the difference: load my project list at 7.7 s
            </button>
          </div>

          <div className="actions">
            <Magnet {...magnet} disabled={!fine}>
              <a className="btn btn-primary" href="#work">
                See my work
              </a>
            </Magnet>
            <Magnet {...magnet} disabled={!fine}>
              <a className="btn" href="/Pranamya_Sanghvi_Resume.pdf" target="_blank" rel="noopener">
                Resume
              </a>
            </Magnet>
            <Magnet {...magnet} disabled={!fine}>
              <ClickSpark
                sparkColor={['#F2D64B', theme === 'dark' ? '#E8ECF2' : '#14213D']}
                sparkCount={10}
                sparkRadius={26}
                sparkSize={9}
                style={{ display: 'inline-block', width: 'auto', height: 'auto' }}
              >
                <button className="btn btn-quiet" type="button" onClick={onCopy}>
                  Copy email
                </button>
              </ClickSpark>
            </Magnet>
          </div>
        </div>
      </div>

      <div className="wrap">
        <dl className={`proof-strip${stage >= 2 ? ' is-on' : ''}`}>
          <div>
            <dt>Retail forecast error, 16 days ahead, vs a 4-week average (MAE)</dt>
            <dd>
              <Figs before="86.2k" play={stage >= 2}>
                <CountUp from={86.2} to={55.0} decimals={1} suffix="k" mode="roll" duration={1.2} delay={0.15} trigger="load" startWhen={stage >= 2} />
              </Figs>
            </dd>
          </div>
          <div>
            <dt>File transfer at 2% injected faults</dt>
            <dd>
              <Figs before="0.05" play={stage >= 2}>
                <CountUp from={0.05} to={1.34} decimals={2} suffix=" MB/s" mode="roll" duration={1.2} delay={0.3} trigger="load" startWhen={stage >= 2} />
              </Figs>
            </dd>
          </div>
          <div>
            <dt>Codebook lookup in sDAC</dt>
            <dd>
              <Figs before="O(M)" after="O(log M)" play={stage >= 2} />
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

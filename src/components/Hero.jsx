import { useMemo, useState } from 'react';
import BlurText from '../reactbits/BlurText.jsx';
import DotGrid from '../reactbits/DotGrid.jsx';
import Magnet from '../reactbits/Magnet.jsx';
import ClickSpark from '../reactbits/ClickSpark.jsx';
import Hobbies from './Hobbies.jsx';
import Note from './Note.jsx';
import { EMAIL } from '../data/contact.js';
import { copyText, useFinePointer } from '../hooks.js';

const GREETING = "Hi, I'm Pranamya.";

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

/*
 * The first screen is about the person: who I am, what I like building, and what I do
 * away from the keyboard. The engineering numbers start in the Work section below.
 */
export default function Hero({ theme, reduced, toast }) {
  // 0: greeting arriving; 1: the rest of the intro and the sketches.
  const [stage, setStage] = useState(reduced ? 1 : 0);
  const fine = useFinePointer();
  const webgl = useMemo(supportsWebGL2, []);

  const onCopy = async () => {
    const ok = await copyText(EMAIL);
    toast(ok ? 'Email copied' : EMAIL);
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
        <div className="hero-text">
          {reduced ? (
            <h1 className="headline" id="headline">
              {GREETING}
            </h1>
          ) : (
            <BlurText
              as="h1"
              id="headline"
              className="headline"
              text={GREETING}
              trigger="load"
              delay={90}
              stepDuration={0.34}
              blur={8}
              distance={18}
              onAnimationComplete={() => setStage(1)}
            />
          )}

          <div className={`intro${stage >= 1 ? ' is-on' : ''}`}>
            <p className="intro-lead">I like building things that have to keep running, and figuring out why they break.</p>
            <p className="intro-sub">
              Third-year ICT student with a minor in Computational Science (ICT-CS) at DA-IICT, Gandhinagar. Away from the keyboard you'll find me on a badminton court,
              in the pool, watching cricket, or looking up at the night sky.
            </p>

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

        <div className="hero-visual">
          <figure className="portrait">
            <img src="/images/pranamya.jpg" alt="Pranamya Sanghvi" width="640" height="800" decoding="async" fetchPriority="high" />
          </figure>
          <Hobbies drawn={stage >= 1} />
        </div>
      </div>

      {stage >= 1 && (
        <div className="wrap hero-cue">
          <Note arrow="down" className="note-cue">
            the engineering is below
          </Note>
        </div>
      )}
    </section>
  );
}

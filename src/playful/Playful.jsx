import { useEffect, useRef, useState } from 'react';
import Sigil from './Sigil.jsx';
import Figs from '../components/Figs.jsx';
import Contact from '../components/Contact.jsx';
import { useInViewOnce } from '../hooks.js';
import { STYLES, RECORDS, CONCENTRATION, CORPS, GRADES } from './data.js';
import './playful.css';

/*
 * Playful mode: the same work, framed through Jujutsu Kaisen (domain, curses, grades)
 * and Demon Slayer (breathing styles, the corps, the crow). Every sigil is original.
 */

const NAV = [
  ['about', 'Breathing'],
  ['work', 'Records'],
  ['approach', 'Concentration'],
  ['experience', 'Corps'],
  ['grades', 'Grade'],
  ['contact', 'Crow'],
];

function Drawn({ as: Tag = 'div', className = '', children, ...rest }) {
  const ref = useRef(null);
  const drawn = useInViewOnce(ref, '0px 0px -10% 0px');
  return (
    <Tag ref={ref} className={`${className}${drawn ? ' is-drawn' : ''}`} {...rest}>
      {children}
    </Tag>
  );
}

function PlayTopbar({ onExit, onOpenPalette }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <header className={`p-topbar${scrolled ? ' is-scrolled' : ''}`}>
      <div className="wrap p-topbar-inner">
        <a className="p-wordmark" href="#top">
          Pranamya
        </a>
        <nav className="p-nav" aria-label="Sections">
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </nav>
        <div className="p-actions">
          <button className="icon-btn" type="button" onClick={onOpenPalette} aria-label="Open command palette">
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="2" />
              <path d="M16 16l4.5 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
          <button className="p-mode-btn" type="button" onClick={onExit}>
            Professional mode
          </button>
        </div>
      </div>
    </header>
  );
}

function Intro({ onExit }) {
  return (
    <section className="p-intro" id="hero" aria-labelledby="p-title">
      <div className="p-rings" aria-hidden="true">
        {[1, 2, 3, 4].map(i => (
          <span key={i} style={{ '--r': i }} />
        ))}
      </div>
      <span className="p-vertical" aria-hidden="true">
        領域展開
      </span>
      <div className="wrap p-intro-inner">
        <p className="p-eyebrow">
          <span className="p-kanji" aria-hidden="true">
            領域展開
          </span>
          Domain Expansion
        </p>
        <h1 className="p-title" id="p-title">
          Pranamya Sanghvi
        </h1>
        <p className="p-technique">
          Cursed technique: <strong>making slow systems fast.</strong>
        </p>
        <p className="p-sub">
          Third-year ICT student with a minor in Computational Science (ICT-CS) at DA-IICT. I exorcise slow queries, dropped connections and forecasts that can't beat an
          average.
        </p>
        <ul className="p-proof" aria-label="Three results">
          <li>
            <Figs before="7.7 s" after="118 ms" play />
          </li>
          <li>
            <Figs before="86.2k" after="55.0k" play />
          </li>
          <li>
            <Figs before="0.05" after="1.34 MB/s" play />
          </li>
        </ul>
        <div className="p-cta">
          <a className="btn btn-primary" href="#work">
            Read the exorcism records
          </a>
          <button className="btn" type="button" onClick={onExit}>
            Professional mode
          </button>
        </div>
      </div>
    </section>
  );
}

function Breathing() {
  return (
    <section className="section p-section" id="about" aria-labelledby="p-styles-h">
      <div className="wrap">
        <div className="section-head">
          <p className="p-eyebrow">
            <span className="p-kanji" aria-hidden="true">
              呼吸
            </span>
            Breathing styles
          </p>
          <h2 id="p-styles-h">Five styles, each with real forms</h2>
          <p className="lede">Every form is something I built. Pick one to read the project behind it.</p>
        </div>
        <div className="p-styles">
          {STYLES.map(style => (
            <Drawn as="article" key={style.id} className="p-style" style={{ '--c': style.color }}>
              <div className="p-style-head">
                <Sigil name={style.id} className="p-sigil" />
                <div>
                  <h3>{style.name}</h3>
                  <span className="p-style-kanji" aria-hidden="true">
                    {style.kanji}
                  </span>
                </div>
              </div>
              <ol className="p-forms">
                {style.forms.map(f => (
                  <li key={f.name}>
                    <a href={`#work/${f.slug}`}>
                      <span className="p-form-n">{f.form}</span>
                      <span className="p-form-name">{f.name}</span>
                      <span className="p-form-detail">{f.detail}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </Drawn>
          ))}
        </div>
      </div>
    </section>
  );
}

function Records() {
  return (
    <section className="section p-section" id="work" aria-labelledby="p-records-h">
      <div className="wrap">
        <div className="section-head">
          <p className="p-eyebrow">
            <span className="p-kanji" aria-hidden="true">
              祓除記録
            </span>
            Exorcism records
          </p>
          <h2 id="p-records-h">Six curses, six exorcisms</h2>
          <p className="lede">Each project, filed as the curse it removed. Open one for the full case study.</p>
        </div>
        <ul className="p-records">
          {RECORDS.map(r => (
            <Drawn as="li" key={r.slug}>
              <a className={`p-record grade-${r.grade.replace(/\s+/g, '-').toLowerCase()}`} href={`#work/${r.slug}`}>
                <span className="p-record-top">
                  <Sigil name={r.slug} className="p-sigil" />
                  <span className="p-grade">{r.grade}</span>
                </span>
                <span className="p-curse">{r.curse}</span>
                <span className="p-lore">{r.lore}</span>
                <span className="p-technique-line">
                  <span className="p-muted">Exorcised with</span> {r.technique}
                </span>
                <span className="p-result">
                  <span className="p-muted">{r.label}</span>
                  <Figs before={r.before} after={r.after} />
                </span>
                <span className="p-open">Read the record</span>
              </a>
            </Drawn>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Concentration() {
  return (
    <section className="section p-section" id="approach" aria-labelledby="p-conc-h">
      <div className="wrap">
        <div className="section-head">
          <p className="p-eyebrow">
            <span className="p-kanji" aria-hidden="true">
              全集中
            </span>
            Total Concentration
          </p>
          <h2 id="p-conc-h">How every exorcism goes</h2>
        </div>
        <ol className="p-conc">
          {CONCENTRATION.map((c, i) => (
            <Drawn as="li" key={c.name} className="p-conc-step">
              <span className="p-conc-n" aria-hidden="true">
                {i + 1}
              </span>
              <h3>{c.name}</h3>
              <p>{c.detail}</p>
            </Drawn>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Corps() {
  return (
    <section className="section p-section" id="experience" aria-labelledby="p-corps-h">
      <div className="wrap">
        <div className="section-head">
          <p className="p-eyebrow">
            <span className="p-kanji" aria-hidden="true">
              隊
            </span>
            The Corps
          </p>
          <h2 id="p-corps-h">Ranks I have held</h2>
        </div>
        <ul className="p-corps">
          {CORPS.map(c => (
            <Drawn as="li" key={c.title} className="p-corps-item">
              <Sigil name={c.sigil} className="p-sigil" />
              <div>
                <h3>{c.title}</h3>
                <p className="p-real">
                  {c.real}, {c.where}. {c.when}.
                </p>
                <p>{c.detail}</p>
              </div>
            </Drawn>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Grades() {
  const [cf, setCf] = useState(null);
  useEffect(() => {
    let alive = true;
    fetch('https://codeforces.com/api/user.info?handles=LogicsLord')
      .then(r => r.json())
      .then(j => {
        const max = j?.status === 'OK' ? j.result?.[0]?.maxRating : null;
        if (alive && max) setCf(String(max));
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);
  return (
    <section className="section p-section" id="grades" aria-labelledby="p-grades-h">
      <div className="wrap">
        <div className="section-head">
          <p className="p-eyebrow">
            <span className="p-kanji" aria-hidden="true">
              等級
            </span>
            Grade assessment
          </p>
          <h2 id="p-grades-h">Sorcerer grading report</h2>
        </div>
        <Drawn className="p-report">
          <dl className="p-grades">
            {GRADES.map(g => (
              <div key={g.label}>
                <dt>{g.label}</dt>
                <dd>{g.live && cf ? cf : g.value}</dd>
              </div>
            ))}
          </dl>
          <p className="p-verdict">
            Assessed grade: <mark>Special grade candidate</mark>
          </p>
        </Drawn>
      </div>
    </section>
  );
}

export default function Playful({ theme, toast, onExit, onOpenPalette }) {
  return (
    <div className="playful">
      <PlayTopbar onExit={onExit} onOpenPalette={onOpenPalette} />
      <main id="top">
        <Intro onExit={onExit} />
        <Breathing />
        <Records />
        <Concentration />
        <Corps />
        <Grades />
        <div className="p-crow-wrap">
          <Sigil name="crow" className="p-sigil p-crow" />
          <Contact
            theme={theme}
            toast={toast}
            title="Send a crow"
            lede="Internships, collaborations or a curse that needs exorcising. Every crow gets a reply."
            submitLabel="Send the crow"
            sendingLabel="The crow is flying…"
          />
        </div>
      </main>
      <footer className="footer">
        <div className="wrap footer-inner">
          <p>© 2026 Pranamya Sanghvi. Sigils drawn for this site.</p>
          <button className="p-mode-btn" type="button" onClick={onExit}>
            Professional mode
          </button>
        </div>
      </footer>
    </div>
  );
}

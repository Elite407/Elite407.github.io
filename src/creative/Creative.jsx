import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Domain3D, { setDomain } from './Domain3D.jsx';
import Sigil from './Sigil.jsx';
import Figs from '../components/Figs.jsx';
import Contact from '../components/Contact.jsx';
import DecryptedText from '../reactbits/DecryptedText.jsx';
import CircularText from '../reactbits/CircularText.jsx';
import Galaxy from '../reactbits/Galaxy.jsx';
import ScrollStack, { ScrollStackItem } from '../reactbits/ScrollStack.jsx';
import ScrollVelocity from '../reactbits/ScrollVelocity.jsx';
import ScrollReveal from '../reactbits/ScrollReveal.jsx';
import TiltedCard from '../reactbits/TiltedCard.jsx';
import { STYLES, RECORDS, CORPS, GRADES } from './data.js';
import './creative.css';

gsap.registerPlugin(ScrollTrigger);

/*
 * Creative mode: the same work, told through Jujutsu Kaisen (the domain, curses, grades)
 * and Demon Slayer (breathing styles, the corps, the crow). A 3D medallion travels with the
 * scroll; every sigil on it is original, and every project and number is the real one.
 */

const NAV = [
  ['about', 'Breathing'],
  ['work', 'Records'],
  ['experience', 'Corps'],
  ['grades', 'Grade'],
  ['contact', 'Crow'],
];

function useViewport() {
  const read = () => ({ w: window.innerWidth, h: window.innerHeight });
  const [size, setSize] = useState(read);
  useEffect(() => {
    const onResize = () => setSize(read());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return size;
}

function Topbar({ onExit, onOpenPalette }) {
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

function Intro({ reduced, onExit }) {
  const { w, h } = useViewport();
  // Fit the orbiting text to the smaller side, so it never overflows a narrow phone.
  const ring = Math.round(Math.min(h * 0.62, w * 0.9, 560));
  return (
    <section className="c-intro" id="hero" aria-labelledby="c-title">
      <div className="c-galaxy" aria-hidden="true">
        <Galaxy
          hueShift={250}
          density={1.1}
          glowIntensity={0.35}
          saturation={0.55}
          starSpeed={0.4}
          speed={0.8}
          twinkleIntensity={0.4}
          rotationSpeed={0.05}
          mouseRepulsion
          repulsionStrength={1.6}
          disableAnimation={reduced}
          transparent
        />
      </div>
      <div className="c-orbit" aria-hidden="true">
        <CircularText
          text="DOMAIN EXPANSION • INFINITE COMPUTATION • "
          size={ring}
          fontSize={Math.max(13, Math.round(ring / 30))}
          fontWeight={700}
          letterSpacing={2}
          spinDuration={reduced ? 0 : 36}
          onHover="speedUp"
          color="rgba(237,233,254,.75)"
        />
      </div>
      <div className="wrap c-intro-inner">
        <p className="p-eyebrow">
          <span className="p-kanji" aria-hidden="true">
            領域展開
          </span>
          Domain Expansion
        </p>
        <h1 className="p-title c-title" id="c-title">
          <span className="sr-only">Pranamya Sanghvi</span>
          <span aria-hidden="true">
            {reduced ? (
              'Pranamya Sanghvi'
            ) : (
              <DecryptedText text="PRANAMYA SANGHVI" animateOn="view" sequential speed={45} revealDirection="start" characters="領域展開呼吸祓除記録ABCDEFGHIJKLMNOPQRSTUVWXYZ" />
            )}
          </span>
        </h1>
        <p className="p-technique">
          Cursed technique: <strong>making slow systems fast.</strong>
        </p>
        <p className="p-sub">
          Third-year ICT student at DA-IICT. I exorcise slow queries, dropped connections and forecasts that can't beat an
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
          <a className="btn btn-primary" href="#about">
            Enter the domain
          </a>
          <button className="btn" type="button" onClick={onExit}>
            Professional mode
          </button>
        </div>
      </div>
      <p className="c-scroll-hint" aria-hidden="true">
        scroll to dive in
      </p>
    </section>
  );
}

/* Desktop: the section pins and the medallion flips through each style as you scroll. */
function Breathing({ active, pinned }) {
  const style = STYLES[active];
  return (
    <section className={`section c-breath${pinned ? ' is-pinned' : ''}`} id="about" aria-labelledby="c-breath-h">
      <div className="wrap c-breath-inner">
        <div className="c-breath-head">
          <p className="p-eyebrow">
            <span className="p-kanji" aria-hidden="true">
              呼吸
            </span>
            Breathing styles
          </p>
          <h2 id="c-breath-h">{pinned ? 'Scroll to change style' : 'Five styles, each with real forms'}</h2>
        </div>

        {pinned ? (
          <div className="c-breath-stage" style={{ '--c': style.color }}>
            <ol className="c-breath-steps" aria-label="Styles">
              {STYLES.map((s, i) => (
                <li key={s.id} className={i === active ? 'is-active' : i < active ? 'is-done' : ''} style={{ '--c': s.color }}>
                  <span className="c-step-dot" aria-hidden="true" />
                  {s.name}
                </li>
              ))}
            </ol>
            <article className="c-breath-panel" key={style.id} aria-live="polite">
              <span className="c-breath-kanji" aria-hidden="true">
                {style.kanji}
              </span>
              <h3>{style.name}</h3>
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
            </article>
          </div>
        ) : (
          <div className="p-styles">
            {STYLES.map(s => (
              <article key={s.id} className="p-style is-drawn" style={{ '--c': s.color }}>
                <div className="p-style-head">
                  <Sigil name={s.id} className="p-sigil" />
                  <div>
                    <h3>{s.name}</h3>
                    <span className="p-style-kanji" aria-hidden="true">
                      {s.kanji}
                    </span>
                  </div>
                </div>
                <ol className="p-forms">
                  {s.forms.map(f => (
                    <li key={f.name}>
                      <a href={`#work/${f.slug}`}>
                        <span className="p-form-n">{f.form}</span>
                        <span className="p-form-name">{f.name}</span>
                        <span className="p-form-detail">{f.detail}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function Records() {
  return (
    <section className="section c-records" id="work" aria-labelledby="c-records-h">
      <div className="wrap">
        <div className="section-head">
          <p className="p-eyebrow">
            <span className="p-kanji" aria-hidden="true">
              祓除記録
            </span>
            Exorcism records
          </p>
          <h2 id="c-records-h">Six curses, six exorcisms</h2>
          <p className="lede">Each project, filed as the curse it removed. They stack as you scroll; open one for the full case study.</p>
        </div>
      </div>
      <ScrollStack useWindowScroll smoothScroll={false} itemDistance={60} itemStackDistance={22} stackPosition="18%" baseScale={0.88} itemScale={0.025} dimAmount={0.35} holdDistance={120}>
        {RECORDS.map(r => (
          <ScrollStackItem key={r.slug} itemClassName={`c-record grade-${r.grade.replace(/\s+/g, '-').toLowerCase()}`}>
            <a className="c-record-link" href={`#work/${r.slug}`}>
              <span className="c-record-side">
                <Sigil name={r.slug} className="p-sigil c-record-sigil" />
                <span className="p-grade">{r.grade}</span>
              </span>
              <span className="c-record-main">
                <span className="p-curse">{r.curse}</span>
                <span className="p-lore">{r.lore}</span>
                <span className="p-technique-line">
                  <span className="p-muted">Exorcised with</span> {r.technique}
                </span>
                <span className="p-result">
                  <span className="p-muted">{r.label}</span>
                  <Figs before={r.before} after={r.after} play />
                </span>
                <span className="p-open">Read the record</span>
              </span>
            </a>
          </ScrollStackItem>
        ))}
      </ScrollStack>
    </section>
  );
}

function Concentration({ reduced }) {
  const line = 'Measure first. Fix the cause, not the symptom. Prove it with the same script, and write the limits down.';
  return (
    <section className="section c-conc" id="approach" aria-labelledby="c-conc-h">
      <div className="wrap">
        <p className="p-eyebrow">
          <span className="p-kanji" aria-hidden="true">
            全集中
          </span>
          Total Concentration
        </p>
        <h2 id="c-conc-h" className="sr-only">
          How every exorcism goes
        </h2>
        {reduced ? (
          <p className="c-conc-line">{line}</p>
        ) : (
          <ScrollReveal containerClassName="c-conc-reveal" textClassName="c-conc-line" baseOpacity={0.12} blurStrength={6} baseRotation={2}>
            {line}
          </ScrollReveal>
        )}
      </div>
    </section>
  );
}

function Corps() {
  return (
    <section className="section" id="experience" aria-labelledby="c-corps-h">
      <div className="wrap">
        <div className="section-head">
          <p className="p-eyebrow">
            <span className="p-kanji" aria-hidden="true">
              隊
            </span>
            The Corps
          </p>
          <h2 id="c-corps-h">Ranks I have held</h2>
          <p className="lede">Tilt a card, then click it to see the real title on the back.</p>
        </div>
        <ul className="c-corps">
          {CORPS.map(c => (
            <li key={c.title}>
              <TiltedCard
                containerHeight="300px"
                containerWidth="100%"
                imageHeight="300px"
                imageWidth="100%"
                rotateAmplitude={14}
                scaleOnHover={1.03}
                glare={0.35}
                glareColor="#a46bff"
                showTooltip={false}
                captionText={`${c.title}: show the real title`}
                radius={20}
                className="c-tilt"
                backContent={
                  <div className="c-card c-card-back">
                    <p className="c-card-kicker">Real title</p>
                    <h3>{c.real}</h3>
                    <p className="p-real">
                      {c.where}. {c.when}.
                    </p>
                    <p>{c.detail}</p>
                  </div>
                }
              >
                <div className="c-card c-card-front">
                  <Sigil name={c.sigil} className="p-sigil c-card-sigil" />
                  <h3>{c.title}</h3>
                  <p className="c-card-hint">Click to flip</p>
                </div>
              </TiltedCard>
            </li>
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
    <section className="section" id="grades" aria-labelledby="c-grades-h">
      <div className="wrap">
        <div className="section-head">
          <p className="p-eyebrow">
            <span className="p-kanji" aria-hidden="true">
              等級
            </span>
            Grade assessment
          </p>
          <h2 id="c-grades-h">Sorcerer grading report</h2>
        </div>
        <div className="p-report">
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
        </div>
      </div>
    </section>
  );
}

export default function Creative({ theme, reduced, toast, onExit, onOpenPalette }) {
  const rootRef = useRef(null);
  const [active, setActive] = useState(0);
  // Decide up front whether the breathing section pins, so ScrollTrigger measures the right layout.
  const [pinned, setPinned] = useState(
    () => window.matchMedia('(min-width: 900px) and (prefers-reduced-motion: no-preference)').matches
  );

  // The medallion shows the sigil of whichever breathing style is active.
  useEffect(() => {
    if (pinned) setDomain({ sigil: STYLES[active].id, color: STYLES[active].color });
  }, [active, pinned]);

  useEffect(() => {
    setDomain({ x: 0.42, zoom: 0, scale: 1, opacity: 1, sigil: 'domain', color: '#a46bff' });
    return () => setDomain({ x: 0.42, zoom: 0, scale: 1, opacity: 1, sigil: 'domain', color: '#a46bff' });
  }, []);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add(
        {
          desktop: '(min-width: 900px) and (prefers-reduced-motion: no-preference)',
          other: '(max-width: 899px), (prefers-reduced-motion: reduce)',
        },
        context => {
          const { desktop } = context.conditions;
          setPinned(Boolean(desktop));
          requestAnimationFrame(() => ScrollTrigger.refresh());

          // Intro: scrolling dives the camera into the domain.
          ScrollTrigger.create({
            trigger: '.c-intro',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
            onUpdate: s => {
              rootRef.current?.style.setProperty('--dive', s.progress.toFixed(3));
              // Only steer the camera while the intro is on screen, so later sections own it.
              if (s.isActive) setDomain({ zoom: s.progress, opacity: 1 });
            },
            onLeave: () => setDomain({ zoom: 0 }),
            onLeaveBack: () => setDomain({ x: 0.42, zoom: 0, sigil: 'domain', color: '#a46bff', scale: 1 }),
          });

          if (desktop) {
            // Breathing: pin, then let scroll progress choose the style.
            ScrollTrigger.create({
              trigger: '.c-breath',
              start: 'top top',
              end: () => `+=${window.innerHeight * STYLES.length * 0.85}`,
              pin: true,
              scrub: true,
              onUpdate: s => setActive(Math.min(STYLES.length - 1, Math.floor(s.progress * STYLES.length))),
              onEnter: () => setDomain({ x: 0.5, zoom: 0, scale: 1.05, opacity: 1 }),
              onEnterBack: () => setDomain({ x: 0.5, zoom: 0, scale: 1.05, opacity: 1 }),
              onLeave: () => setDomain({ x: 0.82, scale: 0.55, opacity: 0.22, sigil: 'domain', color: '#a46bff' }),
              onLeaveBack: () => setDomain({ x: 0.42, scale: 1, sigil: 'domain', color: '#a46bff' }),
            });
          } else {
            ScrollTrigger.create({
              trigger: '.c-breath',
              start: 'top 70%',
              onEnter: () => setDomain({ opacity: 0.2 }),
              onLeaveBack: () => setDomain({ opacity: 1 }),
            });
          }
          return () => setPinned(false);
        }
      );
    }, rootRef);
    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <div className="playful creative" ref={rootRef}>
      <Domain3D reduced={reduced} />
      <Topbar onExit={onExit} onOpenPalette={onOpenPalette} />
      <main id="top">
        <Intro reduced={reduced} onExit={onExit} />
        <Breathing active={active} pinned={pinned} />
        <Records />
        <div className="c-velocity" aria-hidden="true">
          <ScrollVelocity
            texts={['Batched queries • Rolling forecasts • Byte-offset resume • k-d tree strike • ', 'Caffeine cache • SHAP sight • PL/pgSQL triggers • POSIX threads • ']}
            velocity={reduced ? 0 : 60}
            numCopies={4}
            fadeEdges
            skewWithVelocity={reduced ? 0 : 8}
            outlineAlternate
          />
        </div>
        <Concentration reduced={reduced} />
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
          <p>© 2026 Pranamya Sanghvi. Sigils and medallion made for this site.</p>
          <button className="p-mode-btn" type="button" onClick={onExit}>
            Professional mode
          </button>
        </div>
      </footer>
    </div>
  );
}

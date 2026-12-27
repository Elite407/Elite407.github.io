import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Topbar from './components/Topbar.jsx';
import Hero from './components/Hero.jsx';
import Work from './components/Work.jsx';
import Approach from './components/Approach.jsx';
import Experience from './components/Experience.jsx';
import About from './components/About.jsx';
import Contact from './components/Contact.jsx';
import CaseSheet from './components/CaseSheet.jsx';
import Palette from './components/Palette.jsx';
import Profiler from './components/Profiler.jsx';
import ClickSpark from './reactbits/ClickSpark.jsx';
import { EMAIL } from './data/contact.js';
import { ArrowSymbol } from './components/Figs.jsx';
import { PROJECTS } from './data/projects.js';
import { copyText, useReducedMotion, useTheme, useToast } from './hooks.js';

// Creative mode loads only when someone switches to it, so the professional site stays light.
const loadCreative = () => import('./creative/Creative.jsx');
const Creative = lazy(loadCreative);

const MODE_KEY = 'site-mode';
const initialMode = () => {
  // 'playful' is the old name; links and saved choices that use it still open creative mode.
  const param = new URLSearchParams(window.location.search).get('mode');
  if (param === 'creative' || param === 'playful') return 'creative';
  if (param === 'professional') return 'pro';
  const saved = localStorage.getItem(MODE_KEY);
  return saved === 'creative' || saved === 'playful' ? 'creative' : 'pro';
};

const slugFromHash = () => {
  const m = window.location.hash.match(/^#work\/([\w-]+)$/);
  return m && PROJECTS.some(p => p.slug === m[1]) ? m[1] : null;
};

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const reduced = useReducedMotion();
  const { message, shown, show: toast } = useToast();

  // Professional or creative. Remembered, and shareable as ?mode=creative.
  const [mode, setMode] = useState(initialMode);
  const [veil, setVeil] = useState(null);
  useEffect(() => {
    document.documentElement.setAttribute('data-mode', mode);
    localStorage.setItem(MODE_KEY, mode);
    const url = new URL(window.location.href);
    if (mode === 'creative') url.searchParams.set('mode', 'creative');
    else url.searchParams.delete('mode');
    window.history.replaceState(window.history.state, '', url);
  }, [mode]);

  // Switching plays a Domain Expansion: a circle of energy opens from the button, the site
  // changes underneath it, then the veil fades. Reduced motion switches straight away.
  const switchMode = useCallback(
    (target, event) => {
      if (target === mode || veil) return;
      if (target === 'creative') loadCreative();
      const rect = event?.currentTarget?.getBoundingClientRect?.();
      const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 60;
      const y = rect ? rect.top + rect.height / 2 : 34;
      if (reduced) {
        setMode(target);
        window.scrollTo({ top: 0, behavior: 'instant' });
        return;
      }
      setVeil({ x, y, target, phase: 'cover' });
      window.setTimeout(() => {
        setMode(target);
        window.scrollTo({ top: 0, behavior: 'instant' });
        setVeil(v => v && { ...v, phase: 'reveal' });
      }, 720);
      window.setTimeout(() => setVeil(null), 1420);
    },
    [mode, veil, reduced]
  );

  // Each case study has its own address (#work/<slug>): it can be shared, and Back closes it.
  const [openSlug, setOpenSlug] = useState(null);
  const openRef = useRef(null);
  const pushedRef = useRef(false); // true when the open case study has its own history entry
  const returnFocus = useRef(null);
  const lastOpen = useRef(null);

  const open = useCallback(slug => {
    if (!openRef.current) returnFocus.current = document.activeElement;
    openRef.current = slug;
    lastOpen.current = slug;
    setOpenSlug(slug);
  }, []);

  useEffect(() => {
    const initial = slugFromHash();
    if (initial) {
      document.getElementById('work')?.scrollIntoView({ behavior: 'instant' });
      pushedRef.current = false;
      open(initial);
    }
    const onHash = () => {
      const slug = slugFromHash();
      if (slug) {
        if (!openRef.current) pushedRef.current = true;
        open(slug);
      } else if (openRef.current) {
        pushedRef.current = false;
        openRef.current = null;
        setOpenSlug(null);
      }
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [open]);

  const close = useCallback(() => {
    if (pushedRef.current) {
      window.history.back(); // the hashchange handler closes it
    } else {
      window.history.replaceState(null, '', '#work');
      openRef.current = null;
      setOpenSlug(null);
    }
  }, []);

  const navigate = useCallback(
    slug => {
      window.history.replaceState(null, '', `#work/${slug}`);
      open(slug);
    },
    [open]
  );

  // Case studies open as ink spreading from where you clicked (or from the focused row, by keyboard).
  useEffect(() => {
    const root = document.documentElement;
    const setInk = (x, y) => {
      root.style.setProperty('--ink-x', `${Math.round(x)}px`);
      root.style.setProperty('--ink-y', `${Math.round(y)}px`);
    };
    const onPointer = e => setInk(e.clientX, e.clientY);
    const onKey = e => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const r = document.activeElement?.getBoundingClientRect?.();
      if (r && r.width) setInk(r.left + r.width / 2, r.top + r.height / 2);
    };
    document.addEventListener('pointerdown', onPointer, { passive: true });
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  // Command palette (Ctrl/Cmd+K or "/") and the live profiler.
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [profilerOpen, setProfilerOpen] = useState(false);
  const confetti = useRef(null);

  useEffect(() => {
    const onKey = e => {
      const typing = e.target.closest?.('input, textarea, [contenteditable="true"]');
      if ((e.key === 'k' || e.key === 'K') && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        setPaletteOpen(o => !o);
      } else if (e.key === '/' && !typing && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        setPaletteOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const actions = useMemo(() => {
    const behavior = reduced ? 'auto' : 'smooth';
    const goTo = id => {
      if (openRef.current) {
        window.history.replaceState(null, '', `#${id}`);
        openRef.current = null;
        pushedRef.current = false;
        setOpenSlug(null);
      }
      window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior }), 40);
    };
    const copyEmail = async () => toast((await copyText(EMAIL)) ? 'Email copied' : EMAIL);
    return {
      goTo,
      openProject: slug => (openRef.current ? navigate(slug) : (window.location.hash = `work/${slug}`)),
      race: mode => {
        goTo('work');
        window.setTimeout(() => {
          document.getElementById('race')?.scrollIntoView({ behavior, block: 'center' });
          window.dispatchEvent(new CustomEvent('race', { detail: mode }));
        }, 500);
      },
      profiler: () => setProfilerOpen(true),
      toggleMode: () => switchMode(mode === 'creative' ? 'pro' : 'creative'),
      toggleTheme,
      copyEmail,
      open: url => window.open(url, '_blank', 'noopener'),
      egg: async (_, value) => {
        if (value !== 'hire') {
          toast(value);
          return;
        }
        await copyText(EMAIL);
        toast('Access granted. Email copied. Talk soon!');
        const w = window.innerWidth;
        const h = window.innerHeight;
        [0, 120, 240, 360, 480].forEach((delay, i) =>
          window.setTimeout(() => confetti.current?.spark(w * (0.2 + 0.15 * i), h * (0.35 + 0.1 * (i % 2))), delay)
        );
      },
    };
  }, [reduced, toast, toggleTheme, navigate, switchMode, mode]);

  // While a case study is open: lock page scroll, and send focus back where it came from afterwards.
  useEffect(() => {
    const root = document.documentElement;
    if (openSlug) {
      root.classList.add('sheet-open');
      return undefined;
    }
    root.classList.remove('sheet-open');
    const back = returnFocus.current;
    const row = document.querySelector(`.row[data-slug="${lastOpen.current ?? ''}"]`);
    if (back && back !== document.body) back.focus({ preventScroll: true });
    else row?.focus({ preventScroll: true });
    returnFocus.current = null;
    return undefined;
  }, [openSlug]);

  return (
    <>
      <ArrowSymbol />
      <a className="skip-link" href="#work">
        Skip to projects
      </a>
      <div className="page" inert={openSlug || paletteOpen ? true : undefined}>
        {mode === 'creative' ? (
          <Suspense fallback={<div className="mode-loading" aria-busy="true" />}>
            <Creative theme={theme} reduced={reduced} toast={toast} onExit={e => switchMode('pro', e)} onOpenPalette={() => setPaletteOpen(true)} />
          </Suspense>
        ) : (
          <>
            <Topbar
              theme={theme}
              onToggleTheme={toggleTheme}
              onOpenPalette={() => setPaletteOpen(true)}
              onCreative={e => switchMode('creative', e)}
              onPreloadCreative={loadCreative}
            />
            <main id="top">
              <Hero theme={theme} reduced={reduced} toast={toast} />
              <Work theme={theme} reduced={reduced} />
              <Approach reduced={reduced} />
              <Experience />
              <About />
              <Contact theme={theme} toast={toast} />
            </main>
            <footer className="footer">
              <div className="wrap footer-inner">
                <p>© 2026 Pranamya Sanghvi</p>
                <a href="#top">Back to top</a>
              </div>
            </footer>
          </>
        )}
      </div>

      <CaseSheet slug={openSlug} onClose={close} onNavigate={navigate} toast={toast} />

      <Palette open={paletteOpen} onClose={() => setPaletteOpen(false)} actions={actions} />
      <Profiler open={profilerOpen} onToggle={setProfilerOpen} />

      {/* Full-screen layer for the confetti burst; it never takes clicks. */}
      <ClickSpark
        ref={confetti}
        sparkColor={['#F2D64B', '#14213D', '#2F5FD0', '#E58B7D']}
        shape="star"
        sparkCount={14}
        sparkRadius={130}
        sparkSize={16}
        duration={1100}
        gravity={0.7}
        randomness={0.8}
        style={{ position: 'fixed', inset: 0, width: '100vw', height: '100vh', pointerEvents: 'none', zIndex: 90 }}
      />

      <div className={`toast${shown ? ' is-shown' : ''}`} role="status" aria-live="polite">
        {message}
      </div>

      {veil && (
        <div className={`domain-veil is-${veil.phase}`} style={{ '--vx': `${veil.x}px`, '--vy': `${veil.y}px` }} aria-hidden="true">
          <div className="veil-text">
            {veil.target === 'creative' ? (
              <>
                <span className="veil-kanji">領域展開</span>
                <span className="veil-label">Domain Expansion</span>
              </>
            ) : (
              <span className="veil-label">Professional mode</span>
            )}
          </div>
        </div>
      )}
    </>
  );
}

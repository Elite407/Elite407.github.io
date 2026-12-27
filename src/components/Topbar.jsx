import { useEffect, useLayoutEffect, useRef, useState } from 'react';

const LINKS = [
  ['work', 'Work'],
  ['approach', 'How I work'],
  ['experience', 'Experience'],
  ['about', 'About'],
  ['contact', 'Contact'],
];

export default function Topbar({ theme, onToggleTheme, onOpenPalette, onCreative, onPreloadCreative }) {
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  const [active, setActive] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pill, setPill] = useState({ x: 0, w: 0, shown: false });
  const navRef = useRef(null);

  // Which section is being read: the one crossing the middle of the viewport.
  useEffect(() => {
    const sections = LINKS.map(([id]) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach(s => io.observe(s));
    const hero = document.getElementById('hero');
    const heroIo = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio > 0.35) setActive(null);
      },
      { threshold: [0.35, 0.6] }
    );
    if (hero) heroIo.observe(hero);
    return () => {
      io.disconnect();
      heroIo.disconnect();
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Slide the highlighter pill under the active link.
  useLayoutEffect(() => {
    const place = () => {
      const link = navRef.current?.querySelector(`a[href="#${active}"]`);
      if (!link) {
        setPill(p => ({ ...p, shown: false }));
        return;
      }
      setPill({ x: link.offsetLeft, w: link.offsetWidth, shown: true });
    };
    place();
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [active]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = e => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const dark = theme === 'dark';

  return (
    <header className={`topbar${scrolled ? ' is-scrolled' : ''}${menuOpen ? ' menu-open' : ''}`}>
      <div className="topbar-inner wrap">
        <div className="brand">
          <a className="wordmark" href="#top" onClick={() => setMenuOpen(false)}>
            Pranamya Sanghvi
          </a>
          <a className="status" href="#contact" onClick={() => setMenuOpen(false)}>
            <span className="status-dot" aria-hidden="true" />
            Open to internships
          </a>
        </div>
        <nav className="nav" id="site-nav" aria-label="Sections" ref={navRef}>
          <span
            className="nav-pill"
            aria-hidden="true"
            style={{ transform: `translateX(${pill.x}px)`, width: pill.w, opacity: pill.shown ? 1 : 0 }}
          />
          {LINKS.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? 'location' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
          <button className="nav-playful" type="button" onClick={e => { setMenuOpen(false); onCreative(e); }}>
            Creative mode
          </button>
        </nav>
        <div className="topbar-actions">
          <button className="playful-btn" type="button" onClick={onCreative} onMouseEnter={onPreloadCreative} onFocus={onPreloadCreative}>
            <span className="playful-spark" aria-hidden="true" />
            Creative mode
          </button>
          <button className="palette-btn" type="button" onClick={onOpenPalette} aria-label="Open command palette" aria-keyshortcuts={isMac ? 'Meta+K' : 'Control+K'}>
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="2" />
              <path d="M16 16l4.5 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <kbd>{isMac ? '⌘K' : 'Ctrl K'}</kbd>
          </button>
          <button
            className="icon-btn theme-btn"
            type="button"
            onClick={onToggleTheme}
            aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            <svg className="i-sun" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" strokeWidth="2" />
              <path
                d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            <svg className="i-moon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path
                d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button
            className="icon-btn menu-btn"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen(o => !o)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}

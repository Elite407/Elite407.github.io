import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { PROJECTS, ORDER } from '../data/projects.js';

/*
 * Command palette: Ctrl/Cmd+K or "/". Find anything on the page and act on it.
 * A few commands are hidden; they only answer when typed in full.
 */

const EGGS = {
  'sudo hire pranamya': 'hire',
  whoami: 'Someone with excellent taste in portfolios.',
  ping: 'pong. 118 ms (it used to take 7.7 s).',
  'rm -rf /': 'Permission denied. Nice try, though.',
  coffee: "418: I'm a teapot.",
  'make coffee': "418: I'm a teapot.",
  hello: 'Hi! There are a few hidden commands. One of them starts with sudo.',
  hi: 'Hi! There are a few hidden commands. One of them starts with sudo.',
  help: 'Type to search sections and projects. Some commands are hidden.',
};

export default function Palette({ open, onClose, actions }) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);
  const listId = useId();

  const commands = useMemo(
    () => [
      ...[
        ['Work', 'work'],
        ['How I work', 'approach'],
        ['Experience', 'experience'],
        ['About', 'about'],
        ['Contact', 'contact'],
      ].map(([label, id]) => ({ group: 'Go to', label, run: () => actions.goTo(id) })),
      ...ORDER.map(slug => {
        const p = PROJECTS.find(x => x.slug === slug);
        return { group: 'Case study', label: p.title, keywords: p.line + ' ' + p.tags.join(' '), run: () => actions.openProject(slug) };
      }),
      { group: 'Do', label: 'Run v1: feel the 7.7 seconds', keywords: 'race slow n+1 myslate', run: () => actions.race('v1') },
      { group: 'Do', label: 'Run v2: batched and cached', keywords: 'race fast myslate', run: () => actions.race('v2') },
      { group: 'Do', label: 'Show the live page profiler', keywords: 'performance vitals lcp fps', run: actions.profiler },
      { group: 'Do', label: 'Switch creative or professional mode', keywords: 'creative playful anime 3d domain expansion fun mode', run: actions.toggleMode },
      { group: 'Do', label: 'Switch light or dark theme', keywords: 'theme dark light mode', run: actions.toggleTheme },
      { group: 'Do', label: 'Copy email address', keywords: 'contact mail', run: actions.copyEmail },
      { group: 'Open', label: 'Resume (PDF)', keywords: 'cv', run: () => actions.open('/Pranamya_Sanghvi_Resume.pdf') },
      { group: 'Open', label: 'GitHub', run: () => actions.open('https://github.com/Elite407') },
      { group: 'Open', label: 'LinkedIn', run: () => actions.open('https://linkedin.com/in/pranamya-sanghvi/') },
    ],
    [actions]
  );

  const q = query.trim().toLowerCase();
  const egg = EGGS[q];
  const results = useMemo(() => {
    if (!q) return commands;
    const words = q.split(/\s+/);
    return commands.filter(c => {
      const hay = `${c.group} ${c.label} ${c.keywords || ''}`.toLowerCase();
      return words.every(w => hay.includes(w));
    });
  }, [q, commands]);
  const items = egg ? [{ group: 'Hidden', label: `Run "${q}"`, run: () => actions.egg(q, egg) }, ...results] : results;

  useEffect(() => {
    if (open) {
      setQuery('');
      setActive(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  useEffect(() => setActive(0), [query]);

  if (!open) return null;

  const choose = item => {
    onClose();
    // Let the palette close before acting, so focus and scrolling land on the page.
    window.setTimeout(item.run, 30);
  };

  const onKeyDown = e => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive(a => Math.min(items.length - 1, a + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive(a => Math.max(0, a - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (items[active]) choose(items[active]);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    }
  };

  let lastGroup = null;

  return (
    <div className="palette" role="presentation">
      <div className="palette-scrim" onClick={onClose} />
      <div className="palette-box" role="dialog" aria-modal="true" aria-label="Command palette">
        <div className="palette-input">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M16 16l4.5 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <input
            ref={inputRef}
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Search projects, sections and commands"
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-activedescendant={items[active] ? `${listId}-${active}` : undefined}
            aria-autocomplete="list"
            spellCheck="false"
            autoComplete="off"
          />
          <kbd>Esc</kbd>
        </div>
        <ul className="palette-list" id={listId} role="listbox" aria-label="Results">
          {items.length === 0 && <li className="palette-empty">Nothing matches "{query}".</li>}
          {items.map((item, i) => {
            const header = item.group !== lastGroup ? item.group : null;
            lastGroup = item.group;
            return (
              <li key={`${item.group}-${item.label}`} role="none">
                {header && (
                  <span className="palette-group" aria-hidden="true">
                    {header}
                  </span>
                )}
                <div
                  id={`${listId}-${i}`}
                  role="option"
                  aria-selected={i === active}
                  className={`palette-item${i === active ? ' is-active' : ''}${item.group === 'Hidden' ? ' is-egg' : ''}`}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => choose(item)}
                >
                  {item.label}
                </div>
              </li>
            );
          })}
        </ul>
        <p className="palette-foot">
          <span>
            <kbd>↑</kbd> <kbd>↓</kbd> to move, <kbd>Enter</kbd> to open
          </span>
          <span>Some commands are hidden.</span>
        </p>
      </div>
    </div>
  );
}

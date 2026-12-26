import { useEffect, useRef } from 'react';
import Figs from './Figs.jsx';
import Trace from './Trace.jsx';
import { PROJECTS, ORDER } from '../data/projects.js';
import { copyText } from '../hooks.js';

const SITE_URL = 'https://pranamya-sanghvi-portfolio.vercel.app/';

/** Content strings in projects.js are authored HTML (<b>, <code>, <em>) written for this site. */
const Html = ({ as: Tag = 'span', html, ...rest }) => <Tag {...rest} dangerouslySetInnerHTML={{ __html: html }} />;

export default function CaseSheet({ slug, onClose, onNavigate, toast }) {
  const open = Boolean(slug);
  const lastSlug = useRef(slug);
  if (slug) lastSlug.current = slug;
  const project = PROJECTS.find(p => p.slug === lastSlug.current);

  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    scrollRef.current?.scrollTo({ top: 0 });
    closeRef.current?.focus({ preventScroll: true });
    const onKey = e => {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab') return;
      // Keep Tab inside the sheet.
      const items = [...panelRef.current.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')];
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, slug, onClose]);

  if (!project) return <div className="sheet" aria-hidden="true" />;

  const index = ORDER.indexOf(project.slug);
  const next = PROJECTS.find(p => p.slug === ORDER[(index + 1) % ORDER.length]);

  const onCopyLink = async () => {
    const url = `${SITE_URL}#work/${project.slug}`;
    const ok = await copyText(url);
    toast(ok ? 'Link copied' : url);
  };

  return (
    <div className={`sheet${open ? ' is-open' : ''}`} role="dialog" aria-modal="true" aria-hidden={!open} aria-labelledby="sheet-title">
      <div className="sheet-scrim" onClick={onClose} />
      <div className="sheet-panel" ref={panelRef} style={{ '--c': project.color }}>
        <button ref={closeRef} className="icon-btn sheet-close" type="button" aria-label="Close case study" onClick={onClose}>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>

        <div className="sheet-scroll" ref={scrollRef}>
          <article className="case" key={project.slug}>
            <header className="case-head">
              <h2 id="sheet-title">{project.title}</h2>
              <p className="case-real">{project.real}</p>
              {project.role && <p className="case-role">{project.role}</p>}
              <div className="case-links">
                {project.links.map(([label, href]) => (
                  <a key={label} className="btn btn-sm" href={href} target="_blank" rel="noopener">
                    {label}
                  </a>
                ))}
                <button className="btn btn-sm btn-quiet" type="button" onClick={onCopyLink}>
                  Copy link
                </button>
              </div>
            </header>

            {project.result && (
              <p className="case-result">
                <span className="row-label">{project.result.label}</span>
                <Figs before={project.result.before} after={project.result.after} size="lg" play={open} />
              </p>
            )}

            {project.summary && (
              <dl className="case-summary">
                {[
                  ['Problem', project.summary[0]],
                  ['What I did', project.summary[1]],
                  ['Result', project.summary[2]],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            )}

            {project.trace && (
              <section className="case-block">
                <h3>Where the time went</h3>
                <Trace />
              </section>
            )}

            <dl className="case-metrics">
              {project.metrics.map(([value, label]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>

            <section className="case-block">
              <h3>Context</h3>
              <Html as="p" className="case-story" html={project.story} />
            </section>

            <section className="case-block">
              <h3>What I built</h3>
              <ul className="case-points">
                {project.points.map((pt, i) => (
                  <Html as="li" key={i} html={pt} />
                ))}
              </ul>
            </section>

            {project.shots?.length > 0 && (
              <section className="case-block">
                <h3>Proof of work</h3>
                <div className="case-shots">
                  {project.shots.map(s => (
                    <figure key={s.src}>
                      <img src={`/${s.src}`} alt={s.alt} width={s.width} height={s.height} loading="lazy" decoding="async" />
                      {s.caption && <figcaption>{s.caption}</figcaption>}
                    </figure>
                  ))}
                </div>
              </section>
            )}

            <section className="case-block">
              <h3>Stack</h3>
              <p className="case-stack">{project.tags.join(', ')}</p>
            </section>

            <nav className="case-next" aria-label="Next project">
              <a
                href={`#work/${next.slug}`}
                onClick={e => {
                  e.preventDefault();
                  onNavigate(next.slug);
                }}
              >
                <span className="case-next-label">Next project</span>
                <span className="case-next-title">{next.title.replace(/:.*$/, '')}</span>
              </a>
            </nav>
          </article>
        </div>
      </div>
    </div>
  );
}

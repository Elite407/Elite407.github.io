import { useState } from 'react';
import ClickSpark from '../reactbits/ClickSpark.jsx';
import Magnet from '../reactbits/Magnet.jsx';
import { copyText, useFinePointer } from '../hooks.js';
import { Circled, Underlined } from './Note.jsx';

const EMAIL = 'pranamyasanghvi@gmail.com';
const FORM_ENDPOINT = 'https://formspree.io/f/xbgogjdw';

const SOCIALS = [
  ['GitHub', 'https://github.com/Elite407'],
  ['LinkedIn', 'https://linkedin.com/in/pranamya-sanghvi/'],
  ['Codeforces', 'https://codeforces.com/profile/LogicsLord'],
  ['LeetCode', 'https://leetcode.com/u/LogicsLord/'],
  ['TakeUForward', 'https://takeuforward.org/profile/LogicsLord'],
];

export default function Contact({ theme, toast, title = "Let's talk", lede, submitLabel = 'Send message', sendingLabel = 'Sending…' }) {
  const fine = useFinePointer();
  const [status, setStatus] = useState({ kind: '', text: 'Goes straight to my inbox.' });
  const [sending, setSending] = useState(false);

  const onCopy = async () => {
    const ok = await copyText(EMAIL);
    toast(ok ? 'Email copied' : EMAIL);
  };

  const onSubmit = async e => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    if (data.get('_gotcha')) return; // honeypot: bots fill hidden fields
    setSending(true);
    setStatus({ kind: '', text: 'Sending…' });
    try {
      const res = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { Accept: 'application/json' }, body: data });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      form.reset();
      setStatus({ kind: 'ok', text: "Sent. I'll reply within a couple of days." });
      toast('Message sent');
    } catch {
      // Never claim a success we can't verify; offer the path that always works.
      setStatus({ kind: 'err', text: `Couldn't send. Please email ${EMAIL} directly.` });
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="section" id="contact" aria-labelledby="contact-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="contact-h">{title}</h2>
          <p className="lede">
            {lede ?? (
              <>
                Internships, collaborations or an interesting problem. <Underlined>I reply to every message.</Underlined>
              </>
            )}
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-direct">
            <div className="email-line">
              <Circled className="circled-email">
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </Circled>
              <ClickSpark
                sparkColor={['#F2D64B', theme === 'dark' ? '#E8ECF2' : '#14213D']}
                sparkCount={10}
                sparkRadius={24}
                sparkSize={8}
                style={{ display: 'inline-block', width: 'auto', height: 'auto' }}
              >
                <button className="btn btn-quiet btn-sm" type="button" onClick={onCopy}>
                  Copy
                </button>
              </ClickSpark>
            </div>
            <ul className="socials">
              {SOCIALS.map(([label, href]) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <form className="contact-form" onSubmit={onSubmit} noValidate>
            <label>
              Name
              <input name="name" required autoComplete="name" />
            </label>
            <label>
              Email
              <input name="email" type="email" required autoComplete="email" />
            </label>
            <label>
              Message
              <textarea name="message" rows={5} required />
            </label>
            <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp" />
            <div className="form-foot">
              <Magnet padding={40} magnetStrength={5} maxOffset={6} disabled={!fine}>
                <button className="btn btn-primary" type="submit" disabled={sending}>
                  {sending ? sendingLabel : submitLabel}
                </button>
              </Magnet>
              <p className={`form-note${status.kind ? ` is-${status.kind}` : ''}`} role="status" aria-live="polite">
                {status.text}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

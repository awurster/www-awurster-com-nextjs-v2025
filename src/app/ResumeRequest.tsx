'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import Script from 'next/script';
import styles from './resume.module.css';

type Widget = { render: (node: HTMLElement, options: Record<string, unknown>) => string; reset: (id: string) => void; remove: (id: string) => void };
function getWidget() { return (window as Window & { turnstile?: Widget }).turnstile; }

export default function ResumeRequest() {
  const key = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const widget = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string>(null);
  const busy = useRef(false);
  const [ready, setReady] = useState(false);
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);
  const [token, setToken] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    const api = getWidget();
    if (!ready || !key || !api || !widget.current) return;
    const id = api.render(widget.current, {
      sitekey: key, action: 'resume_request', appearance: 'interaction-only', size: 'flexible',
      callback: (value: string) => setToken(value),
      'expired-callback': () => setToken(''),
      'error-callback': () => { setToken(''); setStatus('Verification could not load. Please reload and try again.'); },
    });
    widgetId.current = id;
    return () => { api.remove(id); widgetId.current = null; };
  }, [ready, key]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!token || busy.current) return;
    busy.current = true;
    setPending(true);
    setStatus('');
    const values = new FormData(event.currentTarget);
    try {
      const response = await fetch('/api/resume-request', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ...Object.fromEntries(values), token }),
      });
      const result = await response.json();
      if (response.ok && result.ok) {
        setDone(true);
        setStatus('Request sent. Thanks for getting in touch.');
      } else {
        setStatus(result.error || 'Could not send your request. Please try again.');
      }
    } catch {
      setStatus('Could not send your request. Please try again.');
    } finally {
      busy.current = false;
      setPending(false);
      setToken('');
      if (widgetId.current) getWidget()?.reset(widgetId.current);
    }
  }

  return <section id="resume" className={styles.section} aria-labelledby="resume-title">
    <h2 id="resume-title">Request my résumé</h2>
    <p>Leave your email and I’ll get back to you.</p>
    {!key ? <p>The request form is temporarily unavailable.</p> : <>
      <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" onReady={() => setReady(true)} onError={() => setStatus('Verification could not load. Please reload and try again.')} />
      <form className={styles.requestForm} onSubmit={submit} hidden={done}>
        <div className={styles.requestFields}>
          <label>Name <input name="name" autoComplete="name" required maxLength={100} /></label>
          <label>Email <input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
        </div>
        <label>Note <span>(optional)</span><textarea name="message" rows={3} maxLength={1000} /></label>
        <label className={styles.honeypot} aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
        <div ref={widget} />
        <button type="submit" disabled={!token || pending}>{pending ? 'Sending…' : 'Send request'}</button>
      </form>
    </>}
    <p className={styles.requestStatus} role="status">{status}</p>
  </section>;
}

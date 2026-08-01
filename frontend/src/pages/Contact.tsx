import { useState, type FormEvent } from 'react';
import { api, ApiRequestError } from '../lib/api';
import { site } from '../site.config';

type Status = 'idle' | 'sending' | 'sent';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState('');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');
    setErrors({});
    setFormError('');

    const data = new FormData(e.currentTarget);
    try {
      await api.contact({
        name: String(data.get('name') ?? ''),
        email: String(data.get('email') ?? ''),
        message: String(data.get('message') ?? ''),
        subject: String(data.get('subject') ?? '') || undefined,
      });
      setStatus('sent');
    } catch (err) {
      setStatus('idle');
      if (err instanceof ApiRequestError) {
        setErrors(err.fieldErrors);
        if (!Object.keys(err.fieldErrors).length) setFormError(err.message);
      } else {
        setFormError('Could not send that. Try again in a moment.');
      }
    }
  }

  if (status === 'sent') {
    return (
      <section className="section shell stack" aria-live="polite">
        <h1>Message sent</h1>
        <p>Thanks for getting in touch. We reply to everything within one working day.</p>
        <p><a href="/">Back to the homepage</a></p>
      </section>
    );
  }

  return (
    <section className="section shell contact-layout" aria-labelledby="contact-heading">
      <div className="stack">
        <p className="eyebrow">Contact</p>
        <h1 id="contact-heading">Tell us what you need</h1>
        <p>Write as much or as little as you like. If it is easier, email us directly at{' '}
          <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.</p>
      </div>

      <form onSubmit={onSubmit} noValidate className="contact-form stack">
        {formError && <p className="form-error" role="alert">{formError}</p>}

        <Field name="name" label="Your name" error={errors.name} required autoComplete="name" />
        <Field name="email" label="Email" type="email" error={errors.email} required autoComplete="email" />
        <Field name="subject" label="Subject" error={errors.subject} />

        <label className="field">
          <span className="field-label">Message</span>
          <textarea
            name="message" rows={6} required minLength={10}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? 'message-error' : undefined}
          />
          {errors.message && <span id="message-error" className="field-error" role="alert">{errors.message}</span>}
        </label>

        <div className="visually-hidden" aria-hidden="true">
          <label>Company website<input name="company_website" tabIndex={-1} autoComplete="off" /></label>
        </div>

        <button type="submit" className="button button-primary" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending\u2026' : 'Send message'}
        </button>
      </form>

      <style>{`
        .contact-layout { display: grid; gap: clamp(2rem, 5vw, 4rem); }
        @media (min-width: 60rem) { .contact-layout { grid-template-columns: 1fr 1.1fr; } }
        .field { display: block; }
        .field-label {
          display: block; font-family: var(--font-utility); font-size: var(--fs-xs);
          letter-spacing: var(--utility-tracking); text-transform: var(--utility-case);
          color: var(--ink-muted); margin-block-end: 0.4rem;
        }
        .field input, .field textarea {
          width: 100%; padding: 0.8rem 1rem;
          background: var(--bg-raised); color: var(--ink);
          border: var(--border-weight) solid var(--rule); border-radius: var(--radius);
          font: inherit; font-size: var(--fs-base);
        }
        .field input:focus-visible, .field textarea:focus-visible { border-color: var(--accent); }
        .field-error, .form-error {
          display: block; color: var(--signal); font-size: var(--fs-sm);
          margin-block-start: 0.35rem;
        }
        .button[disabled] { opacity: 0.6; cursor: progress; }
      `}</style>
    </section>
  );
}

function Field({ name, label, error, type = 'text', ...rest }: {
  name: string; label: string; error?: string; type?: string;
  required?: boolean; autoComplete?: string;
}) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      <input
        name={name} type={type} {...rest}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
      />
      {error && <span id={`${name}-error`} className="field-error" role="alert">{error}</span>}
    </label>
  );
}

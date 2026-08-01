import { site } from '../site.config';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <hr className="rule" />
      <div className="shell footer-inner">
        <div className="footer-brand">
          <p className="wordmark-sm">{site.name}</p>
          <p className="footer-tagline">{site.tagline}</p>
        </div>

        <nav className="footer-nav" aria-label="Footer">
          {site.nav.map((i) => <a key={i.href} href={i.href}>{i.label}</a>)}
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
        </nav>

        <div className="footer-contact">
          <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
          {site.contact.phone && <a href={`tel:${site.contact.phone}`}>{site.contact.phone}</a>}
          {site.contact.address && <p className="footer-address">{site.contact.address}</p>}
        </div>
      </div>

      <div className="shell footer-legal">
        <p>&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</p>
      </div>

      <style>{`
        .site-footer { margin-block-start: var(--section-y); }
        .footer-inner {
          display: grid; gap: 2.5rem;
          padding-block: clamp(3rem, 6vw, 4.5rem);
          grid-template-columns: 1fr;
        }
        @media (min-width: 48rem) {
          .footer-inner { grid-template-columns: 1.4fr 1fr 1fr; }
        }
        .wordmark-sm {
          font-family: var(--font-display); font-size: var(--fs-md);
          letter-spacing: var(--display-tracking); text-transform: var(--display-case);
        }
        .footer-tagline { color: var(--ink-muted); font-size: var(--fs-sm); max-width: 32ch; margin-block-start: 0.5rem; }
        .footer-nav, .footer-contact { display: flex; flex-direction: column; gap: 0.6rem; align-items: start; }
        .footer-nav a, .footer-contact a {
          font-family: var(--font-utility); font-size: var(--fs-sm);
          color: var(--ink-muted); text-decoration: none;
        }
        .footer-nav a:hover, .footer-contact a:hover { color: var(--ink); }
        .footer-address { font-size: var(--fs-sm); color: var(--ink-muted); }
        .footer-legal { padding-block-end: 3rem; }
        .footer-legal p { font-size: var(--fs-xs); color: var(--ink-muted); }
      `}</style>
    </footer>
  );
}

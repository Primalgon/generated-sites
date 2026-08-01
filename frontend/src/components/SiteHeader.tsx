import { useEffect, useState } from 'react';
import { site } from '../site.config';

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className="site-header" data-scrolled={scrolled}>
      <div className="shell header-inner">
        <a href="/" className="wordmark">{site.name}</a>

        <nav className="nav-desktop" aria-label="Main">
          {site.nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <button
          className="nav-toggle"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" className="nav-mobile" aria-label="Main">
          {site.nav.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</a>
          ))}
        </nav>
      )}

      <style>{`
        .site-header {
          position: fixed; top: 0; left: 0; right: 0; z-index: 50;
          background: color-mix(in oklab, var(--bg) 70%, transparent);
          backdrop-filter: blur(16px) saturate(1.4);
          -webkit-backdrop-filter: blur(16px) saturate(1.4);
          border-bottom: var(--border-weight) solid transparent;
          transition: border-color var(--dur-fast) var(--ease-out),
                      background var(--dur-fast) var(--ease-out);
        }
        .site-header[data-scrolled='true'] {
          border-bottom-color: var(--rule);
          background: color-mix(in oklab, var(--bg) 92%, transparent);
        }

        .header-inner {
          display: flex; align-items: center; justify-content: space-between;
          gap: 1.5rem; min-height: 4.25rem;
        }

        .wordmark {
          font-family: var(--font-display);
          font-weight: var(--display-weight);
          letter-spacing: var(--display-tracking);
          text-transform: var(--display-case);
          font-size: var(--fs-md);
          text-decoration: none;
          color: var(--ink);
        }

        .nav-desktop { display: none; gap: 2rem; }
        .nav-desktop a {
          font-family: var(--font-utility);
          font-size: var(--fs-sm);
          letter-spacing: var(--utility-tracking);
          text-transform: var(--utility-case);
          text-decoration: none;
          color: var(--ink-muted);
          transition: color var(--dur-fast) var(--ease-out);
        }
        .nav-desktop a:hover { color: var(--ink); }

        .nav-toggle {
          background: none; border: var(--border-weight) solid var(--rule);
          color: var(--ink); border-radius: var(--radius);
          padding: 0.5rem 0.9rem; cursor: pointer;
          font-family: var(--font-utility); font-size: var(--fs-xs);
          letter-spacing: var(--utility-tracking); text-transform: var(--utility-case);
        }

        .nav-mobile {
          display: flex; flex-direction: column; gap: 0.25rem;
          padding: 1rem clamp(1.25rem, 5vw, 4rem) 2rem;
          border-top: var(--border-weight) solid var(--rule);
          background: var(--bg);
        }
        .nav-mobile a {
          padding: 0.85rem 0; text-decoration: none;
          font-family: var(--font-display); font-size: var(--fs-md);
          border-bottom: 1px solid var(--rule);
          color: var(--ink);
        }

        @media (min-width: 48rem) {
          .nav-desktop { display: flex; }
          .nav-toggle, .nav-mobile { display: none; }
        }
      `}</style>
    </header>
  );
}

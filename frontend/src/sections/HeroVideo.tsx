import { useEffect, useRef, useState } from 'react';
import { site } from '../site.config';

/**
 * Full-viewport video hero with scroll-driven opacity fade.
 *
 * The video plays on loop, muted, and the overlay copy fades out as the user
 * scrolls, creating a cinematic entry that transitions into the content below.
 * On devices with reduced-motion or reduced-data preferences, the video is
 * replaced with a static gradient.
 */
export function HeroVideo() {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollFade, setScrollFade] = useState(1);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    let raf = 0;

    const measure = () => {
      const rect = el.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, -rect.top / (rect.height * 0.6)));
      setScrollFade(1 - progress);
      raf = 0;
    };

    const onScroll = () => { if (!raf) raf = requestAnimationFrame(measure); };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={sectionRef} className="hero-video" aria-labelledby="hero-heading">
      <div className="hero-video__media" aria-hidden="true" data-heavy-media>
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          onCanPlay={() => setVideoReady(true)}
          poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'/%3E"
        >
          <source
            src="https://videos.pexels.com/video-files/3994031/3994031-hd_1920_1080_30fps.mp4"
            type="video/mp4"
          />
        </video>
        <div className="hero-video__overlay" />
      </div>

      {!videoReady && <div className="hero-video__fallback" aria-hidden="true" />}

      <div
        className="hero-video__content shell"
        style={{ opacity: scrollFade, transform: `translateY(${(1 - scrollFade) * -40}px)` }}
      >
        <p className="eyebrow">For {site.audience}</p>
        <h1 id="hero-heading" className="hero-video__headline">{site.tagline}</h1>
        <p className="hero-video__sub">{site.description}</p>
        <div className="hero-video__actions">
          <a className="button button-primary" href={site.cta.target ?? '#menu'}>
            {site.cta.label}
          </a>
          <a className="button button-quiet" href="#story">
            Our story
          </a>
        </div>
      </div>

      <div className="hero-video__scroll-cue" aria-hidden="true" style={{ opacity: scrollFade }}>
        <span />
      </div>

      <style>{`
        .hero-video {
          position: relative;
          min-height: 100vh;
          min-height: 100dvh;
          display: flex;
          align-items: center;
          overflow: hidden;
        }

        .hero-video__media {
          position: absolute;
          inset: 0;
          z-index: 0;
        }

        .hero-video__media video {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .hero-video__overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to bottom,
            color-mix(in oklab, var(--bg) 55%, transparent) 0%,
            color-mix(in oklab, var(--bg) 82%, transparent) 50%,
            var(--bg) 100%
          );
        }

        .hero-video__fallback {
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse at 50% 40%, var(--surface) 0%, var(--bg) 100%);
          z-index: 0;
        }

        .hero-video__content {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          gap: calc(var(--step) * 3);
          padding-block: clamp(6rem, 18vw, 12rem) clamp(4rem, 10vw, 8rem);
          max-width: 52ch;
          will-change: transform, opacity;
        }

        .hero-video__headline {
          font-size: var(--fs-display);
          line-height: 0.95;
        }

        .hero-video__sub {
          font-size: var(--fs-md);
          color: var(--ink-muted);
          max-width: 38ch;
        }

        .hero-video__actions {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
          margin-block-start: calc(var(--step) * 2);
        }

        .button {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.85rem 1.5rem;
          border-radius: var(--radius);
          font-family: var(--font-utility);
          font-size: var(--fs-sm);
          letter-spacing: var(--utility-tracking);
          text-transform: var(--utility-case);
          text-decoration: none;
          border: var(--border-weight) solid transparent;
          cursor: pointer;
          transition: transform var(--dur-fast) var(--ease-out),
                      background-color var(--dur-fast) var(--ease-out);
        }
        .button-primary { background: var(--accent); color: var(--accent-ink); font-weight: 600; }
        .button-quiet { border-color: var(--rule); color: var(--ink); background: color-mix(in oklab, var(--bg) 60%, transparent); backdrop-filter: blur(8px); }
        .button:hover { transform: translateY(-1px); }
        .button:active { transform: translateY(0); }

        .hero-video__scroll-cue {
          position: absolute;
          bottom: 2.5rem;
          left: 50%;
          transform: translateX(-50%);
          z-index: 2;
          transition: opacity var(--dur-mid) var(--ease-out);
        }

        .hero-video__scroll-cue span {
          display: block;
          width: 1.5px;
          height: 3rem;
          background: linear-gradient(to bottom, var(--accent), transparent);
          animation: scrollPulse 2s var(--ease-in-out) infinite;
        }

        @keyframes scrollPulse {
          0%, 100% { opacity: 0.4; transform: scaleY(0.6); transform-origin: top; }
          50% { opacity: 1; transform: scaleY(1); }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-video__media video { display: none; }
          .hero-video__fallback { display: block !important; }
          .hero-video__scroll-cue span { animation: none; }
          .button:hover { transform: none; }
        }

        @media (prefers-reduced-data: reduce) {
          .hero-video__media video { display: none; }
          .hero-video__fallback { display: block !important; }
        }
      `}</style>
    </section>
  );
}

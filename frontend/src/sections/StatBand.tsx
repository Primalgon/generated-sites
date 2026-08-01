import { Section } from './shared';

/**
 * Numbers / stats band.
 */
export function StatBand({
  id = 'stats', stats,
}: {
  id?: string;
  stats: Array<{ value: string; label: string; source?: string }>;
}) {
  if (!stats.length) return null;

  return (
    <Section id={id} labelledBy={`${id}-heading`}>
      <h2 id={`${id}-heading`} className="sr-only">Key figures</h2>
      <dl className="stat-band">
        {stats.map((s) => (
          <div key={s.label} className="stat">
            <dt className="stat-label">{s.label}</dt>
            <dd className="stat-value">{s.value}</dd>
          </div>
        ))}
      </dl>
      <style>{`
        .stat-band {
          margin: 0; display: grid; gap: clamp(1.5rem, 4vw, 3rem);
          grid-template-columns: repeat(auto-fit, minmax(min(12rem, 100%), 1fr));
          padding-block: clamp(1.5rem, 4vw, 2.5rem);
          border-block: var(--border-weight) solid var(--rule);
        }
        .stat { display: flex; flex-direction: column-reverse; gap: 0.35rem; }
        .stat-value { margin: 0; font-family: var(--font-display); font-size: var(--fs-xl); letter-spacing: var(--display-tracking); }
        .stat-label {
          font-family: var(--font-utility); font-size: var(--fs-xs);
          letter-spacing: var(--utility-tracking); text-transform: uppercase; color: var(--ink-muted);
        }
        .sr-only {
          position: absolute; inline-size: 1px; block-size: 1px;
          padding: 0; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap;
        }
      `}</style>
    </Section>
  );
}

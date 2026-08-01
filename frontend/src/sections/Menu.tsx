import { Section, SectionHead, Button } from './shared';
import { useProducts, formatPrice, startCheckout } from '../lib/commerce';

/**
 * Menu / pricing section for Slice House Pizza.
 *
 * Prices come from useProducts() — the server's products table. No price is
 * ever written into this component. The fallback shows the menu categories
 * without prices when the API is unavailable.
 */
export function Menu({
  id = 'menu', eyebrow, title, lede, highlight, ctaLabel = 'Order',
}: {
  id?: string; eyebrow?: string; title: string; lede?: string;
  highlight?: string; ctaLabel?: string;
}) {
  const { products, loading, error } = useProducts();

  return (
    <Section id={id} labelledBy={`${id}-heading`}>
      <SectionHead id={`${id}-heading`} eyebrow={eyebrow} title={title} lede={lede} />

      {loading && <p className="menu-state" role="status">Loading menu...</p>}
      {error && <p className="menu-state" role="status">{error}</p>}

      {!loading && !error && products.length > 0 && (
        <ul className="menu-grid">
          {products.map((p) => (
            <li
              key={p.id}
              className={`menu-card ${p.id === highlight ? 'menu-featured' : ''}`}
            >
              {p.id === highlight && <p className="label menu-flag">Fan favourite</p>}
              <div className="menu-card__header">
                <h3 className="menu-name">{p.name}</h3>
                <span className="menu-price">{formatPrice(p.price_cents, p.currency)}</span>
              </div>
              {p.description && <p className="menu-desc">{p.description}</p>}
              <div className="menu-action">
                <Button
                  variant={p.id === highlight ? 'primary' : 'quiet'}
                  onClick={() => startCheckout([{ product_id: p.id, quantity: 1 }])}
                  ariaLabel={`${ctaLabel} ${p.name}`}
                >
                  {ctaLabel}
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {!loading && !error && products.length === 0 && (
        <div className="menu-empty">
          <p>Our menu is being updated. Check back soon or call us to order.</p>
        </div>
      )}

      <style>{`
        .menu-grid {
          list-style: none; margin: 0; padding: 0;
          display: grid;
          gap: clamp(1rem, 2.5vw, 1.5rem);
          grid-template-columns: repeat(auto-fit, minmax(min(20rem, 100%), 1fr));
        }
        .menu-card {
          background: var(--bg-raised);
          border: var(--border-weight) solid var(--rule);
          border-radius: var(--radius);
          padding: clamp(1.25rem, 3vw, 2rem);
          display: flex; flex-direction: column; gap: 0.75rem;
          transition: border-color var(--dur-fast) var(--ease-out);
        }
        .menu-card:hover { border-color: color-mix(in oklab, var(--accent) 40%, var(--rule)); }
        .menu-featured { border-color: var(--accent); }
        .menu-flag { color: var(--accent); }
        .menu-card__header { display: flex; justify-content: space-between; align-items: baseline; gap: 1rem; }
        .menu-name { font-size: var(--fs-md); }
        .menu-price {
          font-family: var(--font-utility); font-size: var(--fs-sm);
          color: var(--accent); white-space: nowrap;
          letter-spacing: var(--utility-tracking);
        }
        .menu-desc { color: var(--ink-muted); font-size: var(--fs-sm); }
        .menu-action { margin-block-start: auto; padding-block-start: 0.75rem; }
        .menu-state { color: var(--ink-muted); }
        .menu-empty { color: var(--ink-muted); padding: 2rem 0; }
      `}</style>
    </Section>
  );
}

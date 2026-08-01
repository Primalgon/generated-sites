import { useEffect, useState } from 'react';
import { api } from './api';

/**
 * Products and prices, from the server. Always.
 *
 * This hook exists so that no generated site ever writes a price into a
 * component. A price in the bundle is a price the visitor controls — they open
 * devtools, edit the number, and the checkout carries their figure.
 */

export interface Product {
  id: string;
  name: string;
  description: string | null;
  price_cents: number;
  currency: string;
  image_url: string | null;
  active: boolean;
  metadata?: Record<string, string>;
}

export interface CommerceState {
  products: Product[];
  loading: boolean;
  error: string | null;
}

export function useProducts(): CommerceState {
  const [state, setState] = useState<CommerceState>({ products: [], loading: true, error: null });

  useEffect(() => {
    const controller = new AbortController();
    let alive = true;

    api.products()
      .then((data) => {
        if (!alive) return;
        const mapped: Product[] = data.products.map((p) => ({
          id: p.id,
          name: p.name,
          description: p.description,
          price_cents: p.amount_cents,
          currency: p.currency,
          image_url: null,
          active: true,
        }));
        setState({ products: mapped, loading: false, error: null });
      })
      .catch((err: unknown) => {
        if (!alive || controller.signal.aborted) return;
        setState({ products: [], loading: false, error: 'Pricing is temporarily unavailable.' });
        if (import.meta.env.DEV) console.error('products fetch failed', err);
      });

    return () => { alive = false; controller.abort(); };
  }, []);

  return state;
}

/**
 * Format for display, using the visitor's locale and the product's own currency.
 */
export function formatPrice(cents: number, currency: string, locale?: string): string {
  const fmt = new Intl.NumberFormat(locale ?? navigator.language, {
    style: 'currency', currency,
  });
  const zeroDecimal = fmt.resolvedOptions().maximumFractionDigits === 0;
  return fmt.format(zeroDecimal ? cents : cents / 100);
}

/**
 * Start a checkout. Sends product ids and quantities only — no amounts.
 */
export async function startCheckout(items: Array<{ product_id: string; quantity: number }>): Promise<void> {
  const mapped = items.map((i) => ({ sku: i.product_id, quantity: i.quantity }));
  const { checkout_url } = await api.checkout(mapped);
  window.location.assign(checkout_url);
}

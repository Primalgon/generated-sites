/**
 * Brief-derived site configuration for Slice House Pizza.
 *
 * Every string below is real copy from the brief. Components read from here so
 * that regenerating for a different client is a config swap rather than a
 * find-and-replace across the component tree.
 */
export interface SiteConfig {
  name: string;
  domain: string;
  direction: string;
  locale: string;
  tagline: string;
  description: string;
  audience: string;
  contact: { email: string; phone?: string; address?: string; socials?: Record<string, string> };
  cta: { label: string; action: 'checkout' | 'booking' | 'contact_form' | 'external_link' | 'signup'; target?: string };
  nav: Array<{ label: string; href: string }>;
  motionIntensity: 'still' | 'restrained' | 'alive' | 'cinematic';
  paletteLocks?: string[];
}

export const site: SiteConfig = {
  name: 'Slice House',
  domain: 'slicehousepizza.com',
  direction: 'kinetic-industrial',
  locale: 'en-US',
  tagline: 'Bold pies. Blazing ovens. No compromise.',
  description: 'Hand-tossed pies, blazing ovens, and flavours that hit different. Slice House brings serious pizza to serious appetites.',
  audience: 'pizza lovers who demand the real thing',
  contact: { email: 'hello@slicehousepizza.com', phone: '(212) 555-0142', address: '88 Franklin St, New York, NY 10013' },
  cta: { label: 'Order now', action: 'external_link', target: '#menu' },
  nav: [
    { label: 'Menu', href: '#menu' },
    { label: 'Story', href: '#story' },
    { label: 'Contact', href: '#contact' },
  ],
  motionIntensity: 'cinematic',
};

/**
 * Applies the direction and any client palette locks to <html> before first
 * paint.
 */
export function applyDirection(config: SiteConfig = site) {
  const root = document.documentElement;
  root.dataset.direction = config.direction;
  root.lang = config.locale;
  config.paletteLocks?.forEach((hex, i) => root.style.setProperty(`--brand-${i + 1}`, hex));

  const bg = getComputedStyle(root).getPropertyValue('--bg').trim();
  if (bg) document.querySelector('meta[name="theme-color"]')?.setAttribute('content', bg);
}

/**
 * Content protection for a generated client site.
 *
 * None of this is security — everything a browser displays has already been
 * downloaded. The value is deterrence against casual copying: a photographer's
 * portfolio where right-click-save is the observed behaviour.
 */

export interface ProtectionOptions {
  images?: boolean;
  text?: boolean;
  copyAttribution?: { siteName: string; url: string } | false;
  print?: boolean;
}

let installed = false;

export function installProtection(opts: ProtectionOptions): () => void {
  if (installed || typeof document === 'undefined') return () => {};
  installed = true;

  const teardown: Array<() => void> = [];
  const on = <K extends keyof DocumentEventMap>(
    type: K, fn: (e: DocumentEventMap[K]) => void, options?: AddEventListenerOptions,
  ) => {
    document.addEventListener(type, fn as EventListener, options);
    teardown.push(() => document.removeEventListener(type, fn as EventListener));
  };

  if (opts.images) {
    on('contextmenu', (e) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'IMG' || target.closest('[data-protect="image"]')) {
        e.preventDefault();
      }
    });

    on('dragstart', (e) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'IMG' || target.closest('[data-protect="image"]')) {
        e.preventDefault();
      }
    });
  }

  if (opts.text) {
    on('copy', (e) => {
      const selection = document.getSelection();
      if (!selection || selection.isCollapsed) return;
      const node = selection.anchorNode;
      const el = node instanceof Element ? node : node?.parentElement;
      if (!el?.closest('[data-protect="text"]')) return;
      e.preventDefault();
    });
  }

  if (opts.copyAttribution) {
    const { siteName, url } = opts.copyAttribution;
    on('copy', (e) => {
      const selection = document.getSelection();
      if (!selection || selection.isCollapsed) return;
      const text = selection.toString();
      if (text.length < 120) return;
      e.preventDefault();
      e.clipboardData?.setData('text/plain', `${text}\n\n— ${siteName}, ${url}`);
    });
  }

  if (opts.print) {
    const style = document.createElement('style');
    style.setAttribute('data-protection', 'print');
    style.textContent = `@media print {
      [data-protect="print"], [data-protect="image"] { display: none !important; }
    }`;
    document.head.appendChild(style);
    teardown.push(() => style.remove());
  }

  return () => {
    for (const fn of teardown) fn();
    installed = false;
  };
}

export function protectedImageUrl(
  key: string,
  opts: { width?: number; quality?: number; watermark?: boolean } = {},
): string {
  const params = new URLSearchParams();
  params.set('w', String(Math.min(opts.width ?? 1200, 2000)));
  params.set('q', String(opts.quality ?? 82));
  params.set('fmt', 'auto');
  if (opts.watermark) params.set('wm', '1');
  return `/api/media/${encodeURIComponent(key)}?${params.toString()}`;
}

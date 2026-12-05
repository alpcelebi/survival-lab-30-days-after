/** Result sharing helpers: no tracking, no network. Every function degrades gracefully. */

export function appUrl(): string {
  const env = import.meta.env.VITE_APP_URL as string | undefined;
  if (env) return env;
  if (typeof window === 'undefined') return '';
  return window.location.origin + window.location.pathname;
}

export function canvasToBlob(canvas: HTMLCanvasElement): Promise<Blob | null> {
  return new Promise((resolve) => {
    try { canvas.toBlob((b) => resolve(b), 'image/png'); } catch { resolve(null); }
  });
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.rel = 'noopener';
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 2000);
}

export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch { /* fall through to the legacy path */ }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  } catch { return false; }
}

export type ShareResult = 'shared' | 'cancelled' | 'copied' | 'failed';

/** Web Share with the image when supported, else text+url, else copy to clipboard. */
export async function shareResult(opts: { title: string; text: string; url: string; blob?: Blob | null }): Promise<ShareResult> {
  const nav = navigator as Navigator & { canShare?: (d: ShareData) => boolean };
  try {
    if (opts.blob && typeof File !== 'undefined' && nav.share && nav.canShare) {
      const file = new File([opts.blob], 'survival-lab-result.png', { type: 'image/png' });
      const data: ShareData = { title: opts.title, text: `${opts.text} ${opts.url}`, files: [file] };
      if (nav.canShare(data)) { await nav.share(data); return 'shared'; }
    }
    if (nav.share) { await nav.share({ title: opts.title, text: opts.text, url: opts.url }); return 'shared'; }
  } catch (e) {
    if ((e as DOMException)?.name === 'AbortError') return 'cancelled';
  }
  return (await copyText(`${opts.text} ${opts.url}`)) ? 'copied' : 'failed';
}

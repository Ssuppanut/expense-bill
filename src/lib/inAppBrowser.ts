/** Markers that mobile in-app browsers (Facebook, Messenger, Instagram, LINE) put in the user agent. */
const IN_APP_PATTERN = /FBAN|FBAV|FB_IAB|FBIOS|Instagram|\bLine\//i;

/** True when the user agent belongs to a social app's built-in browser. */
export function isInAppBrowser(userAgent: string): boolean {
  return IN_APP_PATTERN.test(userAgent);
}

const DISMISS_KEY = 'inAppBannerDismissed';

export function isInAppBannerDismissed(): boolean {
  try {
    return sessionStorage.getItem(DISMISS_KEY) === '1';
  } catch {
    return false;
  }
}

export function dismissInAppBanner(): void {
  try {
    sessionStorage.setItem(DISMISS_KEY, '1');
  } catch {
    // Storage unavailable: the banner just comes back on the next load.
  }
}

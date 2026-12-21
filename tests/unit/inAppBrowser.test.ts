import { describe, expect, it } from 'vitest';
import { isInAppBrowser } from '@/lib/inAppBrowser';

describe('isInAppBrowser', () => {
  it.each([
    'Mozilla/5.0 (iPhone) AppleWebKit/605 Mobile [FBAN/FBIOS;FBAV/430.0]',
    'Mozilla/5.0 (Linux; Android 13) Chrome/120 Mobile Safari/537 [FB_IAB/FB4A;FBAV/440.0]',
    'Mozilla/5.0 (iPhone) AppleWebKit/605 Mobile Instagram 300.0',
    'Mozilla/5.0 (Linux; Android 13) Chrome/120 Mobile Safari/537 Line/13.5.0',
  ])('detects %s', (ua) => {
    expect(isInAppBrowser(ua)).toBe(true);
  });

  it.each([
    'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0) AppleWebKit/605 Version/17.0 Mobile Safari/604',
    'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537 Chrome/120 Mobile Safari/537',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605 Version/17 Safari/605',
    '',
  ])('ignores %s', (ua) => {
    expect(isInAppBrowser(ua)).toBe(false);
  });
});

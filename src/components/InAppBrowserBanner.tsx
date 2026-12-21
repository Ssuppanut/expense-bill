import { useState } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { dismissInAppBanner, isInAppBannerDismissed, isInAppBrowser } from '@/lib/inAppBrowser';

/** Dismissible hint shown only inside Facebook, Instagram or LINE in-app browsers. */
export function InAppBrowserBanner() {
  const { t } = useTranslation();
  const [hidden, setHidden] = useState(isInAppBannerDismissed);
  if (hidden || !isInAppBrowser(navigator.userAgent)) return null;
  return (
    <div
      role="note"
      data-testid="in-app-banner"
      className="flex items-start gap-3 border-b bg-secondary px-4 py-3 text-sm"
    >
      <ExternalLink className="mt-0.5 size-4 shrink-0" aria-hidden />
      <div className="min-w-0 flex-1">
        <p className="font-medium">{t('inAppBrowser.title')}</p>
        <p className="text-muted-foreground">{t('inAppBrowser.body')}</p>
      </div>
      <button
        type="button"
        aria-label={t('inAppBrowser.dismiss')}
        onClick={() => {
          dismissInAppBanner();
          setHidden(true);
        }}
        className="-m-2 flex size-11 shrink-0 items-center justify-center rounded-lg hover:bg-accent"
      >
        <X className="size-4" aria-hidden />
      </button>
    </div>
  );
}

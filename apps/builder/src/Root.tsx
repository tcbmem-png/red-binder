import { useEffect, useState } from 'react';
import { App } from './App';
import { SiteLayout } from './components/SiteLayout';
import type { Locale } from './i18n/strings';
import { usePath } from './lib/router';
import { matchRoute } from './lib/routes';
import { HowItWorks } from './pages/HowItWorks';
import { HowItsBuilt } from './pages/HowItsBuilt';
import { StartOne } from './pages/StartOne';

const PAGES = {
  'how-it-works': HowItWorks,
  'how-its-built': HowItsBuilt,
  'start-one': StartOne,
};

/**
 * Top-level route switch. The language lives here so it carries from page to page (in memory only;
 * nothing is stored). The builder (`/`) owns its own chrome; the static content pages share
 * SiteLayout. Unknown paths fall back to the builder.
 */
export function Root() {
  const [locale, setLocale] = useState<Locale>('en');
  const toggleLocale = () => setLocale((l) => (l === 'en' ? 'es' : 'en'));
  const route = matchRoute(usePath());

  // Tells screen readers and browser translation which language the page is in.
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  if (route === 'builder') return <App locale={locale} onToggleLocale={toggleLocale} />;
  const Page = PAGES[route];
  return (
    <SiteLayout locale={locale} onToggleLocale={toggleLocale}>
      <Page locale={locale} />
    </SiteLayout>
  );
}

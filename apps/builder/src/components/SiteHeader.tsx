import { STRINGS, type Locale } from '../i18n/strings';
import { Link, useScrolled } from '../lib/router';
import { cn } from '../lib/utils';

/**
 * Shared header — BRANDING SIGN-OFF §2. Bone, no border at rest, a 1px hairline on scroll
 * (not sticky in v1). Wordmark routes home to the picker; one ink→red link to the explainer; the
 * EN/ES toggle is on every page. Red appears only on the square mark and on hyperlink hover.
 */
export function SiteHeader({
  locale,
  onToggleLocale,
}: {
  locale: Locale;
  onToggleLocale: () => void;
}) {
  const scrolled = useScrolled();
  const t = STRINGS[locale];

  return (
    <header
      className={cn(
        'bg-background transition-colors',
        scrolled ? 'border-b border-border' : 'border-b border-transparent',
      )}
    >
      <div className="mx-auto flex h-14 max-w-[680px] items-center justify-between px-5 sm:h-16 sm:px-6">
        <Link
          to="/"
          aria-label={`${t.appName} — ${t.home}`}
          className="-ml-2 inline-flex min-h-[44px] items-center gap-2 rounded-md px-2 no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span aria-hidden className="h-6 w-6 shrink-0 rounded-[6px] bg-binder" />
          <span className="text-[18px] font-bold leading-none text-foreground">{t.appName}</span>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={onToggleLocale}
            className="inline-flex min-h-[44px] items-center rounded-md border border-border px-3 text-sm font-bold text-foreground hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {t.langToggle}
          </button>
          <Link
            to="/how-it-works"
            className="inline-flex min-h-[44px] items-center rounded-md px-2 text-[16px] font-normal leading-tight text-foreground no-underline hover:text-binder hover:underline focus-visible:text-binder focus-visible:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {t.howItWorks}
          </Link>
        </nav>
      </div>
    </header>
  );
}

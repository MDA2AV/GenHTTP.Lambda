import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';

import { useBrand } from '@genhttp-lambda/kit/brand';
import { BrandLink } from '@genhttp-lambda/kit/components/BrandLink';
import { Footer } from '@genhttp-lambda/kit/components/Footer';
import { IconClose, IconMenu, IconMoon, IconSun } from '@genhttp-lambda/kit/components/Icons';
import { LanguageMenu, LanguageSwitch } from '@genhttp-lambda/kit/components/LanguageSwitch';
import { BAR_BUTTON } from '@genhttp-lambda/kit/components/Shell';
import { useT } from '@genhttp-lambda/kit/i18n';
import { useSourceT } from './i18n';
import { Link } from '@genhttp-lambda/kit/i18n/links';
import type { Theme } from '@genhttp-lambda/kit/theme';

/**
 * The frame of the published sources.
 *
 * Not the site's bar: these pages are not somewhere the landing page leads,
 * and a visitor who came to read code has no use for its menu. The brand
 * leads home, the section name leads to every project, and the language and
 * the theme are where they are on every other page - the rest of the width
 * belongs to the code. The footer is the site's, with the report link and
 * the legal pages a step away as everywhere.
 */
export function SourceShell({ theme, onToggleTheme, children }: {
  theme: Theme;
  onToggleTheme: () => void;
  children: ReactNode;
}) {
  const t = useT();
  const said = useSourceT();
  const brand = useBrand();
  const catalog = /(^|\/)source\/?$/.test(useLocation().pathname);

  const themeLabel = theme === 'dark' ? t.shell.lightMode : t.shell.darkMode;

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-30 shrink-0 border-b border-grey-200 bg-grey-50/90 backdrop-blur-md dark:border-ink-800 dark:bg-ink-950/90">
        {/* over the list, the bar keeps to its column; over a project's code, to the width the code takes */}
        <div className={`mx-auto flex items-center gap-3 py-3 ${catalog ? 'max-w-5xl px-5 sm:px-10' : 'px-4 sm:px-6'}`}>
          {/* the name leaves the bar on the narrowest phones, so the link says it */}
          <BrandLink label={said.shell.home(brand.name)} nameClassName="hidden min-[400px]:inline" />

          <span aria-hidden="true" className="text-lg font-light text-grey-300 dark:text-ink-700">/</span>

          <Link
            to="/source"
            className="whitespace-nowrap text-sm font-medium text-grey-700 underline-offset-4 hover:text-grey-900 hover:underline dark:text-grey-400 dark:hover:text-grey-100"
          >
            {said.shell.section}
          </Link>

          <nav className="ml-auto flex items-center gap-1" aria-label={t.shell.main}>
            <LanguageSwitch />

            <button
              type="button"
              onClick={onToggleTheme}
              className={`${BAR_BUTTON} hidden sm:inline-flex`}
              aria-label={themeLabel}
              title={themeLabel}
            >
              {theme === 'dark' ? <IconSun /> : <IconMoon />}
            </button>

            <Menu theme={theme} themeLabel={themeLabel} onToggleTheme={onToggleTheme} />
          </nav>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <Footer />
    </div>
  );
}

/** The theme and the languages on a phone, where the bar has no room for them. */
function Menu({ theme, themeLabel, onToggleTheme }: { theme: Theme; themeLabel: string; onToggleTheme: () => void }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const host = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) {
      return;
    }

    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);

    const onPointer = (event: PointerEvent) => {
      if (!host.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);

    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  return (
    <div ref={host} className="sm:hidden">
      <button
        type="button"
        onClick={() => setOpen((was) => !was)}
        className={BAR_BUTTON}
        aria-expanded={open}
        aria-controls="source-menu"
        aria-label={open ? t.shell.closeMenu : t.shell.openMenu}
      >
        {open ? <IconClose className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
      </button>

      {open && (
        <div id="source-menu" className="absolute inset-x-0 top-full border-b border-grey-200 bg-grey-50 py-2 shadow-lg shadow-grey-900/5 dark:border-ink-800 dark:bg-ink-900 dark:shadow-black/30">
          <button
            type="button"
            onClick={onToggleTheme}
            className="flex w-full items-center gap-2 px-5 py-3 text-left text-[15px] font-medium text-grey-800 hover:bg-grey-100 dark:text-grey-200 dark:hover:bg-ink-850"
          >
            {theme === 'dark' ? <IconSun /> : <IconMoon />}
            {themeLabel}
          </button>

          <div className="mx-5 my-2 border-t border-grey-200 dark:border-ink-800" />

          <LanguageMenu />
        </div>
      )}
    </div>
  );
}

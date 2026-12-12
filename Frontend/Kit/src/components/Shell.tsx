import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

import { BrandLink } from './BrandLink';
import { Footer } from './Footer';
import { IconClose, IconDiscord, IconGitHub, IconLock, IconMenu, IconMoon, IconSun } from './Icons';
import { LanguageMenu, LanguageSwitch } from './LanguageSwitch';
import { useT } from '../i18n';
import { NavLink } from '../i18n/links';
import { DISCORD, REPOSITORY, useProjectLinks } from '../installation';
import type { Theme } from '../theme';

/**
 * From which width of the screen a link has room in the bar; below it, it is
 * in the menu. The classes are written out in full for Tailwind to find.
 */
export type Room = 'always' | 'xs' | 'sm' | 'md' | 'lg';

const IN_BAR: Record<Room, string> = {
  always: '',
  xs: 'hidden min-[460px]:inline-flex',
  sm: 'hidden sm:inline-flex',
  md: 'hidden md:inline-flex',
  lg: 'hidden items-center gap-1.5 lg:inline-flex',
};

const IN_MENU: Record<Room, string> = {
  always: 'hidden',
  xs: 'min-[460px]:hidden',
  sm: 'sm:hidden',
  md: 'md:hidden',
  lg: '',
};

/** A page the bar links to. */
export interface ShellLink {
  to: string;
  label: string;
  room: Room;
  /** A lock in front of it, for the operator's panel. */
  locked?: boolean;
}

interface Props {
  theme: Theme;
  onToggleTheme: () => void;
  actions?: React.ReactNode;
  children: React.ReactNode;
  /** Fills the viewport instead of scrolling, used by the editor. */
  fixed?: boolean;
  /**
   * The bar's contents in the measure a site's pages are set in, so the name
   * stands above where their text starts - rather than across the window, as
   * the editor and the panel have it.
   */
  contained?: boolean;
  /**
   * The pages the bar links to, which differ between the sites: the
   * cloud's own pages, the showcase everywhere, and the operator's panel.
   * Without, the bar links to none.
   */
  links?: ShellLink[];
  /**
   * Whether the bar and its menu also link to Discord beside GitHub: shown on
   * the cloud site, while self-hosted installations keep Discord in the footer.
   */
  discord?: boolean;
}

/** A link in the bar: a quiet word, in the accent while it is the page being looked at. */
const tab = ({ isActive }: { isActive: boolean }) =>
  `inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-sm transition-colors ${
    isActive
      ? 'font-semibold text-accent-600 dark:text-accent-400'
      : 'font-medium text-grey-700 hover:text-grey-900 dark:text-grey-400 dark:hover:text-grey-100'
  }`;

/** What the bar holds besides the pages - the source, the theme, the menu - quieter than either. */
export const BAR_BUTTON =
  'inline-flex items-center justify-center gap-1.5 rounded-lg p-2 text-grey-700 transition-colors hover:bg-grey-100 hover:text-grey-900 dark:text-grey-400 dark:hover:bg-ink-850 dark:hover:text-grey-100';

export function Shell({ theme, onToggleTheme, actions, children, fixed, contained, links = [], discord = false }: Props) {
  const t = useT();
  const project = useProjectLinks();

  const themeLabel = theme === 'dark' ? t.shell.lightMode : t.shell.darkMode;

  return (
    <div className={fixed ? 'flex h-dvh flex-col overflow-hidden' : 'flex min-h-screen flex-col'}>
      {/*
        The page's own colour, a hairline under it, and the page showing
        through faintly as it moves under the bar.
      */}
      <header className="sticky top-0 z-30 shrink-0 border-b border-grey-200 bg-grey-50/90 backdrop-blur-md dark:border-ink-800 dark:bg-ink-950/90">
        <div className={`mx-auto flex items-center gap-4 py-3 ${contained ? 'max-w-5xl px-5 sm:px-10' : 'px-4 sm:px-6'}`}>
          <BrandLink />

          <nav className="ml-auto flex items-center gap-0.5 sm:gap-1" aria-label={t.shell.main}>
            {actions}

            {/* each link moves into the menu where the bar has no room for it */}
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} className={(state) => `${tab(state)} ${IN_BAR[link.room]}`}>
                {link.locked && <IconLock className="h-4 w-4" />}
                {link.label}
              </NavLink>
            ))}

            <LanguageSwitch />

            {/*
              the platform is open source wherever it runs, so every bar says
              where - but an organization's, whose colleagues come for their
              tools: here once the bar has room to spare beside the links of the
              longest languages, in the menu below that, and in the footer always
            */}
            {project && (
              <>
                <a
                  href={REPOSITORY}
                  target="_blank"
                  rel="noreferrer"
                  className={`${BAR_BUTTON} hidden xl:inline-flex`}
                  aria-label={t.shell.sourceOnGitHub}
                  title={t.shell.sourceOnGitHub}
                >
                  <IconGitHub />
                </a>

                {discord && (
                  <a
                    href={DISCORD}
                    target="_blank"
                    rel="noreferrer"
                    className={`${BAR_BUTTON} hidden xl:inline-flex`}
                    aria-label={t.shell.communityOnDiscord}
                    title={t.shell.communityOnDiscord}
                  >
                    <IconDiscord />
                  </a>
                )}
              </>
            )}

            <button
              type="button"
              onClick={onToggleTheme}
              className={`${BAR_BUTTON} hidden sm:inline-flex`}
              aria-label={themeLabel}
              title={themeLabel}
            >
              {theme === 'dark' ? <IconSun /> : <IconMoon />}
            </button>

            <Menu theme={theme} themeLabel={themeLabel} onToggleTheme={onToggleTheme} links={links} discord={discord} />
          </nav>
        </div>
      </header>

      <main className={fixed ? 'flex min-h-0 flex-1 flex-col' : 'flex-1'}>{children}</main>

      {!fixed && <Footer />}
    </div>
  );
}

interface MenuProps {
  theme: Theme;
  themeLabel: string;
  onToggleTheme: () => void;
  links: ShellLink[];
  discord: boolean;
}

/**
 * Everything the bar has no room for, behind one button. It shows up as soon
 * as the first link has to leave the bar, and holds all of the ones that did -
 * so the pages are all one tap away on a phone, just not all at once.
 */
function Menu({ theme, themeLabel, onToggleTheme, links, discord }: MenuProps) {
  const [open, setOpen] = useState(false);
  const host = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  const t = useT();
  const project = useProjectLinks();

  // going somewhere is the end of choosing where to go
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

  const item = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-2 px-5 py-3 text-[15px] transition-colors ${
      isActive
        ? 'font-semibold text-accent-600 dark:text-accent-400'
        : 'font-medium text-grey-800 hover:bg-grey-100 dark:text-grey-200 dark:hover:bg-ink-850'
    }`;

  return (
    <div ref={host} className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((was) => !was)}
        className={BAR_BUTTON}
        aria-expanded={open}
        aria-controls="site-menu"
        aria-label={open ? t.shell.closeMenu : t.shell.openMenu}
      >
        {open ? <IconClose className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
      </button>

      {open && (
        <div
          id="site-menu"
          className="absolute inset-x-0 top-full border-b border-grey-200 bg-grey-50 py-2 shadow-lg shadow-grey-900/5 sm:left-auto sm:right-4 sm:mt-2 sm:w-64 sm:rounded-xl sm:border dark:border-ink-800 dark:bg-ink-900 dark:shadow-black/30"
        >
          {links
            .filter((link) => link.room !== 'always')
            .map((link) => (
              <NavLink key={link.to} to={link.to} className={(state) => `${item(state)} ${IN_MENU[link.room]}`}>
                {link.locked && <IconLock className="h-4 w-4" />}
                {link.label}
              </NavLink>
            ))}

          {project && (
            <>
              <a
                href={REPOSITORY}
                target="_blank"
                rel="noreferrer"
                className="flex w-full items-center gap-2 px-5 py-3 text-[15px] font-medium text-grey-800 hover:bg-grey-100 dark:text-grey-200 dark:hover:bg-ink-850"
              >
                <IconGitHub />
                {t.shell.source}
              </a>

              {discord && (
                <a
                  href={DISCORD}
                  target="_blank"
                  rel="noreferrer"
                  className="flex w-full items-center gap-2 px-5 py-3 text-[15px] font-medium text-grey-800 hover:bg-grey-100 dark:text-grey-200 dark:hover:bg-ink-850"
                >
                  <IconDiscord />
                  Discord
                </a>
              )}
            </>
          )}

          <div className="mx-5 my-2 border-t border-grey-200 sm:hidden dark:border-ink-800" />

          <button
            type="button"
            onClick={onToggleTheme}
            className="flex w-full items-center gap-2 px-5 py-3 text-left text-[15px] font-medium text-grey-800 hover:bg-grey-100 sm:hidden dark:text-grey-200 dark:hover:bg-ink-850"
          >
            {theme === 'dark' ? <IconSun /> : <IconMoon />}
            {themeLabel}
          </button>

          {/* the bar has the switcher from here up */}
          <div className="sm:hidden">
            <div className="mx-5 my-2 border-t border-grey-200 dark:border-ink-800" />
            <LanguageMenu />
          </div>
        </div>
      )}
    </div>
  );
}

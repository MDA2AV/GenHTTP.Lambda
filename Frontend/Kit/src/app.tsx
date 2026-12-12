import React, { Component, useEffect, type ReactNode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';

import { IconSpinner } from './components/Icons';
import { Shell, type ShellLink } from './components/Shell';
import { ToastHost } from './components/Toast';
import { loadSite, useLanguage, useT } from './i18n';
import { inLanguage, isLanguage, languageOf, preferredLanguage } from './i18n/languages';
import { NotFound } from './pages/NotFound';
import { useTheme } from './theme';

/*
 * What every bundle's application does the same way: start, recover from a
 * part of it that would not load, and put the view at the top of a new page.
 */

const RELOADED = 'lambda-reloaded-for-chunk';

/**
 * Starts a bundle's application in the page: once the words of its language
 * are there, it takes over the markup the server sent with a rendered page,
 * or draws it where there is none.
 */
export function boot(app: ReactNode): void {
  /*
   * The browser puts a reloaded page back where it was left, which for a page
   * that opens on a full screen heading means reloading into the middle of the
   * example and never seeing the top. The router decides where the view is here,
   * so the browser is told not to.
   */
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }

  const root = document.getElementById('root')!;

  const tree = (
    <React.StrictMode>
      {/* navigating is a transition (React Router's default since 7), so a page
          in a language whose words are still on their way stays on screen
          until they are there */}
      <BrowserRouter>{app}</BrowserRouter>
    </React.StrictMode>
  );

  // the words of the page come first: the markup was rendered with them, and
  // taking it over while they are still on their way would draw nothing instead
  const language = languageOf(window.location.pathname) ?? preferredLanguage();

  const start = () => {
    // the public pages arrive rendered, for whoever reads them without running
    // this (see prerender.tsx) - those are taken over rather than drawn again
    if (root.firstElementChild !== null) {
      hydrateRoot(root, tree);
    } else {
      createRoot(root).render(tree);
    }
  };

  // a catalog that fails to arrive is asked for again by the page that needs it
  loadSite(language).then(start, start);
}

/**
 * Loads a part of the application fetched only by whoever opens it, and
 * recovers from the one way that reliably fails: the application was deployed
 * again while this tab was open, so the index it was built from names a chunk
 * the server no longer has. Fetching the page again is all it takes, and the
 * flag keeps a genuinely broken build from turning that into a loop.
 */
export function recovering<T>(load: () => Promise<T>): Promise<T> {
  return load()
    .then((loaded) => {
      sessionStorage.removeItem(RELOADED);
      return loaded;
    })
    .catch((error: unknown) => {
      if (sessionStorage.getItem(RELOADED) === null) {
        sessionStorage.setItem(RELOADED, '1');
        window.location.reload();
      }

      throw error;
    });
}

/** Every route starts at the top, the way arriving at a page does. */
export function useScrollToTop(): void {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
}

export interface LocalizedSiteProps {
  /** The navigation links shown in the shell bar and menu. */
  links: ShellLink[];
  /** The public page paths of the site without a language prefix (the keys of pages.json). */
  pages: ReadonlySet<string>;
  /** Whether a route fills the viewport instead of scrolling; defaults to the /build workspace. */
  isFixed?: (pathname: string) => boolean;
  /** Whether the bar and menu also link to Discord beside GitHub. */
  discord?: boolean;
  /** The localized <Route> elements rendered below /:language/*. A fallback NotFound route is appended. */
  children: ReactNode;
}

/**
 * The common shell and language-prefixed routing of a host's site: wraps the
 * page in the theme, toast host and shell, routes /:language/* to the site's
 * pages, and sends unlocalized page paths to the visitor's preferred language.
 */
export function LocalizedSite({ links, pages, isFixed = isWorkspace, discord = false, children }: LocalizedSiteProps) {
  const [theme, toggleTheme] = useTheme();
  const { pathname } = useLocation();

  useScrollToTop();

  return (
    <ToastHost>
      {/* the workspace fills the window, as a chat does: its conversation scrolls, its box stays at the foot */}
      <Shell theme={theme} onToggleTheme={toggleTheme} links={links} fixed={isFixed(pathname)} contained={!isFixed(pathname)} discord={discord}>
        <Routes>
          <Route path="/:language/*" element={<Localized pages={pages}>{children}</Localized>} />
          <Route path="*" element={<Unlocalized pages={pages} />} />
        </Routes>
      </Shell>
    </ToastHost>
  );
}

/**
 * The public pages, in the language their address names - "/de/build" is the
 * German build page. A first segment that is no language is an address
 * without one.
 */
function Localized({ pages, children }: { pages: ReadonlySet<string>; children: ReactNode }) {
  const { language } = useParams();

  if (!isLanguage(language)) {
    return <Unlocalized pages={pages} />;
  }

  return (
    <Routes>
      {children}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

/** Whether a path is the workspace, in any language. */
const isWorkspace = (pathname: string) => /^\/[a-z]{2}(-[a-z]{2})?\/build\/?$/.test(pathname);

/**
 * A public page asked for without a language. The server answers those with
 * a redirect to the language the visitor prefers; this is the same for a link
 * followed inside the application, and for the development server.
 */
function Unlocalized({ pages }: { pages: ReadonlySet<string> }) {
  const { pathname, search, hash } = useLocation();
  const language = useLanguage();

  const page = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;

  if (!pages.has(page)) {
    return <NotFound />;
  }

  return <Navigate to={inLanguage(language, page) + search + hash} replace />;
}

/** While the editor is on its way. */
export function Loading() {
  const t = useT();

  return (
    <div className="flex flex-1 items-center justify-center gap-2 text-sm text-slate-500">
      <IconSpinner />
      {t.common.loadingEditor}
    </div>
  );
}

/**
 * Catches a part of the application that refuses to load. Without one the
 * failed import leaves the fallback on screen for good, which reads as a
 * spinner that never stops.
 */
export class ChunkBoundary extends Component<{ children: ReactNode; page?: boolean }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) {
      return this.props.children;
    }

    return <ChunkFailure page={this.props.page} />;
  }
}

/** The editor, or a page of the published sources, that would not load. */
function ChunkFailure({ page = false }: { page?: boolean }) {
  const t = useT();

  return (
    <div className="mx-auto max-w-md px-5 py-20 text-center">
      <h1 className="text-lg font-semibold">{page ? t.common.pageFailed : t.common.editorFailed}</h1>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{t.common.editorFailedWhy}</p>
      <button
        type="button"
        onClick={() => {
          sessionStorage.removeItem(RELOADED);
          window.location.reload();
        }}
        className="btn-primary mt-6"
      >
        {t.common.reload}
      </button>
    </div>
  );
}

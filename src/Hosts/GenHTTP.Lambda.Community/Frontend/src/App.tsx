import { Route } from 'react-router-dom';

import { LocalizedSite } from '@genhttp-lambda/kit/app';
import type { ShellLink } from '@genhttp-lambda/kit/components/Shell';
import { Showcase } from '@genhttp-lambda/kit/pages/Showcase';

import { useT } from './i18n';
import pages from './pages.json';
import { Build } from './pages/Build';
import { Landing } from './pages/Landing';
import { Ship } from './pages/Ship';

/** The pages of this site, by their path without a language. */
const PAGES = new Set(Object.keys(pages));

/**
 * The pages of a community installation: its front page, the workspace that
 * builds apps (/build), the guide for an agent of one's own (/ship) and the
 * showcase - the same way round as genhttp.dev, with a simpler front page.
 * The editor, the panel and the published sources are components with
 * bundles of their own: a link there loads them.
 */
export function App() {
  const t = useT();

  const links: ShellLink[] = [
    // on the narrowest phones this one moves into the menu, the next stays
    { to: '/build', label: t.shell.build, room: 'xs' },
    { to: '/ship', label: t.shell.ship, room: 'always' },
    { to: '/showcase', label: t.shell.showcase, room: 'md' },
    { to: '/admin', label: t.shell.admin, room: 'lg', locked: true },
  ];

  return (
    <LocalizedSite links={links} pages={PAGES}>
      <Route index element={<Landing />} />
      <Route path="build" element={<Build />} />
      <Route path="ship" element={<Ship />} />
      <Route path="showcase" element={<Showcase />} />
    </LocalizedSite>
  );
}

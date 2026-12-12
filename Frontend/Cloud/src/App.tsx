import { Route } from 'react-router-dom';

import { LocalizedSite } from '@genhttp-lambda/kit/app';
import type { ShellLink } from '@genhttp-lambda/kit/components/Shell';
import { Showcase } from '@genhttp-lambda/kit/pages/Showcase';

import { useT } from './i18n';
import pages from './pages.json';
import { Build } from './pages/Build';
import { Imprint } from './pages/Imprint';
import { Landing } from './pages/Landing';
import { Privacy } from './pages/Privacy';
import { SelfHosting } from './pages/SelfHosting';
import { Ship } from './pages/Ship';
import { Terms } from './pages/Terms';

/** The pages of this site, by their path without a language. */
const PAGES = new Set(Object.keys(pages));

/**
 * The pages of genhttp.dev that are this host's own: the front page, which
 * shows what every app gets, the workspace that builds them (/build), the
 * guide for an agent of one's own (/ship), self-hosting, the showcase and the
 * legal pages. The editor, the panel and the published sources are
 * components of their own, with bundles of their own: a link there loads
 * them (see claim in main.tsx).
 */
export function App() {
  const t = useT();

  const links: ShellLink[] = [
    // on the narrowest phones this one moves into the menu, the next stays
    { to: '/build', label: t.shell.build, room: 'xs' },
    { to: '/ship', label: t.shell.ship, room: 'always' },
    // these join the bar later than their width in English would allow: the
    // same words in German or Portuguese take half as much room again
    { to: '/self-hosting', label: t.selfHosting.menu, room: 'md' },
    { to: '/showcase', label: t.shell.showcase, room: 'lg' },
    { to: '/admin', label: t.shell.admin, room: 'lg', locked: true },
  ];

  return (
    <LocalizedSite links={links} pages={PAGES} discord>
      <Route index element={<Landing />} />
      <Route path="build" element={<Build />} />
      <Route path="ship" element={<Ship />} />
      <Route path="self-hosting" element={<SelfHosting />} />
      <Route path="showcase" element={<Showcase />} />
      <Route path="terms" element={<Terms />} />
      <Route path="privacy" element={<Privacy />} />
      <Route path="imprint" element={<Imprint />} />
    </LocalizedSite>
  );
}

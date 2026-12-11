import { DISCORD, REPOSITORY, useInstallation, useProjectLinks } from '../installation';
import { useLanguage, useT } from '../i18n';
import { Link } from '../i18n/links';
import { ReportAbuse } from './ReportAbuse';

/** A link of the footer: as quiet as the rest of it, underlined under the pointer (ReportAbuse has the same). */
const LINK =
  'text-grey-700 underline-offset-4 transition-colors hover:text-grey-900 hover:underline dark:text-grey-400 dark:hover:text-grey-100';

/**
 * The bottom of every page that scrolls.
 *
 * Small, and under every page rather than behind a lambda: whoever needs the
 * report link is here because something hosted here did something to them,
 * and they have no reason to know the rest of this. The terms and the privacy
 * policy have to be a step away from wherever a visitor happens to be - where
 * the installation has them (see Installation).
 *
 * The Impressum is linked from the German pages only, which is the operator's
 * choice: § 5 DDG binds a site run from Germany in whatever language it is
 * read, so linking it everywhere is the safe setting. The page itself exists
 * in every language either way.
 *
 * The editor and the admin panel fill the screen and have none. They are
 * somewhere a visitor works, not a page they read to the end.
 */
export function Footer({ flush = false }: {
  /** Inside a column of a page that has its own measure: no margins of its own. */
  flush?: boolean;
}) {
  const said = useT().shell;
  const language = useLanguage();
  const installation = useInstallation();
  const project = useProjectLinks();

  return (
    <footer className="relative z-10 mt-16 w-full border-t border-grey-200 dark:border-ink-800">
      <div className={`flex flex-wrap items-center gap-x-5 gap-y-2 py-8 text-xs text-grey-700 dark:text-grey-400 ${flush ? '' : 'mx-auto max-w-5xl px-5 sm:px-10'}`}>
        {installation?.abuse && <ReportAbuse mailbox={installation.abuse} legal={installation.legal} />}

        {installation?.legal && (
          <>
            <Link to="/terms" className={LINK}>
              {said.terms}
            </Link>

            <Link to="/privacy" className={LINK}>
              {said.privacy}
            </Link>

            {language === 'de' && (
              <Link to="/imprint" className={LINK}>
                {said.imprint}
              </Link>
            )}
          </>
        )}

        <Link to="/editor/create" className={LINK}>
          {said.writeCode}
        </Link>

        {installation?.contact && (
          <a href={`mailto:${installation.contact}`} className={LINK}>
            {said.contact}
          </a>
        )}

        {/* what every installation runs, whoever runs it - but an organization's */}
        {project && (
          <>
            <a href={DISCORD} target="_blank" rel="noreferrer" className={LINK}>
              Discord
            </a>

            <a href={REPOSITORY} target="_blank" rel="noreferrer" className={LINK}>
              {said.source}
            </a>
          </>
        )}

        {/* the header carries this on anything wider than a phone */}
        <Link to="/admin" className={`${LINK} sm:hidden`}>
          {said.admin}
        </Link>
      </div>
    </footer>
  );
}

import { Link } from '@genhttp-lambda/kit/i18n/links';
import { usePublicPage } from '@genhttp-lambda/kit/meta';
import { Workspace } from '@genhttp-lambda/kit/workspace/Workspace';

import { useT } from '../i18n';

/**
 * The workspace of an installation somebody runs for themselves (see the
 * kit's Workspace): its build agent makes an app from a sentence and answers
 * about it afterwards. Where it has none, the box says so and leads to /ship.
 */
export function Build() {
  usePublicPage('/build');

  const said = useT().build;

  const intro = (
    <>
      <h1 className="text-4xl font-semibold leading-[1.06] tracking-display sm:text-5xl">{said.title}</h1>
      <p className="mt-4 text-[15px] leading-relaxed text-grey-700 dark:text-grey-400">{said.intro}</p>
    </>
  );

  const link = (to: string) => (text: string) => (
    <Link to={to} className="link">
      {text}
    </Link>
  );

  const after = (
    <p className="mt-12 border-t border-grey-200 pt-8 text-sm leading-relaxed text-grey-700 dark:border-ink-800 dark:text-grey-400">
      {said.other(link('/ship'), link('/editor/create'))}
    </p>
  );

  return <Workspace intro={intro} after={after} />;
}

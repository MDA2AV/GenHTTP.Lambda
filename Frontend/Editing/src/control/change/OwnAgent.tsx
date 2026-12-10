import { ConnectAgent } from '@genhttp-lambda/kit/components/ConnectAgent';
import { useOrigin } from '@genhttp-lambda/kit/site';
import { useEditorT } from '../../i18n';
import type { Control } from '../context';

/**
 * The other way to change a lambda: an agent of the owner's own, over MCP.
 * Below the box where this installation offers one, and the whole answer
 * where it does not.
 */
export function OwnAgent({ control, alone = false }: { control: Control; alone?: boolean }) {
  const said = useEditorT().change;
  const { origin } = useOrigin();
  const editor = `${origin}${control.lambda.editorPath}`;

  return (
    <section className={alone ? undefined : 'border-t border-slate-200 pt-6 dark:border-ink-800'}>
      <h2 className="text-[15px] font-medium">{alone ? said.offTitle : said.own}</h2>
      <p className="mb-4 mt-2 text-sm text-slate-600 dark:text-slate-400">{alone ? said.off : said.ownText}</p>
      <ConnectAgent origin={origin} editorLink={editor} />
    </section>
  );
}

import { Snippet } from '../../components/Snippet';
import { useEditorT } from '../../i18n';

/** How the code reaches the database, for whoever writes it - with the lines to copy. */
export function HowTo() {
  const said = useEditorT().data.database;

  return (
    <aside className="border-l-2 border-slate-300 pl-3 text-[13px] text-slate-600 dark:border-ink-700 dark:text-slate-400">
      <h3 className="font-medium text-slate-700 dark:text-slate-300">{said.howTo}</h3>
      <p className="mt-1 leading-relaxed">{said.howToText((text) => <Snippet text={text} label={said.copy} />)}</p>
    </aside>
  );
}

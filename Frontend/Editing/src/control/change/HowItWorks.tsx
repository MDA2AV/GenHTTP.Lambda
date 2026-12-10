import { IconDraft, IconEye, IconPlay, IconSpark } from '@genhttp-lambda/kit/components/Icons';
import { useEditorT } from '../../i18n';

/** What happens after the button, for somebody who has not pressed it yet. */
export function HowItWorks() {
  const said = useEditorT().change;
  const icons = [IconEye, IconDraft, IconPlay];

  return (
    <ol className="grid gap-5 pt-2 sm:grid-cols-3">
      {said.how.map((step, index) => {
        const Icon = icons[index] ?? IconSpark;

        return (
          <li key={step.title} className="flex gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-500/10 text-accent-500 dark:text-accent-400">
              <Icon className="h-3.5 w-3.5" />
            </span>
            <div>
              <p className="text-[13px] font-medium">{step.title}</p>
              <p className="mt-0.5 text-[13px] leading-relaxed text-slate-500">{step.text}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

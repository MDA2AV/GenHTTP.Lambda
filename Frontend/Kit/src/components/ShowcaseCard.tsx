import { shownAddress } from '../address';
import { useT } from '../i18n';
import { IconExternal } from './Icons';

interface Props {
  title: string;
  description: string;
  /** Where the lambda answers, shown on the card whether or not it links there. */
  address: string;
  /** Where the picture is, or a data address while it has not been saved yet. */
  image?: string | null;
  /** Where the card leads; none for the preview in the editor. */
  href?: string;
}

/**
 * One lambda on the showcase page.
 *
 * The picture carries it, so the picture gets most of the card and the words
 * are what is left: a title, a few lines cut where they overflow, and the
 * address it answers at, because that is what somebody will actually open.
 * The editor draws its preview with the same card, so what an owner sees
 * while writing is exactly what everybody else will see.
 */
export function ShowcaseCard({ title, description, address, image, href }: Props) {
  const shown = shownAddress(address);
  const said = useT().card;

  const body = (
    <>
      <div className="relative aspect-[16/10] overflow-hidden border-b border-grey-200 bg-grey-100 dark:border-ink-800 dark:bg-ink-850">
        {image ? (
          <img
            src={image}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-grey-500">{said.noPicture}</div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="line-clamp-1 text-base font-semibold">
          {title || <span className="text-grey-500">{said.title}</span>}
        </h3>

        <p className="mt-1.5 line-clamp-3 flex-1 whitespace-pre-line text-sm leading-relaxed text-grey-700 dark:text-grey-400">
          {description || <span className="text-grey-500">{said.description}</span>}
        </p>

        <p className="mt-4 flex items-center justify-between gap-2 font-mono text-xs text-accent-600 dark:text-accent-400">
          <span className="truncate">{shown}</span>
          <IconExternal className="h-3.5 w-3.5 shrink-0" />
        </p>
      </div>
    </>
  );

  // an object to pick up: its picture, its words and where it answers
  const frame = 'studio-object group flex h-full flex-col overflow-hidden rounded-xl bg-white transition-colors dark:bg-ink-900';

  if (!href) {
    return <div className={frame}>{body}</div>;
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`${frame} hover:border-accent-500 dark:hover:border-accent-400`}
      aria-label={said.opens(title, shown)}
    >
      {body}
    </a>
  );
}

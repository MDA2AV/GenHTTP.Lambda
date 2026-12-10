import { FileList } from '../components/AgentRun';
import { IconSpinner } from '../components/Icons';
import type { Attachments } from '../components/useAttachments';
import { useT } from '../i18n';

/**
 * The files a message goes with, above what is typed until it is sent: each
 * to be taken off again, and a spinner while one is still on its way up.
 * Nothing while there are none.
 */
export function AttachedFiles({ attachments, className }: { attachments?: Attachments | null; className: string }) {
  const said = useT().workspace.files;

  if (!attachments || (attachments.files.length === 0 && !attachments.uploading)) {
    return null;
  }

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      <FileList files={attachments.files} download={said.save} onRemove={attachments.remove} remove={said.remove} />
      {attachments.uploading && (
        <span role="status" className="inline-flex items-center">
          <IconSpinner className="h-4 w-4 text-slate-400" />
          <span className="sr-only">{said.uploading}</span>
        </span>
      )}
    </div>
  );
}

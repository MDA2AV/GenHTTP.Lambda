import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import { api, refusedToken, type AdminLambdaStorage, type AdminStorage } from '@genhttp-lambda/kit/api';
import { IconSpinner } from '@genhttp-lambda/kit/components/Icons';
import { useToast } from '@genhttp-lambda/kit/components/Toast';
import { Empty, Section, TierBadge } from '@genhttp-lambda/kit/ui/ui';
import { CHART_COLORS } from '@genhttp-lambda/kit/ui/palette';
import { Ranked } from '@genhttp-lambda/kit/ui/Ranked';
import { Fill, Segments } from './charts';
import { diskState, lambdaPage, type Access } from './context';
import { Card, Notice, Reading, Tile, Tiles, actionButton, bytes, plural, share, since } from './parts';

/** What each part of the data directory is, as the operator reads it. */
const PARTS: Record<string, { label: string; note: string }> = {
  versions: { label: 'Versions', note: 'Deduplicated code and resources for retained versions and drafts' },
  drafts: { label: 'Drafts', note: 'Active feature drafts and their isolated test data copies' },
  databases: { label: 'Databases', note: 'Lambda databases' },
  workspaces: { label: 'Workspaces', note: 'Runtime files saved by lambdas' },
  pictures: { label: 'Images', note: 'Site logo and showcase screenshots' },
  shared: { label: 'Shared files', note: 'Fonts, images, and static files shared across the installation' },
  git: { label: 'Git repositories', note: 'Cached Git history for cloned lambdas' },
  sources: { label: 'Published sources', note: 'Packaged archives for /source (regenerated on demand if missing)' },
  compiled: { label: 'Compiled assemblies', note: 'Cached Roslyn build output (regenerated on demand if missing)' },
  resources: { label: 'Unpacked resources', note: 'Extracted static assets for serving (regenerated on demand if missing)' },
  staging: { label: 'Staging', note: 'Temporary import/export archives (cleared on startup)' },
  platform: { label: 'Platform database', note: 'Lambda metadata, version records, settings, and encrypted secrets' },
  analytics: { label: 'Analytics', note: 'Aggregated visitor statistics (kept for 12 months)' },
  locations: { label: 'IP geolocation', note: 'Local GeoIP databases for logs and analytics (re-downloaded if missing)' },
  crawlers: { label: 'Crawler lists', note: 'Verified bot and crawler IP lists (re-downloaded if missing)' },
  other: { label: 'Other', note: 'Encryption key, crash state, and miscellaneous files' },
};

/**
 * The room the installation has, and what takes it: the volume - read as the
 * page is opened, since that is what runs out - and what the data directory
 * holds, by part and by lambda, as measured within the hour.
 */
export function StorageSection({ access }: { access: Access }) {
  const { token, deny, dark } = access;

  const toast = useToast();

  const [storage, setStorage] = useState<AdminStorage | null>(null);
  const [failure, setFailure] = useState<string | null>(null);
  const [measuring, setMeasuring] = useState(false);

  async function measure() {
    setMeasuring(true);

    try {
      setStorage(await api.admin.measureStorage(token));
      toast('Storage usage recalculated.', 'success');
    } catch (error) {
      if (refusedToken(error)) {
        deny();
      } else {
        toast('Could not recalculate storage usage.', 'error');
      }
    } finally {
      setMeasuring(false);
    }
  }

  useEffect(() => {
    api.admin.storage(token)
      .then(setStorage)
      .catch((error) => (refusedToken(error) ? deny() : setFailure('Could not load storage usage.')));
  }, [token, deny]);

  if (storage === null) {
    return (
      <Section title="Storage">
        <Reading what="the storage" failure={failure} />
      </Section>
    );
  }

  const { disk } = storage;
  const ours = storage.parts.reduce((sum, p) => sum + p.bytes, 0);
  const files = storage.parts.reduce((sum, p) => sum + p.files, 0);
  const state = diskState(disk);

  return (
    <Section
      title="Storage"
      hint={
        <>
          All installation data lives in <span className="font-mono">{storage.directory}</span>. Free disk space is
          checked live; directory usage is scanned hourly.
        </>
      }
      actions={
        <button type="button" onClick={measure} disabled={measuring} className={`btn-ghost ${actionButton}`}
                title="Scan all files now instead of waiting for the hourly job">
          {measuring && <IconSpinner />}
          Recalculate
        </button>
      }
    >
      {state && disk && (
        <div className="mb-6">
          <Notice tone={state === 'bad' ? 'problem' : 'wanted'} title={state === 'bad' ? 'Critically low disk space' : 'Low disk space'}>
            {bytes(disk.free)} remaining. Saves and runtime data writes will fail if disk space runs out. Deleting old
            drafts and unused lambdas frees the most space; compiled assemblies, unpacked resources, and published
            source archives regenerate automatically if cleared.
          </Notice>
        </div>
      )}

      <Tiles columns={3}>
        <Tile label="Free" value={disk ? bytes(disk.free) : 'unknown'} tone={state === 'bad' ? 'bad' : state === 'warn' ? 'warn' : undefined}
              detail={disk ? `${share(disk.free, disk.size)} of volume` : 'unavailable from host'}>
          {disk && <Fill used={disk.size - disk.free} of={disk.size} label="Disk space used" />}
        </Tile>
        <Tile label="Used by this installation" value={bytes(ours)} detail={`${plural(files, 'file')}, ${plural(storage.lambdas, 'lambda')}`} />
        <Tile label="Volume size" value={disk ? bytes(disk.size) : 'unknown'}
              detail={storage.measured ? `scanned ${since(storage.measured)} ago` : 'not scanned yet'} />
      </Tiles>

      {disk && (
        <div className="mt-6">
          <Card title="Volume breakdown" hint="Space used by this installation, other files on the volume, and free space.">
            <Segments
              label="Volume"
              dark={dark}
              unit={bytes}
              parts={[
                { label: 'This installation', value: ours, color: CHART_COLORS.blue },
                { label: 'Other files on volume', value: Math.max(0, disk.size - disk.free - ours), color: CHART_COLORS.grey },
                { label: 'Free', value: disk.free, color: ['#d2e3fc', '#394457'] },
              ]}
            />
          </Card>
        </div>
      )}

      <div className="mt-6">
        <Card title="Data directory breakdown" hint="Sorted by size, largest first.">
          <Ranked
            limit={Object.keys(PARTS).length}
            empty="Not scanned yet."
            rows={storage.parts.map((part) => ({
              key: part.kind,
              label: (
                <>
                  {PARTS[part.kind]?.label ?? part.kind}
                  <span className="ml-2 text-xs text-slate-500">{plural(part.files, 'file')}</span>
                </>
              ),
              value: part.bytes,
              said: bytes(part.bytes),
              aside: share(part.bytes, ours),
            }))}
          />
          <details className="mt-4 border-t border-grey-300 pt-3 text-xs text-slate-500 dark:border-ink-800">
            <summary className="cursor-pointer text-accent-600 dark:text-accent-400">What each part is</summary>
            <dl className="mt-2 space-y-1">
              {storage.parts.filter((p) => PARTS[p.kind]).map((part) => (
                <div key={part.kind} className="flex gap-2">
                  <dt className="w-40 shrink-0 text-ink-900 dark:text-slate-300">{PARTS[part.kind].label}</dt>
                  <dd>{PARTS[part.kind].note}</dd>
                </div>
              ))}
            </dl>
          </details>
        </Card>
      </div>

      <div className="mt-6">
        <Card title="Largest lambdas" hint="Runtime data against tier quota, plus versions, drafts, and cached artifacts." flush>
          <LambdaTable lambdas={storage.largest} />
        </Card>
      </div>

      <div className="mt-6">
        <Card
          title="Over storage quota"
          hint="Lambdas exceeding their tier’s data quota (typically after a tier change or reduced limit). Existing data stays readable, but new writes are blocked until usage drops below the limit."
          flush
        >
          {storage.over.length === 0 ? <Empty>All lambdas are within their storage quota.</Empty> : <LambdaTable lambdas={storage.over} />}
        </Card>
      </div>
    </Section>
  );
}

function LambdaTable({ lambdas }: { lambdas: AdminLambdaStorage[] }) {
  if (lambdas.length === 0) {
    return <Empty>No lambdas scanned yet.</Empty>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full whitespace-nowrap text-left text-[13px]">
        <thead className="text-xs text-slate-500">
          <tr className="border-b border-grey-300 dark:border-ink-800">
            <th className="px-4 py-2 font-medium">Lambda</th>
            <th className="px-3 py-2 font-medium">Tier</th>
            <th className="w-48 px-3 py-2 font-medium">Data / quota</th>
            <th className="px-3 py-2 text-right font-medium">Versions</th>
            <th className="px-3 py-2 text-right font-medium">Drafts</th>
            <th className="px-3 py-2 text-right font-medium" title="Git history, packaged source, compiled assemblies, and unpacked resources">Cached</th>
            <th className="px-4 py-2 text-right font-medium">Total</th>
          </tr>
        </thead>
        <tbody>
          {lambdas.map((lambda) => (
            <tr key={lambda.publicKey} className="border-b border-grey-300 last:border-0 dark:border-ink-800">
              <td className="px-4 py-2">
                <Link to={lambdaPage(lambda.publicKey)} className="font-mono text-accent-600 hover:underline dark:text-accent-400">{lambda.publicKey}</Link>
              </td>
              <td className="px-3 py-2"><TierBadge tier={lambda.tier} /></td>
              <td className="px-3 py-2">
                <div className="flex items-center justify-between gap-2 tabular-nums">
                  <span className={lambda.dataBytes > lambda.allowedBytes ? 'text-red-600 dark:text-red-400' : ''}>{bytes(lambda.dataBytes)}</span>
                  <span className="text-slate-500">{bytes(lambda.allowedBytes)}</span>
                </div>
                <div className="mt-1"><Fill used={lambda.dataBytes} of={lambda.allowedBytes} warn={0.7} label={`Data of ${lambda.publicKey}`} /></div>
              </td>
              <td className="px-3 py-2 text-right tabular-nums text-slate-500">{bytes(lambda.versionBytes)}</td>
              <td className="px-3 py-2 text-right tabular-nums text-slate-500">{bytes(lambda.draftBytes)}</td>
              <td className="px-3 py-2 text-right tabular-nums text-slate-500">{bytes(lambda.otherBytes)}</td>
              <td className="px-4 py-2 text-right font-medium tabular-nums">{bytes(lambda.totalBytes)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

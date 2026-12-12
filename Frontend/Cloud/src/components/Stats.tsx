import { useEffect, useState } from 'react';

import { useLanguage } from '@genhttp-lambda/kit/i18n';

import type { Messages } from '../locales/en';

interface CloudStats {
  apps: number;
  requestsPerDay: number;
  memoryBytes: number;
  cpuPercentage: number;
}

type Words = Messages['platform']['stats'];

const GB = 1024 * 1024 * 1024;

/**
 * Live figures from the cloud instance itself: how many apps sit on this
 * server, how much traffic a typical day brings, and how little memory and
 * CPU that takes. Fetched only in the browser so prerendered pages carry no
 * stale snapshot; omitted quietly if the endpoint is unreachable.
 */
export function Stats({ said }: { said: Words }) {
  const language = useLanguage();
  const [stats, setStats] = useState<CloudStats | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch('/stats', {
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    })
      .then((response) => (response.ok ? (response.json() as Promise<CloudStats>) : null))
      .then((data) => {
        if (data && typeof data.apps === 'number') {
          setStats(data);
        }
      })
      .catch(() => {
        // landing page stays complete without live figures
      });

    return () => controller.abort();
  }, []);

  if (!stats) {
    return null;
  }

  const apps = new Intl.NumberFormat(language).format(stats.apps);
  const requests = formatRequests(stats.requestsPerDay, language);
  const memory = formatGigabytes(stats.memoryBytes, language);
  const cpu = formatCpu(stats.cpuPercentage, language);

  return (
    <div aria-label={said.live} className="rise mt-12">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 pb-3">
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500 motion-safe:animate-pulse dark:bg-emerald-400"
          />
          <span className="font-mono text-xs font-medium uppercase tracking-wider text-grey-700 dark:text-grey-400">
            {said.live}
          </span>
        </div>
        <span className="text-xs text-grey-500 dark:text-grey-400">{said.note}</span>
      </div>

      <dl className="grid grid-cols-2 border-y border-grey-200 lg:grid-cols-4 dark:border-ink-800">
        <Cell label={said.apps} value={apps} sub={said.appsSub} className="py-5 pr-4 lg:pr-6" />

        <Cell
          label={said.requests}
          value={requests.num}
          unit={requests.unit}
          tightUnit
          sub={said.requestsSub}
          className="border-l border-grey-200 py-5 pl-4 lg:px-6 dark:border-ink-800"
        />

        <Cell
          label={said.memory}
          value={memory}
          unit="GB"
          sub={said.memorySub}
          className="border-t border-grey-200 py-5 pr-4 lg:border-l lg:border-t-0 lg:px-6 dark:border-ink-800"
        />

        <Cell
          label={said.cpu}
          value={cpu}
          unit="%"
          tightUnit
          sub={said.cpuSub}
          className="border-l border-t border-grey-200 py-5 pl-4 lg:border-t-0 lg:pl-6 dark:border-ink-800"
        />
      </dl>
    </div>
  );
}

interface CellProps {
  label: string;
  value: string;
  unit?: string;
  tightUnit?: boolean;
  sub: string;
  className: string;
}

function Cell({ label, value, unit, tightUnit, sub, className }: CellProps) {
  return (
    <div className={className}>
      <dt className="text-xs font-medium text-grey-700 dark:text-grey-400">{label}</dt>
      <dd className="mt-1.5 text-3xl font-semibold tabular-nums tracking-tight sm:text-4xl">
        {value}
        {unit && (
          <span className={`text-xl font-normal text-grey-500 sm:text-2xl dark:text-grey-400 ${tightUnit ? 'ml-0.5' : 'ml-1'}`}>
            {unit}
          </span>
        )}
      </dd>
      <p className="mt-1 text-xs text-grey-500 dark:text-grey-400">{sub}</p>
    </div>
  );
}

function formatNumber(value: number, language: string, digits: number): string {
  return new Intl.NumberFormat(language, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
}

function formatRequests(value: number, language: string): { num: string; unit?: string } {
  if (value >= 1_000_000) {
    return { num: formatNumber(value / 1_000_000, language, 1), unit: 'M' };
  }

  if (value >= 1_000) {
    return { num: formatNumber(value / 1_000, language, value < 100_000 ? 1 : 0), unit: 'k' };
  }

  return { num: new Intl.NumberFormat(language).format(value) };
}

function formatGigabytes(bytes: number, language: string): string {
  const gb = bytes / GB;

  return formatNumber(gb, language, gb < 10 ? 2 : 1);
}

function formatCpu(percentage: number, language: string): string {
  if (percentage > 0 && percentage < 0.1) {
    return `<${formatNumber(0.1, language, 1)}`;
  }

  return formatNumber(percentage, language, percentage < 10 ? 1 : 0);
}

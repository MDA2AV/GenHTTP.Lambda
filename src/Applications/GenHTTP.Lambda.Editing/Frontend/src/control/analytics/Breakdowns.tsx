import { useMemo, useState, type ReactNode } from 'react';

import type { AnalyticsValue } from '@genhttp-lambda/kit/api';
import { IconCheck } from '@genhttp-lambda/kit/components/Icons';
import { count, percent } from '@genhttp-lambda/kit/ui/format';
import { Ranked, type Rank } from '@genhttp-lambda/kit/ui/Ranked';
import { pill } from '@genhttp-lambda/kit/ui/ui';
import { useEditorT } from '../../i18n';

/*
 * The devices in a fixed categorical order, validated as a set against both
 * surfaces (light needs its labels, which the legend gives). "Other" is the
 * neutral grey, since it is not an identity of its own.
 */
const DEVICES: Record<string, [string, string]> = {
  desktop: ['#1a73e8', '#4285f4'],
  mobile: ['#eb6834', '#d95926'],
  tablet: ['#1baf7a', '#199e70'],
  bot: ['#eda100', '#c98500'],
  other: ['#9aa0a6', '#5f6368'],
};

const DEVICE_ORDER = ['desktop', 'mobile', 'tablet', 'bot', 'other'];

/**
 * What a breakdown counted, the largest first, each over a bar as long as
 * its share of the largest and with its share of all of them on hover.
 */
export function Breakdown({ values, by, name, mono = false, icon, rest }: {
  values: AnalyticsValue[];
  by: 'views' | 'hits';
  name: (value: string) => ReactNode;
  mono?: boolean;
  icon?: ReactNode;
  /** A row for what the values leave over - the visitors no site sent. */
  rest?: { label: string; value: number };
}) {
  const said = useEditorT().analytics;

  const rows: Rank[] = [
    ...values.map((v) => ({ key: v.value, label: name(v.value), value: v[by], mono, icon })),
    ...(rest && rest.value > 0 ? [{ key: '\u0000rest', label: rest.label, value: rest.value, muted: true }] : []),
  ].sort((a, b) => b.value - a.value);

  const whole = rows.reduce((total, r) => total + r.value, 0);

  return <Ranked rows={rows.map((row) => ({ ...row, title: said.share(percent(row.value, whole), count(whole)) }))} empty={said.none} />;
}

/** The countries by their names in the reader's language, their codes beside them. */
export function Countries({ values, by, tag }: { values: AnalyticsValue[]; by: 'views' | 'hits'; tag: string }) {
  const said = useEditorT().analytics;

  const names = useMemo(() => {
    try {
      return new Intl.DisplayNames([tag], { type: 'region' });
    } catch {
      return null;
    }
  }, [tag]);

  const named = (code: string) => {
    if (code === '') {
      return said.unknownCountry;
    }

    try {
      return names?.of(code) ?? code;
    } catch {
      return code;
    }
  };

  return (
    <Breakdown
      values={values}
      by={by}
      name={(code) => (
        <>
          <span className="mr-2 inline-block w-6 font-mono text-[11px] text-slate-400">{code || '··'}</span>
          {named(code)}
        </>
      )}
    />
  );
}

/**
 * The devices as one bar of their shares, part of a whole, with a legend
 * that names each and says its share - identity never rests on colour.
 */
function Devices({ values, by, dark }: { values: AnalyticsValue[]; by: 'views' | 'hits'; dark: boolean }) {
  const said = useEditorT().analytics;

  const parts = DEVICE_ORDER.map((id) => ({ id, value: values.find((v) => v.value === id)?.[by] ?? 0 })).filter((p) => p.value > 0);
  const whole = parts.reduce((total, p) => total + p.value, 0);

  if (whole === 0) {
    return <p className="py-6 text-center text-sm text-slate-500">{said.none}</p>;
  }

  const word = (id: string) => said.device[id as keyof typeof said.device] ?? id;

  return (
    <div>
      <div className="flex h-3 w-full gap-0.5 overflow-hidden rounded-sm" role="img" aria-label={parts.map((p) => `${word(p.id)} ${percent(p.value, whole)}`).join(', ')}>
        {parts.map((p) => (
          <span key={p.id} className="h-full first:rounded-l-sm last:rounded-r-sm" style={{ width: `${(p.value / whole) * 100}%`, background: DEVICES[p.id][dark ? 1 : 0] }} />
        ))}
      </div>

      <ul className="mt-4 space-y-2">
        {parts.map((p) => (
          <li key={p.id} className="flex items-center gap-2 text-[13px]">
            <span className="h-2.5 w-2.5 shrink-0 rounded-sm" style={{ background: DEVICES[p.id][dark ? 1 : 0] }} aria-hidden="true" />
            <span className="flex-1">{word(p.id)}</span>
            <span className="tabular-nums text-slate-500">{count(p.value)}</span>
            <span className="w-12 text-right font-medium tabular-nums">{percent(p.value, whole)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * A crawler by its operator's name, marked as confirmed, where it came from
 * the addresses the operator publishes - or by the kind of program it is.
 */
export function Crawler({ value, confirmed }: { value: string; confirmed: string[] }) {
  const said = useEditorT().analytics;
  const kinds: Record<string, string> = said.crawlerKinds;

  if (confirmed.includes(value)) {
    return (
      <span className="inline-flex items-center gap-1.5" title={said.confirmed(value)}>
        {value}
        <IconCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
        <span className="sr-only">{said.confirmed(value)}</span>
      </span>
    );
  }

  return <>{kinds[value] ?? value}</>;
}

/**
 * What visitors came with - the devices, and the browsers and systems of
 * people - one card with a pill for each, so a group's cards pair up.
 */
export function Agents({ devices, browsers, systems, by, dark }: {
  devices: AnalyticsValue[];
  browsers: AnalyticsValue[];
  systems: AnalyticsValue[];
  by: 'views' | 'hits';
  dark: boolean;
}) {
  const said = useEditorT().analytics;
  const [showing, setShowing] = useState<'devices' | 'browsers' | 'systems'>('devices');

  const values = (showing === 'browsers' ? browsers : systems).filter((v) => v[by] > 0);

  return (
    <section className="surface flex min-w-0 flex-col p-4">
      <div role="tablist" className="flex flex-wrap gap-1.5">
        {(['devices', 'browsers', 'systems'] as const).map((id) => (
          <button key={id} type="button" role="tab" aria-selected={showing === id} onClick={() => setShowing(id)} className={pill(showing === id)}>
            {said[id]}
          </button>
        ))}
      </div>
      <div className="mt-3 flex-1">
        {showing === 'devices' ? (
          <Devices values={devices} by={by} dark={dark} />
        ) : (
          <Breakdown values={values} by={by} name={(value) => (value === 'other' ? said.device.other : value)} />
        )}
      </div>
    </section>
  );
}

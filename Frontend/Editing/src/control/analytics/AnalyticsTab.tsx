import { useEffect, useMemo, useState } from 'react';

import { absoluteAddress } from '@genhttp-lambda/kit/address';
import { ApiError, api, isDemo, type LambdaAnalytics } from '@genhttp-lambda/kit/api';
import { Dialog } from '@genhttp-lambda/kit/components/Dialog';
import { IconGlobe, IconLock, IconSpinner } from '@genhttp-lambda/kit/components/Icons';
import { useToast } from '@genhttp-lambda/kit/components/Toast';
import { useLanguage } from '@genhttp-lambda/kit/i18n';
import { tagOf } from '@genhttp-lambda/kit/i18n/languages';
import { Section, Switch, pill } from '@genhttp-lambda/kit/ui/ui';
import { useEditorT } from '../../i18n';
import { useControl } from '../context';
import { Agents, Breakdown, Countries, Crawler } from './Breakdowns';
import { Card, Group } from './Cards';
import { sum, withoutBots, type Measure } from './counts';
import { Daily } from './Daily';
import { Figures } from './Figures';
import { Nudge } from './Nudge';
import { Off } from './Off';

/** The time ranges offered; those longer than the tier shows are offered locked. */
const RANGES = [7, 30, 90, 365];

/** Whether the owner counts the pages bots opened as well, remembered in their browser. */
const BOTS = 'lambda-analytics-bots';

function rememberedBots(): boolean {
  try {
    return localStorage.getItem(BOTS) === 'yes';
  } catch {
    return false;
  }
}

/**
 * Who visits the lambda: how many people come each day, which pages they
 * open, which sites send them, from which countries and on what.
 *
 * Off until the owner switches it on - then counted by the platform, in
 * front of the lambda, by day, and written down every few minutes. The same
 * in both views and in the words of the simple one: an owner who never reads
 * the code wants to know who comes as much as one who does.
 *
 * The figures at the top pick what the chart under them shows, so the page
 * answers one question at a time - how many came - before the cards below
 * answer the others: to what, from where, on what.
 */
export function AnalyticsTab() {
  const control = useControl();
  const { privateKey, lambda } = control;

  const t = useEditorT();
  const said = t.analytics;
  const title = t.frame.sections.analytics;

  // the tier an app would move to to see more, as the installation calls it,
  // or nothing where there is none
  const policy = lambda.tierPolicy;
  const above = policy.above != null ? (policy.aboveLabel ?? t.shared.tiers[policy.above] ?? policy.above) : null;
  const tag = tagOf(useLanguage());
  const toast = useToast();

  // a month to begin with - a week where the tier shows no more, which the
  // server says - rather than all of a year, of which the last weeks are
  // what an owner opens the page for
  const [days, setDays] = useState<number | null>(30);
  const [state, setState] = useState<LambdaAnalytics | null>(null);
  const [failure, setFailure] = useState<string | null>(null);
  const [measure, setMeasure] = useState<Measure>('visitors');
  const [switching, setSwitching] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [bots, setBots] = useState(rememberedBots);

  const toggleBots = () => {
    setBots((were) => {
      try {
        localStorage.setItem(BOTS, were ? 'no' : 'yes');
      } catch {
        // a browser that keeps nothing starts with people only, which is fine
      }

      return !were;
    });
  };

  // the pages people opened, unless the owner asked for those of bots as
  // well: worked out here rather than asked for again, so the switch answers
  // at once
  const people = useMemo(() => state && withoutBots(state), [state]);
  const shown = bots ? state : people;

  /*
   * Read when opened and when the range changes, and again when the page is
   * looked at after a while away - not on a timer: the figures move every few
   * minutes, not every few seconds.
   */
  useEffect(() => {
    let alive = true;

    const load = () =>
      api
        .analytics(privateKey, days ?? undefined)
        .then((found) => {
          if (alive) {
            setState(found);
            setFailure(null);
          }
        })
        .catch((error) => alive && setFailure(error instanceof ApiError ? error.message : said.loadFailed));

    load();

    const back = () => document.visibilityState === 'visible' && load();

    document.addEventListener('visibilitychange', back);

    return () => {
      alive = false;
      document.removeEventListener('visibilitychange', back);
    };
  }, [privateKey, days, said]);

  async function switchOn() {
    setSwitching(true);

    try {
      setState(await api.enableAnalytics(privateKey));
      toast(said.switchedOn, 'success');
    } catch (error) {
      toast(error instanceof ApiError ? error.message : said.switchOnFailed, 'error');
    } finally {
      setSwitching(false);
    }
  }

  async function switchOff() {
    setSwitching(true);

    try {
      await api.disableAnalytics(privateKey);
      setConfirming(false);
      setState(await api.analytics(privateKey));
      toast(said.switchedOff, 'success');
    } catch (error) {
      toast(error instanceof ApiError ? error.message : said.switchOffFailed, 'error');
    } finally {
      setSwitching(false);
    }
  }

  if (!state || !shown || !people) {
    return (
      <Section title={title}>
        {failure ? (
          <p className="text-sm text-red-500">{failure}</p>
        ) : (
          <div className="flex items-center gap-2 text-sm text-slate-500"><IconSpinner /> {said.loading}</div>
        )}
      </Section>
    );
  }

  if (!state.enabled || !state.totals || !state.daily) {
    return (
      <Section title={title} hint={said.hint}>
        <Off window={state.window} above={above} demo={isDemo(lambda.tier)} busy={switching} onSwitch={switchOn} />
      </Section>
    );
  }

  const dark = control.theme === 'dark';
  const date = (day: string, options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' }) =>
    new Date(`${day}T00:00:00Z`).toLocaleDateString(tag, { ...options, timeZone: 'UTC' });

  // pages opened where there are any, by bots included, so the switch never
  // turns the page into another; an app that only answers calls is described
  // by what it was asked for
  const by: 'views' | 'hits' = state.totals.views > 0 ? 'views' : 'hits';
  const hidden = state.earliest != null && state.earliest < state.from;

  const ranges = (
    <div role="radiogroup" aria-label={said.range} className="flex flex-wrap gap-1.5">
      {RANGES.map((range) => {
        const locked = range > state.window;
        const active = range === state.days || (range === 365 && state.days >= 365);

        return (
          <button
            key={range}
            type="button"
            role="radio"
            aria-checked={active}
            aria-disabled={locked}
            title={locked && above ? said.premiumRange(above) : undefined}
            onClick={() => !locked && setDays(range)}
            className={`${pill(active)} ${locked ? 'cursor-not-allowed opacity-60' : ''}`}
          >
            {locked && <IconLock className="h-3 w-3" />}
            {said.days(range)}
          </button>
        );
      })}
    </div>
  );

  /*
   * Beside the ranges rather than in the page views' own group, since it
   * changes the figure at the top and its chart as well. Only where pages
   * are opened: requests and visitors are what they are either way.
   */
  const toolbar = (
    <>
      {ranges}
      {by === 'views' && (
        <label title={said.botsHint} className="ml-auto inline-flex cursor-pointer items-center gap-2 text-[13px] text-slate-600 dark:text-slate-400">
          <span id="analytics-bots">{said.bots}</span>
          <Switch on={bots} onToggle={toggleBots} labelledBy="analytics-bots" />
        </label>
      )}
    </>
  );

  return (
    <Section title={title} hint={said.hint} pills={toolbar}>
      {hidden && above && (
        <Nudge since={date(state.earliest!, { day: 'numeric', month: 'long', year: 'numeric' })} tier={above} address={absoluteAddress(lambda.address)} />
      )}

      <Figures state={shown} measure={measure} onPick={setMeasure} bots={bots} />

      <Daily state={shown} measure={measure} dark={dark} date={date} />

      {/*
        * In two groups by what their numbers count, since the two can be far
        * apart: a person opens a page and it loads a dozen things, a crawler
        * asks for a hundred that are no page at all. An app that has no pages
        * people open is described by its requests alone.
        */}
      {by === 'views' && (
        <Group title={said.views} hint={said.viewsHint} badge={bots ? said.withBots : undefined}>
          <Card title={said.pages} hint={bots ? said.pagesHintBots : said.pagesHint}>
            <Breakdown
              values={(shown.pages ?? []).filter((p) => p.views > 0)}
              by="views"
              mono
              name={(value) => (value === '(other)' ? said.other : value)}
            />
          </Card>

          {/* people's, whatever the switch says: a bot comes from nowhere, and would be counted as typed in */}
          <Card title={said.sources} hint={said.sourcesHint}>
            <Breakdown
              values={(people.referrers ?? []).filter((r) => r.views > 0)}
              by="views"
              name={(value) => (value === '(other)' ? said.other : value)}
              icon={<IconGlobe className="h-3.5 w-3.5 shrink-0 text-slate-400" />}
              rest={{ label: said.direct, value: Math.max(0, people.totals!.views - sum(people.referrers, 'views')) }}
            />
          </Card>

          <Card title={said.countries} hint={said.countriesHint}>
            <Countries values={(shown.countries ?? []).filter((c) => c.views > 0)} by="views" tag={tag} />
          </Card>

          <Agents devices={shown.devices ?? []} browsers={shown.browsers ?? []} systems={shown.systems ?? []} by="views" dark={dark} />
        </Group>
      )}

      <Group title={said.hits} hint={said.hitsHint}>
        <Card title={said.requested} hint={by === 'hits' ? said.requestedHint : undefined}>
          <Breakdown values={state.pages ?? []} by="hits" mono name={(value) => (value === '(other)' ? said.other : value)} />
        </Card>

        {by === 'hits' && (
          <>
            <Card title={said.sources} hint={said.sourcesHint}>
              <Breakdown
                values={state.referrers ?? []}
                by="hits"
                name={(value) => (value === '(other)' ? said.other : value)}
                icon={<IconGlobe className="h-3.5 w-3.5 shrink-0 text-slate-400" />}
              />
            </Card>

            <Card title={said.countries} hint={said.countriesHint}>
              <Countries values={state.countries ?? []} by="hits" tag={tag} />
            </Card>

            <Agents devices={state.devices ?? []} browsers={state.browsers ?? []} systems={state.systems ?? []} by="hits" dark={dark} />
          </>
        )}

        <Card title={said.crawlers} hint={said.crawlersHint}>
          {(state.crawlers ?? []).length === 0 ? (
            <p className="py-6 text-center text-sm text-slate-500">{said.noCrawlers}</p>
          ) : (
            <Breakdown values={state.crawlers ?? []} by="hits" name={(value) => <Crawler value={value} confirmed={state.confirmedCrawlers ?? []} />} />
          )}
        </Card>
      </Group>

      <footer className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-200 pt-4 text-xs text-slate-500 dark:border-ink-800">
        <span>
          {said.footer(Math.max(1, Math.round(state.intervalSeconds / 60)))}{' '}
          {state.updated && said.updated(new Date(state.updated).toLocaleTimeString(tag, { hour: '2-digit', minute: '2-digit' }))}{' '}
          {state.since && said.since(new Date(state.since).toLocaleDateString(tag, { day: 'numeric', month: 'long', year: 'numeric' }))}
        </span>
        <button type="button" onClick={() => setConfirming(true)} className="ml-auto text-red-500 hover:underline dark:text-red-400">
          {said.switchOff}
        </button>
      </footer>

      <Dialog
        title={said.switchOffTitle}
        open={confirming}
        onClose={() => setConfirming(false)}
        footer={
          <>
            <button type="button" onClick={() => setConfirming(false)} className="btn-ghost">{said.keep}</button>
            <button type="button" onClick={switchOff} disabled={switching} className="btn-danger">
              {switching && <IconSpinner />}
              {said.switchOffConfirm}
            </button>
          </>
        }
      >
        <p className="text-sm text-slate-600 dark:text-slate-400">{said.switchOffText}</p>
      </Dialog>
    </Section>
  );
}

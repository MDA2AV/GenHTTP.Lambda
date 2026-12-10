import { useEffect, useState } from 'react';

import { api, refusedToken, type TypicalDay } from '@genhttp-lambda/kit/api';
import { Ago, Section } from '@genhttp-lambda/kit/ui/ui';
import type { Access } from './context';
import { Card, Fact, Facts, Reading, count, share } from './parts';
import { DayChart, counted, describe, zone } from './day';

/**
 * When the installation is usually quiet: every request the server answers,
 * by the hour of a typical day - what work that can wait is planned by. Read
 * only: it is counted, not set.
 */
export function QuietHoursSection({ access }: { access: Access }) {
  const { token, deny, dark } = access;

  const [day, setDay] = useState<TypicalDay | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api.admin.quietHours(token)
      .then(setDay)
      .catch((problem) => {
        if (refusedToken(problem)) {
          deny();
        } else {
          setError('Could not load quiet hours data.');
        }
      });
  }, [token, deny]);

  const total = day ? day.hours.reduce((sum, h) => sum + h, 0) : 0;

  return (
    <Section title="Quiet hours" hint="Rolling hourly traffic profile used to schedule background maintenance during low-traffic periods. Updated hourly with recent days weighted more heavily.">
      {day === null ? (
        <Reading what="quiet hours" failure={error} />
      ) : (
        <div className="space-y-6">
          <Card title="Typical daily traffic" hint={`Average requests per hour in your local time (${zone()}).`}>
            {counted(day) ? (
              <DayChart day={day} dark={dark} label="Typical hourly requests" stretch="quietest" />
            ) : (
              <p className="text-[13px] text-slate-500">No data recorded yet. The first bucket is saved one hour after startup.</p>
            )}
          </Card>

          <Card title="Summary">
            <Facts>
              <Fact label="Quietest window">
                {day.known ? <>{describe(day, 'quietest').ranges} <span className="text-slate-500">({zone()})</span></> : 'Not determined yet'}
              </Fact>
              <Fact label="Share of daily traffic">{day.known ? share(day.quietShare, 1) : '-'}</Fact>
              <Fact label="Typical daily volume">{counted(day) ? `${count(Math.round(total))} requests` : '-'}</Fact>
              <Fact label="Tracking since">{day.since ? <Ago at={day.since} /> : '-'}</Fact>
              <Fact label="Last updated">{day.updated ? <Ago at={day.updated} /> : '-'}</Fact>
              <Fact label="Used by">Database optimization (Settings)</Fact>
            </Facts>

            {!day.known && (
              <p className="mt-4 text-[13px] text-slate-500">
                Requires at least 24 hours of hourly samples. Until then, database optimization defaults to 03:00 server time.
              </p>
            )}
          </Card>
        </div>
      )}
    </Section>
  );
}

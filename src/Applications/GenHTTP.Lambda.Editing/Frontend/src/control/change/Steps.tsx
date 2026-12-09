import type { ReactNode } from 'react';

import type { AgentStep, ChangeJob } from '@genhttp-lambda/kit/api';
import { RunLog } from '@genhttp-lambda/kit/components/AgentRun';
import { useEditorT } from '../../i18n';
import type { Words } from './words';

/**
 * Everything the agent did. The simple view keeps what the agent said and
 * leaves out the tools it called: "Looking at how the scores are stored"
 * means something to the owner, "Changing lambda.cs" does not.
 */
export function Timeline({ job, running, simple }: { job: ChangeJob; running: boolean; simple: boolean }) {
  const said = useEditorT().change;
  const steps = simple ? job.steps.filter((step) => step.kind === 'say') : job.steps;

  return (
    <RunLog
      steps={steps}
      running={running}
      label={said.log}
      count={simple ? steps.length : steps.filter((step) => step.kind !== 'say').length}
      describe={(step) => (
        <>
          <StepText step={step} said={said} />
          <Marks step={step} said={said} />
        </>
      )}
    />
  );
}

/** A file name set as one. */
const File = ({ name }: { name: string }) => <code className="font-mono text-[12px] text-slate-700 dark:text-slate-300">{name}</code>;

/** A few file names, and how many more there are. */
function Files({ names, said }: { names: string[]; said: Words }) {
  const shown = names.slice(0, 3);

  return (
    <>
      {shown.map((name, index) => (
        <span key={name}>
          {index > 0 && ', '}
          <File name={name} />
        </span>
      ))}
      {names.length > shown.length && <span className="text-slate-400"> {said.steps.more(names.length - shown.length)}</span>}
    </>
  );
}

/** What a step is, in the owner's words. */
export function StepText({ step, said }: { step: AgentStep; said: Words }) {
  const words = said.steps;

  switch (step.kind) {
    case 'say':
      return <>{step.text}</>;
    case 'guide':
      return <>{words.guide}</>;
    case 'demos':
      return <>{words.demos}</>;
    case 'read':
      return <>{step.files?.length ? words.readFile(<File name={step.files[0]} />) : step.preview ? words.readFeature : words.read}</>;
    case 'logs':
      return <>{step.preview ? words.logsPreview : words.logs}</>;
    case 'create':
      return <>{words.create}</>;
    case 'feature':
      return <>{step.done && step.feature ? words.featureStarted(<strong className="font-medium">{step.feature}</strong>) : words.feature}</>;
    case 'update':
      return <>{step.version != null ? words.rebase(step.version) : words.update}</>;
    case 'merge':
      return <>{words.merge}</>;
    case 'discard':
      return <>{words.discard}</>;
    case 'write': {
      const files = step.files ?? [];
      const removed = step.removed ?? [];

      return (
        <>
          {files.length > 0 && (step.whole ? words.writeAll(<Files names={files} said={said} />) : words.write(<Files names={files} said={said} />))}
          {removed.length > 0 && words.removing(<Files names={removed} said={said} />)}
          {files.length === 0 && removed.length === 0 && words.write('')}
        </>
      );
    }
    case 'check':
      return <>{words.check}</>;
    case 'deploy':
      return <>{step.preview ? words.deployPreview : step.version != null && !step.done ? words.deployVersion(step.version) : words.deploy}</>;
    case 'upload':
      return <>{words.upload(<File name={step.path ?? ''} />)}</>;
    case 'delete':
      return <>{words.delete(<File name={step.path ?? ''} />)}</>;
    case 'list':
      return <>{words.list}</>;
    case 'data':
      return <>{step.data === 'database' || step.data === 'secrets' || step.data === 'workspace' ? words.switchOn[step.data] : words.other('enable_data')}</>;
    case 'records':
      return <>{words.records}</>;
    case 'secrets':
      return <>{words.secrets}</>;
    case 'connectivity':
      return <>{words.connectivity}</>;
    case 'analytics':
      return <>{words.analytics}</>;
    case 'source':
      return <>{words.source}</>;
    case 'web':
      return <>{words.web(<strong className="font-medium">{step.site ?? ''}</strong>)}</>;
    case 'search':
      return <>{words.search}</>;
    case 'attachment':
      return <>{words.attachment(<File name={step.files?.[0] ?? ''} />)}</>;
    case 'showcase':
      return <>{words.showcase}</>;
    case 'file':
      return <>{words.file(<File name={step.files?.[0] ?? ''} />)}</>;
    default:
      return <>{step.tool === 'update_lambda' ? words.view : words.other(step.tool ?? '')}</>;
  }
}

/** A small mark after a step, for a fact that came out of it. */
function Mark({ tone, children }: { tone: 'good' | 'bad' | 'warn' | 'plain'; children: ReactNode }) {
  const colour = {
    good: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
    bad: 'bg-red-500/10 text-red-600 dark:text-red-400',
    warn: 'bg-amber-500/10 text-amber-700 dark:text-amber-400',
    plain: 'bg-slate-400/10 text-slate-600 dark:text-slate-400',
  }[tone];

  return <span className={`ml-2 inline-flex whitespace-nowrap rounded-full px-1.5 py-px align-[1px] text-[11px] font-medium ${colour}`}>{children}</span>;
}

/** How a step went, once its tool has answered. */
function Marks({ step, said }: { step: AgentStep; said: Words }) {
  const marks = said.marks;

  if (!step.done || step.kind === 'say') {
    return null;
  }

  if (step.problem) {
    return <Mark tone="bad">{marks.refused}</Mark>;
  }

  const shown: ReactNode[] = [];

  if (step.version != null && (step.kind === 'write' || step.kind === 'read')) {
    shown.push(<Mark key="version" tone="plain">{marks.version(step.version)}</Mark>);
  }

  // a merge makes a version; which one a draft began from is nothing to the owner
  if (step.version != null && step.kind === 'merge' && !step.online) {
    shown.push(<Mark key="merged" tone="good">{marks.version(step.version)}</Mark>);
  }

  if (step.errors != null && step.errors > 0) {
    shown.push(<Mark key="errors" tone="bad">{marks.errors(step.errors)}</Mark>);
  } else if (step.online) {
    shown.push(
      <Mark key="online" tone="good">
        {step.preview && step.kind !== 'merge'
          ? marks.previewOnline
          : (step.kind === 'deploy' || step.kind === 'merge') && step.version != null
            ? `${marks.version(step.version)} ${marks.online}`
            : marks.online}
      </Mark>,
    );
  } else if (step.errors === 0) {
    shown.push(<Mark key="compiles" tone="good">{marks.compiles}</Mark>);
  }

  if (step.kind === 'logs' && step.problems != null) {
    shown.push(
      step.problems > 0
        ? <Mark key="problems" tone="warn">{marks.problems(step.problems)}</Mark>
        : <Mark key="clean" tone="plain">{marks.clean}</Mark>,
    );
  }

  return <>{shown}</>;
}

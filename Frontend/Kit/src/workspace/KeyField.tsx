import { useState } from 'react';

import { api } from '../api';
import { IconKey, IconSpinner } from '../components/Icons';
import { useT } from '../i18n';

/**
 * One key or password the app's code waits for: its name, and a field for
 * its value. The value goes to the platform and nowhere else - never to the
 * agent - and is not shown again; switching secrets on is part of entering
 * the first, as in the editor's simple view.
 */
export function KeyField({ privateKey, name, enabled, onSaved }: { privateKey: string; name: string; enabled: boolean; onSaved: () => Promise<void> }) {
  const said = useT().workspace.attention;
  const [value, setValue] = useState('');
  const [saving, setSaving] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);

  async function save() {
    if (!value) return;

    setSaving(true);
    setProblem(null);

    try {
      if (!enabled) {
        await api.enableData(privateKey, 'secrets');
      }

      await api.secrets.set(privateKey, name, value);
      setValue('');
      await onSaved();
    } catch {
      setProblem(said.failed);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        void save();
      }}
      className="flex flex-wrap items-center gap-2"
    >
      <label htmlFor={`key-${name}`} className="flex min-w-[9rem] items-center gap-1.5 font-mono text-[13px]">
        <IconKey className="h-3.5 w-3.5 text-slate-400" />
        {name}
      </label>
      <input
        id={`key-${name}`}
        type="password"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder={said.value}
        autoComplete="off"
        className="field min-w-0 flex-1 !py-1.5"
      />
      <button type="submit" disabled={saving || !value} className="btn-primary !px-4 !py-1.5 text-[13px]">
        {saving && <IconSpinner className="h-3.5 w-3.5" />}
        {said.save}
      </button>
      {problem && <p className="w-full text-xs text-red-600 dark:text-red-400">{problem}</p>}
    </form>
  );
}

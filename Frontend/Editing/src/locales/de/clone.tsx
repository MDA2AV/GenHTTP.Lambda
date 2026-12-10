import type { EditorMessages } from '../en';

export const clone: EditorMessages['clone'] = {
  button: 'Klonen',
  title: 'Mit Git klonen',
  intro:
    'Arbeiten Sie lokal mit Ihrem eigenen Editor oder Coding-Agent an diesem Lambda. Jeder Commit auf main wird zu einer Version, jeder Branch zu einem Entwurf.',
  keyWarning: 'Diese URL enthält Ihren Editor-Schlüssel. Wer sie kennt, kann Ihre App ändern – halten Sie sie daher vertraulich.',
  draft: (branch) => <>Dieser Entwurf entspricht dem Branch {branch}.</>,
  pushing: 'Pushen',
  toMain: (deploy) => <>Ein Push auf main speichert eine neue Version, ohne sie zu deployen. Mit {deploy} stellen Sie sie direkt online.</>,
  toBranch: 'Wenn Sie einen Branch pushen, wird ein Entwurf mit eigener Vorschau-URL erstellt oder aktualisiert.',
  agents: (file) => <>Hinweise für Agenten finden Sie in {file} im Repository.</>,
  readOnly: 'Demos sind schreibgeschützt. Klonen Sie diese Demo, um sie lokal zu erkunden, oder erstellen Sie eine eigene Kopie für Änderungen.',
  copy: 'Kopieren',
  copied: 'Kopiert',
};

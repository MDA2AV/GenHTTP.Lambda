import type { EditorMessages } from '../en';

export const clone: EditorMessages['clone'] = {
  button: 'Klonen',
  title: 'Klonen met Git',
  intro:
    'Werk lokaal aan deze lambda met je eigen editor of coding agent. Elke commit op main wordt een versie en elke branch wordt een concept.',
  keyWarning: 'Deze URL bevat je editorsleutel. Iedereen met deze sleutel kan je app aanpassen, dus houd hem privé.',
  draft: (branch) => <>Dit concept hoort bij branch {branch}.</>,
  pushing: 'Pushen',
  toMain: (deploy) => <>Pushen naar main slaat een nieuwe versie op zonder deze te deployen. Voeg {deploy} toe om hem meteen online te zetten.</>,
  toBranch: 'Door een branch te pushen maak of update je een concept met een eigen voorbeeld-URL.',
  agents: (file) => <>Bekijk {file} in de repository voor instructies voor agents.</>,
  readOnly: 'Demo’s zijn alleen-lezen. Kloon de demo om hem lokaal te bekijken, of maak je eigen kopie om wijzigingen aan te brengen.',
  copy: 'Kopiëren',
  copied: 'Gekopieerd',
};

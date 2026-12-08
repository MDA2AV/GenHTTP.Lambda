import type { KitMessages } from '../en';

export const licenses: KitMessages['licenses'] = {
  MIT: 'Jeder darf den Code für beliebige Zwecke nutzen, ändern und weitergeben, solange Lizenz- und Urheberrechtshinweis erhalten bleiben.',
  'Apache-2.0': 'Ähnlich wie MIT, jedoch mit einer ausdrücklichen Patentlizenz der Mitwirkenden und der Pflicht, wesentliche Änderungen anzugeben.',
  'BSD-3-Clause': 'Ähnlich wie MIT, jedoch dürfen die Namen der Autoren nicht verwendet werden, um abgeleitete Produkte zu bewerben oder zu empfehlen.',
  'MPL-2.0': 'Änderungen an diesen Dateien müssen unter derselben Lizenz bleiben; der Code darf mit Dateien unter anderen Lizenzen kombiniert werden.',
  'GPL-3.0-or-later': 'Wer den Code weitergibt, ob geändert oder nicht, muss den Quelltext unter derselben Lizenz veröffentlichen.',
  'AGPL-3.0-or-later': 'Wie die GPL; zudem muss der Quelltext auch dann bereitgestellt werden, wenn eine geänderte Version über ein Netzwerk zugänglich gemacht wird.',
  Unlicense: 'Gemeinfrei: Jeder kann den Code ohne Bedingungen frei nutzen.',
};

export const kinds: KitMessages['kinds'] = {
  Permissive: 'Freizügig',
  Copyleft: 'Copyleft',
  PublicDomain: 'Gemeinfrei',
};

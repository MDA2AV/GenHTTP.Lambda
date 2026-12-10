import type { KitMessages } from '../en';

export const licenses: KitMessages['licenses'] = {
  MIT: 'Toute personne peut utiliser, modifier et redistribuer le code à n’importe quelle fin, tant que la licence et la mention de copyright restent intactes.',
  'Apache-2.0': 'Similaire à MIT, avec une licence de brevet explicite des contributeurs et l’obligation d’indiquer les modifications importantes.',
  'BSD-3-Clause': 'Similaire à MIT, mais le nom des auteurs ne peut pas être utilisé pour approuver ou promouvoir des produits dérivés.',
  'MPL-2.0': 'Les modifications apportées à ces fichiers doivent rester sous la même licence, mais le code peut être combiné avec des fichiers sous d’autres licences.',
  'GPL-3.0-or-later': 'Toute personne qui distribue le code, modifié ou non, doit publier le code source sous la même licence.',
  'AGPL-3.0-or-later': 'Comme la GPL, mais rendre une version modifiée accessible via un réseau oblige également à partager le code source.',
  Unlicense: 'Placé dans le domaine public : chacun peut utiliser le code librement, sans condition.',
};

export const kinds: KitMessages['kinds'] = {
  Permissive: 'Permissive',
  Copyleft: 'Copyleft',
  PublicDomain: 'Domaine public',
};

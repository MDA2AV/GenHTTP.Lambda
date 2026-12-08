import type { EditorMessages } from '../en';

export const deployments: EditorMessages['deployments'] = {
  hint: (until) =>
    `Les déploiements restent en ligne tant qu’ils sont actifs${until ? ` (échéance actuelle sans trafic : ${until})` : ''}. Toute visite ou tout nouveau déploiement réinitialise ce délai.`,
  takeOffline: 'Mettre hors ligne',
  readFailed: 'Impossible de charger l’historique des déploiements.',
  reading: 'Chargement de l’historique des déploiements…',
  none: 'Aucun déploiement pour l’instant.',
  noDescription: 'Sans description',
  deployed: (when, by) => `Déployé : ${when} (${by})`,
  duration: 'Durée en ligne',
  online: 'en ligne',
  short: {
    replaced: 'remplacé',
    stopped: 'mis hors ligne',
    expired: 'expiré',
    admin: 'arrêté par l’opérateur',
    ended: 'terminé',
  },
  putBack: (version) => `Restaurer la version ${version}`,
  timeline: 'Versions actives au cours des 7 derniers jours',
  block: (version, from, to) => `Version ${version} : ${from} – ${to ?? 'maintenant'}`,
  weekAgo: 'il y a 7 jours',
  now: 'maintenant',
};

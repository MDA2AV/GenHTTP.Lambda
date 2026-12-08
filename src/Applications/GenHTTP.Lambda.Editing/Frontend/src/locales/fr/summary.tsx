import type { EditorMessages } from '../en';
import { count } from './language';

export const summary: EditorMessages['summary'] = {
  reading: 'Chargement de la vue d’ensemble…',
  readDocs: 'Lire la documentation',
  hint: (since, kept, retention, tier) =>
    `Le trafic est compté depuis le dernier démarrage du serveur (${since}). ` +
    (kept
      ? `Cette lambda reste en ligne tant qu’elle est active et est supprimée après ${retention} jours sans visite ni modification.`
      : `Cette lambda est dans l’offre ${tier} : elle reste en ligne et conservée quelle que soit son activité.`),
  onlineFor: (duration, version) => (
    <>
      En ligne depuis {duration('un moment')}, sert la version {version}.
    </>
  ),
  offline: 'Hors ligne. Déployez une version pour commencer à servir des requêtes.',
  nothing: 'Aucun code enregistré pour le moment.',
  requestsToday: 'requêtes aujourd’hui',
  lastHour: (count) => `${count} dans la dernière heure`,
  hourly: 'Requêtes par heure (dernières 24 heures)',
  failed: 'en échec',
  failedTitle: (failed, rejected) =>
    `${count(failed, 'erreur serveur', 'erreurs serveur')} et ${count(rejected, 'requête introuvable ou refusée', 'requêtes introuvables ou refusées')} au cours des dernières 24 heures`,
  average: 'temps de réponse moyen',
  noneYet: 'pas encore',
  lastVisit: 'dernière visite',
  problems: 'Erreurs récentes détectées',
  openLog: 'Ouvrir les journaux',
  latest: 'Dernière version',
  allVersions: 'Toutes les versions',
  noDescription: 'Sans description',
  version: (version) => `Version ${version}`,
  notOnline: 'pas encore en ligne',
  wanted: 'Demande',
  noVersions: 'Aucune version pour l’instant.',
  inProgress: 'En cours',
  allFeatures: 'Tous les brouillons',
  previewOnline: 'Aperçu en ligne',
  previewOffline: 'Aperçu hors ligne',
  behind: 'pas à jour',
  storage: 'Stockage',
  versionAllowance: 'Code et ressources',
  data: 'Données',
};

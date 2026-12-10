import type { EditorMessages } from '../en';

export const connectivity: EditorMessages['connectivity'] = {
  hint:
    'Détermine si le code C# côté serveur peut établir des connexions réseau sortantes (requêtes HTTP, sockets, SMTP). Les lambdas partageant un même serveur, la connectivité sortante est activée par lambda, soit via son offre, soit sur autorisation de l’opérateur.',

  included: (tier) => `Inclus dans ${tier}`,
  includedText: (tier) => `Les connexions sortantes sont activées automatiquement avec l’offre ${tier}.`,
  allowed: 'Autorisé',
  allowedText: (ago) => (
    <>
      Autorisation accordée par l’opérateur du site {ago}. Le code côté serveur peut se connecter à des services
      externes.
    </>
  ),
  requested: 'En attente d’approbation',
  requestedText: (ago) => (
    <>
      Demande envoyée {ago}. Le code établissant des connexions sortantes compilera dès que l’opérateur du site l’aura
      approuvée.
    </>
  ),
  declined: 'Refusé',
  declinedText: (ago) => (
    <>
      Demande refusée par l’opérateur du site {ago}. Vous pouvez soumettre une nouvelle demande en précisant davantage les
      besoins de votre application.
    </>
  ),
  none: 'Non autorisé',
  noneText:
    'Les connexions sortantes côté serveur sont bloquées : le code qui appelle des API externes, ouvre des sockets ou envoie des e-mails ne compilera pas. Faites une demande ci-dessous si cette lambda a besoin d’un accès sortant.',
  operatorSaid: 'Note de l’opérateur',
  purposeSaid: 'Motif de la demande',

  connects: 'Votre code établit des connexions sortantes, ce qui n’est pas encore autorisé pour cette lambda. La compilation échouera tant que la demande ne sera pas approuvée.',
  connectsWaiting: 'Votre code établit des connexions sortantes et compilera dès que l’opérateur aura approuvé votre demande.',

  askTitle: 'Demander la connectivité',
  askAgainTitle: 'Refaire une demande',
  editTitle: 'Modifier la demande',
  purpose: 'À quels services se connecte-t-elle, et pourquoi ?',
  purposeHint: 'Indiquez les API ou serveurs externes concernés et l’usage qu’en fait votre lambda. L’opérateur du site examinera ces informations.',
  purposeExample: 'api.open-meteo.com pour récupérer les prévisions météo de la page d’accueil',
  send: 'Envoyer la demande',
  save: 'Enregistrer',
  cancel: 'Annuler',
  edit: 'Modifier le motif',
  asked: 'Demande envoyée. L’opérateur du site va l’examiner.',
  askFailed: 'Impossible d’envoyer la demande.',
  withdraw: 'Retirer la demande',
  withdrawn: 'Demande retirée.',
  giveUp: 'Révoquer la connectivité',
  givenUp: 'Connectivité sortante désactivée.',
  giveUpTitle: 'Désactiver la connectivité sortante ?',
  giveUpText:
    'Les connexions sortantes côté serveur seront immédiatement bloquées et les fonctionnalités qui en dépendent cesseront de fonctionner. Vous pourrez redemander cet accès ultérieurement.',
  keep: 'Laisser activée',
  failed: 'Une erreur est survenue.',

  coversTitle: 'API concernées',
  covers: ['HttpClient et WebRequest', 'Sockets et clients WebSocket', 'E-mail (SmtpClient)', 'Requêtes DNS et ping', 'Chargement XML distant'],
  notCovered:
    'Les requêtes côté navigateur ne sont pas restreintes : votre front-end peut appeler directement des API publiques depuis le navigateur, et les requêtes entrantes, webhooks et WebSockets fonctionnent toujours. Privilégiez les appels depuis le navigateur pour les API publiques compatibles CORS.',

  refused: 'Connectivité sortante requise',
  refusedText: 'Ce code se connecte à des serveurs externes, ce qui nécessite l’autorisation de l’opérateur pour cette lambda.',
  openConnectivity: 'Demander la connectivité',
};

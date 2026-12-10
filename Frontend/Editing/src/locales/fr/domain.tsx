import type { EditorMessages } from '../en';

export const domain: EditorMessages['domain'] = {
  readFailed: 'Impossible de charger les paramètres du domaine.',
  reaching: (domain) => `Les requêtes vers ${domain} sont désormais dirigées vers cette lambda.`,
  saveFailed: 'Impossible d’enregistrer le domaine.',
  removed: 'Domaine personnalisé retiré. Cette lambda répond de nouveau à son adresse par défaut.',
  removeFailed: 'Impossible de retirer le domaine.',
  hint:
    'Votre offre permet de servir cette lambda sur un domaine personnalisé. Faites d’abord pointer vos enregistrements DNS vers ce serveur, puis saisissez le domaine ci-dessous. Les requêtes vers l’ancienne adresse hébergée seront redirigées automatiquement.',
  loading: 'Chargement…',
  example: 'votre-domaine.fr',
  open: (domain) => `Ouvrir ${domain}`,
  label: 'Domaine personnalisé',
  serving: (domain) => <>Active sur {domain}. L’adresse par défaut y redirige automatiquement.</>,
  none: 'Aucun domaine personnalisé défini. Saisissez un sous-domaine (shop.example.com) ou un domaine racine (example.com).',
  change: 'Modifier',
  use: 'Enregistrer le domaine',
  remove: 'Retirer',
  confirm: 'Retirer le domaine personnalisé ?',
  keep: 'Conserver le domaine',
  confirmText: (domain) => (
    <>
      Les requêtes vers {domain} cesseront immédiatement d’être dirigées vers cette lambda, et l’adresse par défaut la
      servira de nouveau directement. Vos enregistrements DNS chez votre fournisseur ne seront pas modifiés.
    </>
  ),
  point: 'Faites pointer votre domaine vers ce serveur',
  check: 'Vérifier le DNS à nouveau',
  records:
    'Ajoutez ces enregistrements DNS chez votre fournisseur de domaine. Vous pouvez omettre les enregistrements AAAA si vous n’avez pas besoin d’IPv6.',
  www: (www, domain) => (
    <>
      Les requêtes vers {www} redirigent vers {domain} afin que les moteurs de recherche n’indexent qu’une seule URL
      canonique. Les enregistrements www sont facultatifs.
    </>
  ),
  noTarget:
    'Cette installation n’a pas encore de cible DNS publique configurée. Demandez à l’opérateur du site vers où faire pointer votre domaine.',
  type: 'Type',
  name: 'Nom',
  value: 'Valeur',
  pointsHere: (domain) => <>{domain} pointe vers ce serveur.</>,
  alsoElsewhere: (addresses) =>
    ` Il pointe aussi vers ${addresses}, qui appartient à un autre serveur ; les visiteurs qui y sont dirigés n’atteindront pas cette lambda.`,
  elsewhere: (addresses) => `Pointe actuellement vers ${addresses}, qui ne correspond pas encore à ce serveur.`,
  wait: 'Les modifications DNS peuvent prendre un certain temps à se propager, jusqu’à la durée du TTL de l’enregistrement précédent.',
  cname: 'Utiliser plutôt un enregistrement CNAME',
  cnameText: (target) => (
    <>
      Pour un sous-domaine, vous pouvez faire pointer un enregistrement CNAME vers {target} afin qu’il suive
      automatiquement les changements d’adresse IP du serveur. Notez toutefois quelques limites :
    </>
  ),
  cnameRoot: (example) => (
    <>
      Les enregistrements CNAME ne sont pas autorisés à la racine d’un domaine ({example}) avec les enregistrements DNS
      standard de la zone. Certains fournisseurs DNS proposent en alternative ALIAS, ANAME ou l’aplatissement CNAME.
    </>
  ),
  cnameAlone: 'Un nom d’hôte avec un CNAME ne peut pas contenir d’autres enregistrements, comme MX (e-mail) ou TXT (vérification).',
  cnameLookup: 'Les clients effectuent une requête DNS supplémentaire lors de la connexion.',
  copy: 'Copier',
  copyValue: (value) => `Copier ${value}`,
};

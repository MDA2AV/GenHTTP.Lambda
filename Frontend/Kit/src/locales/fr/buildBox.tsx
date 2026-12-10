import type { KitMessages } from '../en';

export const buildBox: KitMessages['buildBox'] = {
  placeholder: 'Décrivez l’application que vous souhaitez…',
  password: 'Mot de passe',
  unlimited:
    'Cette option nécessite le mot de passe du site et bénéficie de limites de temps et d’étapes étendues.',
  ideas: [
    'Une page d’inscription aux événements de notre association',
    'Une liste pour notre auberge espagnole afin que personne n’apporte le même plat',
    'Un livre d’or pour notre mariage',
    'Un sondage en direct où chacun vote et voit les résultats',
    'Un classement pour notre soirée quiz hebdomadaire',
    'Une page d’anniversaire où les amis peuvent laisser leurs vœux',
  ],
  ahead: (waiting) =>
    waiting === 1 ? '1 application avant la vôtre. Vous passez juste après.' : `${waiting} applications avant la vôtre.`,
  starting: 'Démarrage…',
  online: 'Votre app est en ligne',
  notOnline: 'Votre application a été créée, mais elle n’est pas encore en ligne.',
  open: 'Ouvrir votre app',
  steps: {
    guide: 'Préparation',
    examples: 'Consultation d’exemples',
    create: 'Attribution d’une adresse',
    write: 'Création de votre application',
    improve: 'Amélioration de votre application',
    check: 'Recherche de problèmes',
    online: 'Mise en ligne',
    trying: 'Test de l’application',
    looking: 'Examen de votre application',
    forRecords: 'Mise en place des entrées',
    forKeys: 'Mise en place des clés et mots de passe',
    forFiles: 'Mise en place du stockage de fichiers',
    records: 'Vérification des entrées',
    keys: 'Vérification des clés et mots de passe nécessaires',
    addFile: 'Ajout d’un fichier',
    removeFile: 'Suppression d’un fichier',
    files: 'Vérification des fichiers enregistrés',
    services: 'Demande d’accès à d’autres services',
    site: (site) => `Consultation de ${site}`,
    search: 'Recherche sur le web',
    attachment: 'Lecture de votre fichier joint',
    showcase: 'Ajout à la vitrine',
    file: 'Création d’un fichier pour vous',
  },
  further: 'Votre lien d’édition',
  keep:
    'Conservez ce lien en lieu sûr. C’est le seul moyen de modifier votre application depuis un autre appareil, et il ne pourra pas être récupéré en cas de perte.',
  copyLink: 'Copier le lien d’édition',
  lifetime: (offline, removed) =>
    `Votre application reste en ligne tant qu’elle est utilisée. Après ${offline} jours sans visite ni modification, elle est mise hors ligne, puis supprimée après ${removed} jours. Vous pouvez la remettre en ligne ici ou dans l’éditeur.`,

  failedToStart: 'Impossible de lancer la création. Veuillez réessayer.',
  noAnswer: 'L’agent a terminé sans renvoyer de réponse.',
  failed: 'Une erreur s’est produite lors de la création de votre application.',
  profiles: {
    enterprise: {
      placeholder: 'Décrivez l’outil dont votre équipe a besoin…',
      ideas: [
        'Un formulaire de demande de congés avec validation par le responsable d’équipe',
        'Un calendrier de réservation pour nos salles de réunion',
        'Une liste de tâches pour l’intégration des nouveaux membres de l’équipe',
        'Un inventaire du matériel indiquant qui détient chaque équipement',
        'Un suivi des demandes d’assistance ouvertes et de leurs responsables',
        'Un formulaire de retour pour nos sessions de formation',
      ],
    },
  },
};

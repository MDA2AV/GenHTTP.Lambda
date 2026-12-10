import type { KitMessages } from '../en';

export const showcase: KitMessages['showcase'] = {
  eyebrow: 'Vitrine',
  title: 'Créées ici, en ligne maintenant',
  intro:
    'Des applications publiques partagées par leurs créateurs. Toutes sont en ligne : cliquez sur une carte pour ouvrir l’application. Les plus récemment actives apparaissent en premier.',
  counted: (total) => (total === 1 ? '1 lambda' : `${total} lambdas`),
  failed: 'Impossible de charger la vitrine.',
  loadingMore: 'Chargement…',
  showMore: 'Afficher plus',
  nothingTitle: 'Rien dans la vitrine pour le moment',
  nothing: (tab) => (
    <>
      Vous avez créé quelque chose qui mérite d’être partagé ? Ouvrez l’éditeur de votre application, allez dans{' '}
      {tab('Vitrine')}, puis ajoutez un titre, une courte description et une capture d’écran. Elle apparaîtra ici tant
      qu’elle sera en ligne.
    </>
  ),
  buildOne: 'Créer une application',
  yoursTitle: 'Vous souhaitez présenter votre application ?',
  yours: (tab) => (
    <>
      Ouvrez l’éditeur de votre application et allez dans {tab('Vitrine')}, ou demandez à votre agent de l’y ajouter.
      Seule une personne disposant de la clé d’édition peut publier une fiche, et vous pouvez la retirer à tout moment.
    </>
  ),
  buildSomething: 'Créer une application',
};

export const card: KitMessages['card'] = {
  noPicture: 'Pas encore d’image',
  title: 'Titre',
  description: 'Courte description de ce que fait l’application.',
  opens: (title, address) => `${title}, ouvre ${address} dans un nouvel onglet`,
};

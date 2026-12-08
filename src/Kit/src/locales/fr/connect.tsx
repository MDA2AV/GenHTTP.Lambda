import type { KitMessages } from '../en';

export const connect: KitMessages['connect'] = {
  address: 'Adresse du serveur MCP',
  editorLink: 'Lien d’édition (à partager uniquement avec votre agent)',
  yourAgent: 'Votre agent',
  terminal: 'Terminal',
  setups: {
    claudeCode: 'Exécutez cette commande une fois dans votre terminal. Claude Code pourra ensuite créer et mettre à jour des applications ici depuis n’importe quel projet.',
    claude: (strong) => (
      <>
        Dans Claude sur le web ou sur ordinateur, ouvrez {strong('Paramètres')}, accédez à {strong('Connecteurs')} et
        sélectionnez {strong('Ajouter un connecteur personnalisé')}. Collez l’adresse ci-dessus et enregistrez. Aucune
        clé API ni connexion n’est nécessaire.
      </>
    ),
    cursor: 'Ajoutez ceci aux paramètres MCP de Cursor, ou au fichier ci-dessous, puis rechargez.',
    vscode: 'Enregistrez ce fichier dans votre projet, puis démarrez le serveur depuis la vue MCP dans Copilot Chat.',
  },
  elsewhere:
    'Vous utilisez un autre outil ? Windsurf, Codex, Zed et la plupart des autres agents prennent en charge les serveurs MCP distants dans leurs paramètres à l’aide de l’adresse ci-dessus.',
};

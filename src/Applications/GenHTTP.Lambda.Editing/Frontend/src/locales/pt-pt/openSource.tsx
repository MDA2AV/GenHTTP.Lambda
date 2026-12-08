import type { EditorMessages } from '../en';

export const openSource: EditorMessages['openSource'] = {
  loading: 'A carregar…',
  loadFailed: 'Não foi possível carregar o estado de código aberto.',
  hint: (tool) => (
    <>
      Ao publicar, todas as versões do código desta lambda ficam públicas para qualquer pessoa ler, dar estrelas e
      transferir sob a licença que escolheres. Os dados de execução nunca são incluídos. Só quem tem a chave de edição
      (ou um agente com {tool}) a pode publicar ou retirar a publicação.
    </>
  ),
  hintSimple:
    'Ao publicar, qualquer pessoa pode ver como a tua app é feita e reutilizá-la sob a licença que escolheres. Os dados da tua app mantêm-se privados e podes retirar a publicação a qualquer momento.',
  open: 'Abrir página do código',
  switch: 'Publicar código-fonte',
  publishedNow: (license) => `Publicado sob ${license}. Qualquer pessoa pode explorar e transferir o código.`,
  off: 'Privado. Ninguém vê o código até o publicares.',
  keptStars: (stars) =>
    stars === 1
      ? 'A tua estrela fica guardada caso voltes a publicar mais tarde.'
      : `As tuas ${stars} estrelas ficam guardadas caso voltes a publicar mais tarde.`,
  published: 'Publicado. O código-fonte está agora público.',
  saved: 'Guardado.',
  saveFailed: 'Não foi possível publicar o código-fonte.',
  withdrawn: 'Publicação retirada. A página pública do código foi removida.',
  withdrawFailed: 'Não foi possível retirar a publicação do código-fonte.',
  whatTitle: 'O que é publicado',
  what: [
    'O código da tua app, incluindo todos os estados anteriores',
    'Páginas, estilos e imagens servidos pela app',
    'Descrição da app e notas de teste',
    'A nota curta de cada alteração',
  ],
  neverTitle: 'O que se mantém privado',
  never: [
    'Registos, ficheiros guardados e chaves e palavras-passe',
    'Os teus pedidos originais no chat',
    'Estatísticas de visitantes e registos de atividade',
    'O teu link de edição',
  ],
  careful:
    'Todo o código fica público, incluindo os estados anteriores. Nunca coloques palavras-passe ou chaves de API diretamente no código; guarda-as em chaves e palavras-passe para se manterem privadas.',
  licenseLabel: 'Licença',
  licenseHint: 'Define como os outros podem usar o teu código. A MIT é a escolha mais comum e permite a reutilização desde que a atribuição seja mantida.',
  readLicense: 'Ler texto da licença',
  authorLabel: 'Nome do autor',
  optional: 'opcional',
  authorPlaceholder: (key) => `Os autores de ${key}`,
  authorHint: 'O teu nome ou organização, mostrado na página do código e no ficheiro da licença. Se ficar em branco, assume os autores da app.',
  publish: 'Publicar',
  save: 'Guardar alterações',
  allSaved: 'Todas as alterações guardadas.',
  takeDown: 'Retirar publicação',
  confirm: 'Retirar a publicação do código-fonte?',
  confirmText:
    'A página pública do código e as transferências são removidas de imediato. Quem já transferiu o código pode continuar a usá-lo ao abrigo da respetiva licença. As estrelas existentes ficam guardadas caso voltes a publicar mais tarde.',
  keep: 'Manter publicado',
  stars: (count) => (count === 1 ? '1 estrela' : `${count} estrelas`),
  sidebar: 'Código-fonte',
};

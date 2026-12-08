import type { EditorMessages } from '../en';

export const openSource: EditorMessages['openSource'] = {
  loading: 'Carregando…',
  loadFailed: 'Não foi possível carregar o status de código aberto.',
  hint: (tool) => (
    <>
      Ao publicar, qualquer pessoa pode ler, dar estrela e baixar todas as versões do código desta lambda sob a licença
      escolhida. Os dados de execução nunca são incluídos. Apenas quem tem a chave de edição (ou um agente usando{' '}
      {tool}) pode publicar ou retirar a publicação.
    </>
  ),
  hintSimple:
    'Publicar permite que qualquer pessoa veja como o seu app foi feito e o reutilize sob a licença escolhida. Os dados do seu app continuam privados, e você pode retirar a publicação a qualquer momento.',
  open: 'Abrir página do código',
  switch: 'Publicar código-fonte',
  publishedNow: (license) => `Publicado sob ${license}. Qualquer pessoa pode explorar e baixar o código.`,
  off: 'Privado. Ninguém pode ver o código até você publicá-lo.',
  keptStars: (stars) =>
    stars === 1
      ? 'Sua 1 estrela será mantida se você publicar novamente depois.'
      : `Suas ${stars} estrelas serão mantidas se você publicar novamente depois.`,
  published: 'Publicado. O código-fonte agora está público.',
  saved: 'Salvo.',
  saveFailed: 'Não foi possível publicar o código-fonte.',
  withdrawn: 'Publicação retirada. A página pública do código foi removida.',
  withdrawFailed: 'Não foi possível retirar a publicação do código-fonte.',
  whatTitle: 'O que é publicado',
  what: [
    'O código do seu app, incluindo todos os estados anteriores',
    'Páginas, estilos e imagens servidos pelo app',
    'Descrição do app e notas de teste',
    'A nota curta de cada mudança',
  ],
  neverTitle: 'O que permanece privado',
  never: [
    'Registros, arquivos salvos e chaves e senhas',
    'Suas mensagens originais do chat',
    'Estatísticas de visitantes e logs de atividade',
    'Seu link de edição',
  ],
  careful:
    'Todo o código se torna público, incluindo estados anteriores. Nunca coloque senhas ou chaves de API diretamente no código; guarde-as em chaves e senhas para mantê-las privadas.',
  licenseLabel: 'Licença',
  licenseHint: 'Define como outras pessoas podem usar seu código. A MIT é a escolha mais comum e permite a reutilização desde que a autoria seja mantida.',
  readLicense: 'Ler o texto da licença',
  authorLabel: 'Nome do autor',
  optional: 'opcional',
  authorPlaceholder: (key) => `Os autores de ${key}`,
  authorHint: 'Seu nome ou organização, exibido na página do código e no arquivo de licença. Se ficar em branco, usa os autores do app.',
  publish: 'Publicar',
  save: 'Salvar mudanças',
  allSaved: 'Todas as alterações foram salvas.',
  takeDown: 'Retirar publicação',
  confirm: 'Retirar publicação do código-fonte?',
  confirmText:
    'A página pública do código-fonte e os downloads serão removidos imediatamente. Quem já baixou o código pode continuar usando-o sob a licença dele. As estrelas existentes serão mantidas se você publicar novamente depois.',
  keep: 'Manter publicado',
  stars: (count) => (count === 1 ? '1 estrela' : `${count} estrelas`),
  sidebar: 'Código-fonte',
};

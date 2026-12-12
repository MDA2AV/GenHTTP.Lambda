import type { KitMessages } from '../en';

export const shell: KitMessages['shell'] = {
  main: 'Início',
  build: 'Criar app',
  ship: 'Publicar',
  showcase: 'Vitrine',
  admin: 'Admin',
  source: 'Código-fonte',
  sourceOnGitHub: 'GenHTTP Lambda no GitHub',
  communityOnDiscord: 'GenHTTP Lambda no Discord',
  lightMode: 'Mudar para o tema claro',
  darkMode: 'Mudar para o tema escuro',
  openMenu: 'Abrir menu',
  closeMenu: 'Fechar menu',
  language: 'Idioma',
  terms: 'Termos de uso',
  privacy: 'Política de privacidade',
  imprint: 'Aviso legal',
  writeCode: 'Escrever código por conta própria',
  contact: 'Contato',
};

export const common: KitMessages['common'] = {
  loading: 'Carregando…',
  loadingEditor: 'Carregando editor…',
  editorFailed: 'Não foi possível carregar o editor',
  pageFailed: 'Não foi possível carregar esta página',
  editorFailedWhy: 'Provavelmente o site foi atualizado enquanto esta aba estava aberta.',
  reload: 'Recarregar página',
  backToStart: 'Voltar ao início',
  tryAgain: 'Tentar de novo',
  copy: 'Copiar',
  copied: 'Copiado',
  copyToClipboard: 'Copiar para a área de transferência',
  openInNewTab: 'Abrir em nova aba',
  close: 'Fechar',
  operatorCountry: 'Alemanha',
};

export const notFound: KitMessages['notFound'] = {
  title: 'Página não encontrada',
  heading: 'Esta página não existe',
  text: 'O link pode estar desatualizado ou a lambda para a qual ele apontava foi excluída.',
};

export const abuse: KitMessages['abuse'] = {
  report: 'Denunciar abuso',
  title: 'Denunciar uma lambda',
  write: 'Enviar denúncia',
  subject: 'Denúncia de abuso',
  intro:
    'Como qualquer pessoa pode hospedar apps aqui, podem ocorrer abusos. Se uma página nesta plataforma estiver praticando phishing, realizando um ataque ou violando direitos autorais, avise-nos e a tiraremos do ar.',
  how: (mailbox, strong, path) => (
    <>
      Envie um e-mail para {mailbox} informando {strong('o endereço da página')} (por exemplo, {path}) e uma breve
      descrição do problema. Uma captura de tela ajuda. Você não precisa de conta para enviar uma denúncia.
    </>
  ),
  next: (strong, terms) => (
    <>
      {strong('O que acontece em seguida:')} Analisamos cada denúncia pessoalmente. Se a página violar nossos{' '}
      {terms('termos de serviço')}, nós a tiramos do ar, geralmente em até um dia. Não divulgamos quem a publicou e não
      podemos responder a todas as mensagens, mas todas as denúncias são lidas.
    </>
  ),
  danger:
    'Se alguém estiver em perigo imediato ou se um crime estiver acontecendo, entre em contato também com as autoridades locais. Só podemos remover páginas hospedadas.',
};

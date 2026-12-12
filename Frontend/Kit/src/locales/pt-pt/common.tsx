import type { KitMessages } from '../en';

export const shell: KitMessages['shell'] = {
  main: 'Início',
  build: 'Criar app',
  ship: 'Publicar',
  showcase: 'Montra',
  admin: 'Admin',
  source: 'Código-fonte',
  sourceOnGitHub: 'GenHTTP Lambda no GitHub',
  communityOnDiscord: 'GenHTTP Lambda no Discord',
  lightMode: 'Mudar para o modo claro',
  darkMode: 'Mudar para o modo escuro',
  openMenu: 'Abrir menu',
  closeMenu: 'Fechar menu',
  language: 'Idioma',
  terms: 'Termos de utilização',
  privacy: 'Política de privacidade',
  imprint: 'Aviso legal',
  writeCode: 'Escrever o teu próprio código',
  contact: 'Contacto',
};

export const common: KitMessages['common'] = {
  loading: 'A carregar…',
  loadingEditor: 'A carregar o editor…',
  editorFailed: 'Não foi possível carregar o editor',
  pageFailed: 'Não foi possível carregar esta página',
  editorFailedWhy: 'É provável que o site tenha sido atualizado enquanto este separador estava aberto.',
  reload: 'Recarregar página',
  backToStart: 'Voltar ao início',
  tryAgain: 'Tentar novamente',
  copy: 'Copiar',
  copied: 'Copiado',
  copyToClipboard: 'Copiar para a área de transferência',
  openInNewTab: 'Abrir num novo separador',
  close: 'Fechar',
  operatorCountry: 'Alemanha',
};

export const notFound: KitMessages['notFound'] = {
  title: 'Página não encontrada',
  heading: 'Esta página não existe',
  text: 'O link pode estar desatualizado ou a lambda para a qual apontava foi eliminada.',
};

export const abuse: KitMessages['abuse'] = {
  report: 'Denunciar abuso',
  title: 'Denunciar uma lambda',
  write: 'Enviar denúncia',
  subject: 'Denúncia de abuso',
  intro:
    'Como qualquer pessoa pode alojar apps aqui, podem ocorrer abusos. Se uma página nesta plataforma estiver a praticar phishing, a lançar ataques ou a violar direitos de autor, avisa-nos e nós removemo-la.',
  how: (mailbox, strong, path) => (
    <>
      Envia um e-mail para {mailbox} com {strong('o endereço da página')} (por exemplo, {path}) e uma breve nota a
      explicar o problema. Uma captura de ecrã ajuda. Não precisas de ter conta para enviar uma denúncia.
    </>
  ),
  next: (strong, terms) => (
    <>
      {strong('O que acontece a seguir:')} Analisamos cada denúncia pessoalmente. Se a página violar os nossos{' '}
      {terms('termos de serviço')}, pomo-la offline, normalmente no prazo de um dia. Não divulgamos quem a publicou
      e não conseguimos responder a todas as mensagens, mas lemos todas as denúncias.
    </>
  ),
  danger:
    'Se alguém estiver em perigo imediato ou estiver a decorrer um crime, contacta também as autoridades locais. Só podemos remover páginas alojadas.',
};

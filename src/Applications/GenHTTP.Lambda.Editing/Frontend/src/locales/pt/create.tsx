import type { Messages } from '../en/site';

export const create: Messages['create'] = {
  title: 'Criar uma lambda',
  whatTitle: 'Escolha um ponto de partida',
  whatText:
    'Comece com um modelo funcional que você pode personalizar ou inicie com uma lambda em branco.',
  seeIt: 'Demo ao vivo',
  startFrom: 'Usar modelo',
  starters: {
    'demo-crud': {
      title: 'Listas e registros',
      description: 'Um app com banco de dados em que os visitantes podem adicionar, editar e marcar itens como concluídos, como tarefas, notas ou estoque.',
    },
    'demo-registration': {
      title: 'Cadastro e login de usuários',
      description: 'Criação de contas, login e páginas protegidas visíveis apenas para usuários conectados.',
    },
    'demo-game': {
      title: 'Jogo multijogador',
      description: 'Jogo multijogador em tempo real no navegador, com estado compartilhado ao vivo entre os jogadores.',
    },
    'demo-files': {
      title: 'Compartilhamento de arquivos e imagens',
      description: 'Envie imagens ou documentos para o workspace e compartilhe-os com os visitantes.',
    },
    'demo-live': {
      title: 'Atualizações ao vivo',
      description: 'Páginas que se atualizam automaticamente em tempo real conforme os dados mudam, como enquetes, placares ou painéis.',
    },
    empty: {
      title: 'Lambda em branco',
      description: 'Comece com um projeto vazio e crie o que quiser do zero.',
    },
  },

  addressTitle: 'Escolha um endereço',
  fromDemo: (title) => <>{title}: sua lambda começa como uma cópia editável desta demo.</>,
  fromNothing: 'Sua lambda começa em branco, pronta para o seu código.',
  pickAgain: 'Escolher outro modelo',
  publicKey: 'Chave pública',
  free: (key) => `“${key}” está disponível.`,
  keyHint: 'Pelo menos 3 caracteres usando letras minúsculas, números e hífens. Deixe em branco para gerar uma chave automaticamente.',
  accept: 'Aceito os termos de uso',
  fullTerms: 'Ler os termos de uso completos',
  back: 'Voltar',
  creating: 'Criando…',
  submit: 'Criar lambda',
  keepLink: 'A próxima página mostra seu link de edição. Salve-o em um lugar seguro, pois ele é o único jeito de acessar novamente.',
  failed: 'Não foi possível criar a lambda.',
  termsShort:
    'As lambdas rodam em infraestrutura compartilhada. Ao criar uma, você concorda em não hospedar malware, páginas de phishing, mineradores de criptomoedas ou qualquer coisa que ataque, escaneie ou prejudique outros sistemas, e em não publicar conteúdo sem direito de uso. Qualquer pessoa com o link de edição pode editar sua lambda, portanto trate-o como uma senha. Lambdas na sandbox permanecem no ar enquanto estiverem ativas; apps sem uso saem do ar após um mês e são removidos dois meses depois. Apps hospedados podem ser removidos a qualquer momento.',
};

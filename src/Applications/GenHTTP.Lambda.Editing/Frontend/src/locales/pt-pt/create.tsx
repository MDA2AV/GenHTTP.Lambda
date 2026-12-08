import type { Messages } from '../en/site';

export const create: Messages['create'] = {
  title: 'Criar uma lambda',
  whatTitle: 'Escolhe um ponto de partida',
  whatText:
    'Começa a partir de um modelo funcional que podes personalizar, ou parte de uma lambda em branco.',
  seeIt: 'Demo ao vivo',
  startFrom: 'Usar modelo',
  starters: {
    'demo-crud': {
      title: 'Listas e registos',
      description: 'Uma app com base de dados onde os visitantes podem adicionar, editar e marcar itens como concluídos, como tarefas, notas ou inventário.',
    },
    'demo-registration': {
      title: 'Registo e início de sessão',
      description: 'Registo de contas, início de sessão e páginas protegidas visíveis apenas a utilizadores autenticados.',
    },
    'demo-game': {
      title: 'Jogo multijogador',
      description: 'Multijogador em tempo real no browser, com estado partilhado ao vivo entre os jogadores.',
    },
    'demo-files': {
      title: 'Partilha de ficheiros e imagens',
      description: 'Carrega imagens ou documentos para o espaço de trabalho e partilha-os com os visitantes.',
    },
    'demo-live': {
      title: 'Atualizações em tempo real',
      description: 'Páginas que se atualizam automaticamente em tempo real quando os dados mudam, como sondagens, pontuações ou painéis.',
    },
    empty: {
      title: 'Lambda em branco',
      description: 'Começa a partir de um projeto vazio e cria o que quiseres de raiz.',
    },
  },

  addressTitle: 'Escolhe um endereço',
  fromDemo: (title) => <>{title}: a tua lambda começa como uma cópia editável desta demo.</>,
  fromNothing: 'A tua lambda começa em branco, pronta para o teu código.',
  pickAgain: 'Escolher outro modelo',
  publicKey: 'Chave pública',
  free: (key) => `«${key}» está disponível.`,
  keyHint: 'Pelo menos 3 caracteres com letras minúsculas, algarismos e hífenes. Deixa em branco para gerar uma chave.',
  accept: 'Aceito os termos de utilização',
  fullTerms: 'Ler os termos de utilização completos',
  back: 'Voltar',
  creating: 'A criar…',
  submit: 'Criar lambda',
  keepLink: 'A página seguinte mostra o teu link de edição. Guarda-o num local seguro, pois é a única forma de voltares a entrar.',
  failed: 'Não foi possível criar a lambda.',
  termsShort:
    'As lambdas correm numa infraestrutura partilhada. Ao criar uma, aceitas não alojar malware, páginas de phishing, mineradores de criptomoedas nem nada que ataque, faça scans ou perturbe outros sistemas, e não publicar conteúdos que não tenhas o direito de usar. Qualquer pessoa com o link de edição pode editar a tua lambda, por isso trata-o como uma palavra-passe. As lambdas em sandbox ficam online enquanto estiverem ativas; apps sem utilização passam a offline após um mês e são removidas dois meses depois. As apps alojadas podem ser removidas a qualquer momento.',
};

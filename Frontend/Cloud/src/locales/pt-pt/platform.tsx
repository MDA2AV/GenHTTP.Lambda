import type { Messages } from '../en';

export const platform: Messages['platform'] = {

  eyebrow: 'Criar apps com IA grátis, com alojamento',
  title: 'Cria uma app com IA em minutos.',
  titleAccent: 'Tudo o resto já vem incluído.',
  intro:
    'Descreve uma app ao nosso agente de IA ou liga o Claude Code, o Codex ou o Cursor. Fica online em minutos com alojamento grátis e um link para partilhar, com base de dados própria, histórico de versões, análise de visitas e suporte para domínio próprio.',
  build: 'Criar uma app',
  ownAgent: 'Usar o teu próprio agente',
  free: 'Grátis para experimentar, sem registo nem cartão de crédito.',
  heroAlt: 'Um clube de ténis pede um site para reserva de campos e o agente confirma que está online, com um link para o abrir e um link de edição para guardar',
  example: 'Todas as capturas de ecrã nesta página mostram a mesma app de exemplo: um site de reserva de campos de um clube de ténis.',
  stats: {
    live: 'Em direto nesta instância',
    note: 'Todas alojadas num único servidor GenHTTP',
    apps: 'Apps alojadas',
    appsSub: 'nesta instância',
    requests: 'Pedidos por dia',
    requestsSub: 'tráfego diário habitual',
    memory: 'Memória em uso',
    memorySub: 'RAM total do processo',
    cpu: 'Utilização de CPU',
    cpuSub: 'em todos os núcleos',
  },

  contents: 'Nesta página',

  makeTitle: 'Cria e atualiza em linguagem simples',
  makeText: 'Descreve o que queres e pede alterações sempre que precisares. Nunca tens de escrever nem de ler código.',

  behindTitle: 'Base de dados, histórico de versões e análise de visitas em cada app',
  behindText:
    'Tudo o que precisas para manter uma app real a funcionar já vem integrado e é fácil de gerir, mesmo que não saibas ler código.',

  yoursTitle: 'Controlo total quando quiseres',
  yoursText: 'Pensado também para programadores e para quem quer que a sua app lhe pertença por inteiro.',

  features: {
    build: {
      name: 'Construir',
      title: 'Descreve e põe online',
      text: 'Diz ao nosso agente o que precisas ou usa o Claude Code, o Codex ou o Cursor. Em minutos a tua app fica online com o seu próprio link, sem servidor, base de dados nem conta para configurar.',
      points: ['Usa o nosso agente integrado ou liga o teu por MCP', 'Recebe um link para partilhar em minutos', 'Grátis para começar, sem registo'],
      alt: 'A página de reserva de campos com quatro campos por hora e os horários reservados identificados',
    },
    change: {
      name: 'Alterar',
      title: 'Faz perguntas e pede alterações',
      text: 'As tuas apps ficam na tua lista na página de criação, cada uma com a sua conversa. Pergunta sobre visitantes, dados enviados ou problemas, ou descreve o que queres alterar. Também podes partilhar o link de edição com o teu próprio agente.',
      points: ['Pergunta sobre visitantes, registos e erros', 'Põe alterações funcionais online automaticamente ou revê-as primeiro num rascunho', 'O código fica em segundo plano, a menos que o queiras ver'],
      alt: 'A página de criação com uma pergunta sobre as reservas semanais de campos, a resposta do agente e um rascunho pronto a testar',
    },
    drafts: {
      name: 'Rascunhos',
      title: 'Pré-visualiza as alterações antes de alguém as ver',
      text: 'As atualizações maiores começam num rascunho: uma pré-visualização separada da tua app a correr numa cópia dos teus registos. Podes testar à vontade sem afetar os dados reais e depois pô-la online com um clique.',
      points: ['Link de pré-visualização separado para testar e recolher feedback', 'Dados de teste copiados dos teus registos reais', 'Põe online quando estiver pronto, ou descarta'],
      alt: 'Pré-visualização em rascunho da página de reserva de campos com as aulas do treinador a roxo, usando dados de teste',
    },
    history: {
      name: 'Histórico',
      title: 'Cada alteração guardada, com volta atrás num clique',
      text: 'Cada atualização cria uma nova versão com uma nota clara do que mudou. Se algo correr mal, volta a uma versão anterior num clique, no mesmo link e com todos os teus registos intactos.',
      points: ['Resumo claro do que foi pedido e alterado', 'Volta a qualquer versão anterior num clique', 'Os registos mantêm-se partilhados entre versões para nada se perder'],
      alt: 'O histórico da app com as versões por ordem e a mais recente marcada como online',
    },
    about: {
      name: 'Sobre',
      title: 'Documentação integrada sempre atualizada',
      text: 'A cada atualização, o agente regista o que a tua app faz, quem a usa e porque funciona dessa forma. Podes lê-lo em linguagem simples, e as atualizações seguintes partem desse contexto em vez de adivinhar.',
      points: ['Resumo em linguagem simples do que a app faz', 'Decisões principais guardadas para alterações futuras', 'Notas de teste guardadas com cada versão'],
      alt: 'A vista Sobre a descrever a app de reserva de campos, os utilizadores e as funcionalidades em linguagem simples',
    },
    records: {
      name: 'Registos',
      title: 'Base de dados integrada e armazenamento de ficheiros',
      text: 'Reservas, inscrições e resultados ficam guardados na base de dados própria da tua app e mantêm-se seguros entre atualizações. Explora cada tabela diretamente no editor, junto dos ficheiros que a tua app guarda.',
      points: ['Base de dados dedicada para cada app que precisar', 'Consultar tabelas diretamente no editor', 'Ficheiros guardados listados mesmo ao lado dos teus registos'],
      alt: 'A vista Registos a mostrar reservas e sócios organizados tabela a tabela',
    },
    keys: {
      name: 'Chaves e palavras-passe',
      title: 'Chaves e palavras-passe ficam privadas',
      text: 'Quando a tua app precisa de uma palavra-passe ou da chave de um serviço externo, o agente pede-a pelo nome. Introduzes o valor no editor, onde fica cifrado e nunca mais é mostrado. Só a tua app o consegue ler.',
      points: ['O agente nunca vê os teus valores', 'Guardados cifrados e nunca mais mostrados', 'Atualizar ou substituir valores a qualquer momento'],
      alt: 'A vista Chaves e palavras-passe a mostrar a palavra-passe da receção configurada, com o valor oculto',
    },
    analytics: {
      name: 'Análise de visitas',
      title: 'Estatísticas de visitas com privacidade, sem cookies',
      text: 'Ativa a análise de visitas para veres o número de visitantes, visualizações de página, origens e tipos de dispositivo. Tudo é contado no servidor, sem cookies nem scripts de rastreamento.',
      points: ['Visitantes, visualizações de página e origens', 'Sem cookies e sem rastreamento pessoal', 'Desativada até a ativares'],
      alt: 'Gráfico da Análise de visitas a mostrar o número diário de visitantes nos últimos 30 dias',
    },
    domain: {
      name: 'Domínio',
      title: 'Usa o teu próprio domínio',
      text: 'Cada app começa num link alojado. Quando estiver pronta a crescer, passa-a para o teu próprio domínio mantendo a mesma app, o mesmo editor e os mesmos registos. As visitas ao link antigo são redirecionadas automaticamente.',
      points: ['Disponível para entidades sem fins lucrativos mediante pedido e para empresas por acordo', 'Mantém a mesma app, o editor e os registos', 'Os links antigos redirecionam automaticamente'],
      alt: 'O endereço da app a passar de um link genhttp.run para o domínio próprio do clube de ténis',
    },
    code: {
      name: 'Código e Git',
      title: 'Inspeciona, clona ou exporta o teu código quando quiseres',
      text: 'Muda o editor para a vista completa para veres o código, os registos de atividade e as métricas de cada versão. Clona o repositório com Git e faz push de atualizações, ou descarrega um projeto .NET autónomo que podes correr em qualquer lado.',
      points: ['Comparar ficheiros entre versões', 'Fluxo Git: commits em main criam versões, ramos criam rascunhos', 'Descarregar um projeto autónomo com a tua base de dados incluída'],
      alt: 'A vista completa do editor a mostrar os ficheiros e o código-fonte da app',
    },
    publish: {
      name: 'Montra e código',
      title: 'Destaca a tua app ou partilha o seu código',
      text: 'Coloca a tua app na montra para que outros a experimentem, ou publica o código sob uma licença de código aberto para que qualquer pessoa o possa ler, dar estrela e descarregar. Os teus registos, ficheiros e chaves nunca são incluídos.',
      points: ['Destaque na montra com captura de ecrã e resumo', 'Publicar código sob MIT ou outra licença de código aberto', 'Registos, chaves e dados de visitantes ficam sempre privados'],
      alt: 'Vista de código publicado da app de reserva de campos a mostrar ficheiros, documentação, versões e a licença MIT',
    },
  },

  draftBadge: 'Rascunho',
  domainOwn: 'Produção',
  domainSubject: 'Pedido de domínio próprio',
  domainAsk: 'Perguntar sobre um domínio',
  zoom: 'Ampliar',
  close: 'Fechar',

  closeTitle: 'Experimenta grátis.',
  closeAccent: 'Sem registo necessário.',
  closeBuild: 'Criar uma app',
  closeShip: 'Publicar a tua app',
  openSource: (selfHosting, github) => (
    <>
      O GenHTTP Lambda é código aberto. Usa-o aqui ou {selfHosting('aloja-o no teu próprio servidor')}. O código está no{' '}
      {github('GitHub')}.
    </>
  ),
};

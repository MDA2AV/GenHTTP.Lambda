import type { Messages } from '../en';

export const platform: Messages['platform'] = {

  eyebrow: 'Criar app com IA grátis, com hospedagem',
  title: 'Crie um app com IA em minutos.',
  titleAccent: 'Todo o resto já vem incluído.',
  intro:
    'Descreva um app para o nosso agente de IA ou conecte o Claude Code, o Codex ou o Cursor. Ele fica no ar em minutos, com hospedagem grátis e um link para compartilhar, com banco de dados próprio, histórico de versões, analytics e suporte a domínio próprio.',
  build: 'Criar um app',
  ownAgent: 'Usar seu próprio agente',
  free: 'Grátis para testar, sem cadastro nem cartão de crédito.',
  heroAlt: 'Um clube de tênis pede um site de reserva de quadras, e o agente confirma que ele está no ar, com um link para abri-lo e um link de edição para guardar',
  example: 'Todas as capturas de tela desta página mostram o mesmo app de exemplo: um site de reserva de quadras para um clube de tênis.',
  stats: {
    live: 'Ao vivo nesta instância',
    note: 'Todos hospedados em um único servidor GenHTTP',
    apps: 'Apps hospedados',
    appsSub: 'nesta instância',
    requests: 'Requisições por dia',
    requestsSub: 'tráfego diário típico',
    memory: 'Memória em uso',
    memorySub: 'RAM total do processo',
    cpu: 'Uso de CPU',
    cpuSub: 'em todos os núcleos',
  },

  contents: 'Nesta página',

  makeTitle: 'Crie e atualize em linguagem simples',
  makeText: 'Descreva o que você quer e peça mudanças sempre que precisar. Você nunca precisa escrever nem ler código.',

  behindTitle: 'Banco de dados, histórico de versões e analytics para todo app',
  behindText:
    'Tudo o que você precisa para manter um app de verdade já vem integrado e fácil de gerenciar, mesmo que você não leia código.',

  yoursTitle: 'Controle total quando você quiser',
  yoursText: 'Feito também para desenvolvedores e para quem quer ter total autonomia sobre o próprio app.',

  features: {
    build: {
      name: 'Criar',
      title: 'Descreva e coloque no ar',
      text: 'Diga ao nosso agente o que você precisa, ou use o Claude Code, o Codex ou o Cursor. Em minutos seu app fica no ar em um link próprio, sem precisar configurar servidor, banco de dados nem conta.',
      points: ['Use nosso agente integrado ou conecte o seu via MCP', 'Receba um link compartilhável em minutos', 'Grátis para começar, sem cadastro'],
      alt: 'Página de reserva de quadras mostrando quatro quadras por horário, com os horários reservados identificados',
    },
    change: {
      name: 'Mudar',
      title: 'Pergunte e peça atualizações',
      text: 'Seus apps ficam na sua lista na página de criação, cada um com seu próprio chat. Pergunte sobre visitantes, envios ou problemas, ou descreva o que gostaria de mudar. Você também pode passar o link de edição para o seu próprio agente.',
      points: ['Pergunte sobre visitantes, registros e erros', 'Coloque mudanças que funcionam no ar automaticamente ou revise primeiro como rascunho', 'O código fica fora de vista, a menos que você queira vê-lo'],
      alt: 'A página de criação mostrando uma pergunta sobre as reservas de quadras da semana, a resposta do agente e um rascunho pronto para testar',
    },
    drafts: {
      name: 'Rascunhos',
      title: 'Veja uma prévia das mudanças antes que alguém as veja',
      text: 'Atualizações maiores começam em um rascunho: uma prévia separada do seu app rodando com uma cópia dos seus registros. Você testa à vontade sem afetar os dados reais e depois coloca tudo no ar com um clique.',
      points: ['Link de prévia separado para testar e pedir opiniões', 'Dados de teste copiados dos seus registros reais', 'Coloque no ar quando estiver pronto, ou descarte'],
      alt: 'Prévia em rascunho da página de reserva de quadras mostrando as aulas do treinador em roxo com dados de teste',
    },
    history: {
      name: 'Histórico',
      title: 'Toda mudança salva, com retorno em um clique',
      text: 'Cada atualização cria uma nova versão com uma descrição clara do que mudou. Se algo der errado, volte para uma versão anterior com um clique no mesmo link, mantendo todos os seus registros intactos.',
      points: ['Resumo claro do que foi pedido e do que mudou', 'Volte para qualquer versão anterior com um clique', 'Os registros permanecem compartilhados entre versões para que nada se perca'],
      alt: 'O histórico do app listando as versões em ordem, com a versão mais recente marcada como no ar',
    },
    about: {
      name: 'Sobre',
      title: 'Documentação integrada sempre atualizada',
      text: 'A cada atualização, o agente registra o que o seu app faz, quem o usa e por que ele funciona assim. Você lê tudo em linguagem simples, e as próximas atualizações partem desse contexto em vez de tentar adivinhar.',
      points: ['Resumo em linguagem simples do que o app faz', 'Principais decisões de design salvas para futuras mudanças', 'Notas de teste salvas junto com cada versão'],
      alt: 'A visualização Sobre descrevendo o app de reserva de quadras, seus usuários e suas funcionalidades em linguagem simples',
    },
    records: {
      name: 'Registros',
      title: 'Banco de dados e armazenamento de arquivos integrados',
      text: 'Reservas, inscrições e pontuações são armazenadas no banco de dados próprio do seu app e ficam protegidas entre atualizações. Consulte cada tabela diretamente no editor, ao lado dos arquivos que o app salva.',
      points: ['Banco de dados dedicado para cada app que precisar', 'Consulte as tabelas diretamente no editor', 'Arquivos salvos listados ao lado dos seus registros'],
      alt: 'A visualização Registros mostrando reservas e membros organizados tabela por tabela',
    },
    keys: {
      name: 'Chaves e senhas',
      title: 'Chaves e senhas permanecem privadas',
      text: 'Quando seu app precisa de uma senha ou chave de um serviço externo, o agente pede pelo nome. Você informa o valor no editor, onde ele é criptografado e nunca mais exibido. Apenas o seu app pode lê-lo.',
      points: ['O agente nunca vê seus valores', 'Armazenados com criptografia e nunca mais exibidos', 'Atualize ou substitua os valores a qualquer momento'],
      alt: 'Visualização de Chaves e senhas mostrando a senha da recepção configurada com o valor oculto',
    },
    analytics: {
      name: 'Analytics',
      title: 'Estatísticas de visitantes com privacidade, sem cookies',
      text: 'Ative o Analytics para ver a contagem de visitantes, visualizações de página, origens de acesso e tipos de dispositivo. Tudo é contabilizado no servidor, sem cookies nem scripts de rastreamento.',
      points: ['Visitantes, visualizações de página e origens de acesso', 'Sem cookies e sem rastreamento pessoal', 'Desativado até você ativar'],
      alt: 'Gráfico de Analytics mostrando a contagem diária de visitantes nos últimos 30 dias',
    },
    domain: {
      name: 'Domínio',
      title: 'Use seu próprio domínio',
      text: 'Todo app começa com um link hospedado. Quando estiver pronto para crescer, leve-o para o seu próprio domínio mantendo o mesmo app, editor e registros. Os acessos ao link antigo são redirecionados automaticamente.',
      points: ['Disponível para organizações sem fins lucrativos sob solicitação e para empresas mediante acordo', 'Mantenha o mesmo app, editor e registros', 'Links antigos redirecionam automaticamente'],
      alt: 'O endereço do app passando de um link em genhttp.run para o domínio próprio do clube de tênis',
    },
    code: {
      name: 'Código e Git',
      title: 'Inspecione, clone ou exporte seu código a qualquer momento',
      text: 'Alterne o editor para a visualização completa para inspecionar o código, os logs e as métricas de cada versão. Clone o repositório com Git e faça push das atualizações, ou baixe um projeto .NET independente para rodar em qualquer lugar.',
      points: ['Compare arquivos entre versões', 'Fluxo com Git: commits na main criam versões, branches criam rascunhos', 'Baixe um projeto independente já com seu banco de dados'],
      alt: 'A visualização completa do editor exibindo os arquivos e o código-fonte do app',
    },
    publish: {
      name: 'Vitrine e código-fonte',
      title: 'Destaque seu app ou compartilhe o código-fonte',
      text: 'Liste seu app na Vitrine para outras pessoas experimentarem, ou publique o código-fonte sob uma licença de código aberto para que qualquer pessoa possa ler, favoritar e baixar. Seus registros, arquivos e chaves nunca são incluídos.',
      points: ['Destaque na Vitrine com uma captura de tela e um resumo', 'Publique o código-fonte sob a licença MIT ou outra licença de código aberto', 'Registros, chaves e dados de visitantes permanecem sempre privados'],
      alt: 'Visualização do código-fonte publicado do app de reserva de quadras, mostrando arquivos, documentação, versões e a licença MIT',
    },
  },

  draftBadge: 'Rascunho',
  domainOwn: 'Produção',
  domainSubject: 'Consulta sobre domínio próprio',
  domainAsk: 'Perguntar sobre domínio',
  zoom: 'Ampliar',
  close: 'Fechar',

  closeTitle: 'Grátis para testar.',
  closeAccent: 'Sem necessidade de cadastro.',
  closeBuild: 'Criar um app',
  closeShip: 'Publicar seu app',
  openSource: (selfHosting, github) => (
    <>
      O GenHTTP Lambda é código aberto. Use aqui ou {selfHosting('faça auto-hospedagem no seu próprio servidor')}. O código está no{' '}
      {github('GitHub')}.
    </>
  ),
};

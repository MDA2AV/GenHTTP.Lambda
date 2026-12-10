import type { Messages } from '../en';

export const ship: Messages['ship'] = {
  eyebrow: 'Hospedagem grátis com banco de dados para vibe coding',
  title: 'Do localhost para um link público',
  intro:
    'Criou um app com o Claude Code, Codex ou Cursor que só roda localmente? Conecte seu agente via MCP e peça para ele fazer o deploy do app aqui. Em poucos minutos, o app fica no ar em uma URL pública, com um backend grátis: banco de dados próprio e atualizações em tempo real para todos os visitantes.',
  facts: ['Grátis', 'Sem cadastro', 'Sem cartão de crédito', 'Nada para instalar'],

  stepsTitle: 'Faça deploy pelo Claude Code, Codex ou Cursor em três passos',
  step: (n) => `Passo ${n}`,
  steps: [
    {
      title: 'Conecte seu agente uma vez',
      body: 'Adicione o endereço do nosso servidor MCP remoto ao Claude Code, Codex, Cursor ou a qualquer agente compatível. A configuração leva menos de um minuto e só precisa ser feita uma vez.',
    },
    {
      title: 'Peça para publicar',
      body: 'Peça ao seu agente para colocar o app no ar aqui. Ele adapta o projeto, faz o deploy e verifica se o app está respondendo, sem precisar de repositório no GitHub, pipeline de CI ou configuração do Docker.',
    },
    {
      title: 'Compartilhe o link',
      body: 'Você recebe uma URL pública e um link de edição privado. Compartilhe o link público com quem quiser e guarde o link de edição para fazer atualizações depois.',
    },
  ],

  togetherTitle: 'Mais do que hospedagem estática: um backend grátis com banco de dados e multiplayer',
  together:
    'Hospedagens estáticas entregam uma cópia isolada para cada navegador, então tudo o que é salvo no localStorage fica preso em um único dispositivo. Aqui, cada app recebe seu próprio banco de dados e atualizações em tempo real pelo servidor. As ações aparecem imediatamente para todo mundo e os dados persistem entre as visitas.',
  sayLike: 'Depois, dentro do seu projeto, experimente um prompt como',
  asks: [
    'Publica este app no GenHTTP Lambda e me manda o link.',
    'Deixe os recordes compartilhados para que todos vejam o mesmo ranking ao vivo.',
  ],

  questionsTitle: 'Antes de publicar',
  questions: (offline, removed, showcase, terms, selfHosting) => [
    [
      'É grátis mesmo?',
      <>
        Sim, sem cadastro, cartão de crédito ou período de teste. Seu app fica no ar enquanto estiver sendo usado. Após{' '}
        {offline} dias sem nenhuma visita ou atualização, ele sai do ar e, após {removed} dias, é removido. Organizações
        sem fins lucrativos, como projetos de código aberto, clubes e associações, podem pedir para manter o app no ar
        para sempre, mesmo quando há pouco movimento, e para servi-lo em um domínio próprio que elas mesmas trazem e
        configuram.
      </>,
    ],
    [
      'Como fazer deploy de um app criado com Claude Code, Codex ou Cursor?',
      'Adicione o endereço do servidor MCP ao seu agente uma única vez e peça para ele publicar o app. Ele faz o deploy, verifica se está funcionando e devolve o link público. Funciona do mesmo jeito com qualquer outro agente que ofereça suporte a servidores MCP remotos.',
    ],
    [
      'Como compartilho um app que roda no localhost?',
      'Não dá para compartilhar o localhost em si: ele aponta apenas para o seu próprio computador enquanto o app está rodando, e um túnel para de funcionar assim que você fecha o notebook. Publicando aqui, o app fica hospedado em nossos servidores, e o link público continua funcionando o tempo todo.',
    ],
    [
      'Posso compartilhar um artifact do Claude ou uma página HTML com um link público?',
      'Sim. Adicione o endereço do servidor MCP ao Claude como conector personalizado, ou ao seu agente de código, e peça para ele publicar a página aqui. Qualquer pessoa abre o link sem conta, e a página pode guardar o que os visitantes enviam em um banco de dados próprio.',
    ],
    [
      'Existe hospedagem gratuita com banco de dados?',
      'Sim, ela faz parte de todo app: banco de dados próprio, armazenamento de arquivos e atualizações em tempo real, sem servidor, Supabase, Firebase ou outro serviço de backend para configurar ou pagar.',
    ],
    [
      'Posso deixar meu jogo multiplayer sem gerenciar um servidor?',
      'Sim. Como cada app roda com um backend real em nossos servidores, basta pedir ao seu agente para tornar o jogo multiplayer para que jogadas e pontuações sincronizem entre todos os navegadores abertos.',
    ],
    [
      'Meu app precisa seguir algum framework ou estrutura específica?',
      'Não. Seu agente cuida da adaptação: páginas do frontend, estilos e imagens sobem como estão, e qualquer lógica de servidor é adaptada para rodar no GenHTTP Lambda.',
    ],
    [
      'Como faço para atualizar depois?',
      'Guarde o link de edição retornado na publicação. Entregue-o ao seu agente para novas mudanças ou abra o link no navegador. Cada atualização cria uma nova versão na mesma URL, e você pode voltar para uma versão anterior quando quiser.',
    ],
    [
      'Posso fazer push das mudanças com Git?',
      'Sim. Todo app também é um repositório Git. Copie a URL para clonar no editor, faça mudanças localmente e faça push: commits na main criam novas versões, e o push de uma branch cria um rascunho com sua própria URL de prévia.',
    ],
    [
      'Onde ficam minhas chaves de API?',
      'Nunca no seu código. Seu agente declara o nome da chave de que precisa, e você informa o valor no editor. Os valores são armazenados criptografados e nunca podem ser lidos de volta pelo editor nem pelo agente.',
    ],
    [
      'Posso exportar meu código depois?',
      'Sim, o código é seu. Baixe um projeto independente com o banco de dados pelo editor a qualquer momento, ou clone o histórico completo do Git.',
    ],
    [
      'Posso hospedar no meu próprio servidor?',
      <>
        Sim. O GenHTTP Lambda tem código aberto, e a edição Community roda a mesma plataforma em um único container Docker
        no seu próprio servidor. Veja {selfHosting('Nuvem vs. auto-hospedagem')} para mais detalhes.
      </>,
    ],
    [
      'Quem pode ver meu app?',
      <>Quem tiver o link. Seu app não é listado publicamente, a menos que você o adicione à {showcase('vitrine')}.</>,
    ],
    [
      'Existe alguma restrição sobre o que posso publicar?',
      <>
        Aplicam-se regras básicas de segurança, como a proibição de phishing, malware ou conteúdo abusivo. Nossos{' '}
        {terms('termos de uso')} são curtos e diretos.
      </>,
    ],
  ],
  noAgent: 'Não tem seu próprio agente? Crie aqui mesmo',

};

import type { Messages } from '../en';

export const ship: Messages['ship'] = {
  eyebrow: 'Alojamento grátis com base de dados para vibe coding',
  title: 'Do localhost para um link público',
  intro:
    'Criaste uma app com o Claude Code, o Codex ou o Cursor que só corre localmente? Liga o teu agente por MCP e pede-lhe que faça deploy da app aqui. Em poucos minutos fica online num URL público, com um backend grátis: base de dados própria e atualizações em tempo real para todos os visitantes.',
  facts: ['Grátis', 'Sem registo', 'Sem cartão de crédito', 'Nada para instalar'],

  stepsTitle: 'Faz deploy a partir do Claude Code, Codex ou Cursor em três passos',
  step: (n) => `Passo ${n}`,
  steps: [
    {
      title: 'Liga o teu agente uma vez',
      body: 'Adiciona o endereço do nosso servidor MCP remoto ao Claude Code, ao Codex, ao Cursor ou a qualquer agente compatível. A configuração demora menos de um minuto e só precisa de ser feita uma vez.',
    },
    {
      title: 'Pede-lhe que publique',
      body: 'Diz ao teu agente para pôr a app online aqui. Ele adapta e faz deploy da tua app e verifica se responde, sem repositório no GitHub, pipeline de CI nem configuração de Docker.',
    },
    {
      title: 'Partilha o link',
      body: 'Recebes um URL público e um link de edição privado. Partilha o link público com quem quiseres e guarda o link de edição para fazeres atualizações mais tarde.',
    },
  ],

  togetherTitle: 'Mais do que alojamento estático: um backend grátis com base de dados e multijogador',
  together:
    'Os serviços de alojamento estático entregam uma cópia isolada a cada browser, pelo que tudo o que é guardado em localStorage fica apenas num dispositivo. Aqui, cada app tem a sua própria base de dados e atualizações do servidor em tempo real. As ações aparecem de imediato para todos e os dados mantêm-se entre visitas.',
  sayLike: 'Depois, dentro do teu projeto, experimenta pedir algo como',
  asks: [
    'Publica esta app no GenHTTP Lambda e envia-me o link.',
    'Torna as pontuações máximas partilhadas para que todos vejam a mesma tabela de classificação em tempo real.',
  ],

  questionsTitle: 'Antes de publicares',
  questions: (offline, removed, showcase, terms, selfHosting) => [
    [
      'É mesmo grátis?',
      <>
        Sim, sem registo, cartão de crédito nem período experimental. A tua app fica online enquanto for usada. Após {offline}{' '}
        dias sem visitas nem atualizações, fica offline, e após {removed} dias é removida. As organizações sem fins
        lucrativos, como projetos de código aberto, clubes e associações, podem pedir-nos para manter a sua app online
        permanentemente, mesmo sem tráfego regular, e para a ter a funcionar num domínio próprio trazido e configurado
        por elas.
      </>,
    ],
    [
      'Como faço deploy de uma app criada com o Claude Code, o Codex ou o Cursor?',
      'Adiciona o endereço do servidor MCP ao teu agente uma vez e pede-lhe para fazer deploy da tua app. Ele publica a app, confirma que está a correr e devolve o link público. Qualquer outro agente que suporte servidores MCP remotos funciona da mesma forma.',
    ],
    [
      'Como partilho uma app que corre em localhost?',
      'Não podes partilhar o localhost em si: aponta apenas para o teu próprio computador enquanto a app está a correr, e um túnel deixa de funcionar assim que fechas o portátil. Ao publicares aqui, a app fica alojada nos nossos servidores e o seu link público continua a funcionar a qualquer hora.',
    ],
    [
      'Posso partilhar um artefacto do Claude ou uma página HTML com um link público?',
      'Sim. Adiciona o endereço do servidor MCP ao Claude como conector personalizado, ou ao teu agente de programação, e pede-lhe para publicar a página aqui. Qualquer pessoa pode abrir o link sem conta, e a página pode guardar o que os visitantes enviam na sua própria base de dados.',
    ],
    [
      'Existe alojamento de backend grátis com base de dados?',
      'Sim. Cada app inclui a sua própria base de dados, armazenamento de ficheiros e atualizações em tempo real, sem servidor, Supabase, Firebase ou outro serviço de backend para configurar ou pagar.',
    ],
    [
      'Posso tornar o meu jogo multijogador sem gerir um servidor?',
      'Sim. Como cada app corre com um backend real nos nossos servidores, basta pedires ao teu agente que torne o jogo multijogador para sincronizar jogadas e pontuações em todos os browsers abertos.',
    ],
    [
      'A minha app precisa de uma framework ou estrutura específica?',
      'Não. O teu agente trata da conversão: páginas de frontend, estilos e imagens são enviados tal como estão, e qualquer lógica de servidor é adaptada para correr no GenHTTP Lambda.',
    ],
    [
      'Como posso atualizá-la mais tarde?',
      'Guarda o link de edição devolvido quando publicas. Dá-o ao teu agente para futuras alterações ou abre-o no teu browser. Cada atualização cria uma nova versão no mesmo URL, e podes reverter a qualquer momento.',
    ],
    [
      'Posso fazer push de alterações com Git?',
      'Sim. Cada app é também um repositório Git. Copia o URL de clonagem no editor, faz alterações localmente e faz push: os commits em main criam novas versões, e fazer push de um ramo cria um rascunho com o seu próprio URL de pré-visualização.',
    ],
    [
      'Onde ficam as minhas chaves de API?',
      'Nunca no teu código. O teu agente declara o nome da chave de que precisa e tu introduces o valor no editor. Os valores são guardados encriptados e nunca podem ser lidos novamente, nem pelo editor nem pelo agente.',
    ],
    [
      'Posso exportar o meu código mais tarde?',
      'Sim, o código é teu. Descarrega um projeto autónomo com a respetiva base de dados a partir do editor em qualquer altura, ou clona todo o histórico Git.',
    ],
    [
      'Posso antes alojá-la no meu próprio servidor?',
      <>
        Sim. O GenHTTP Lambda é código aberto e a edição Community corre a mesma plataforma num único contentor Docker no
        teu próprio servidor. Consulta {selfHosting('Cloud vs. alojamento próprio')} para mais detalhes.
      </>,
    ],
    [
      'Quem pode ver a minha app?',
      <>Quem tiver o link. A tua app não é listada publicamente, a menos que a adiciones à {showcase('montra')}.</>,
    ],
    [
      'Há alguma restrição sobre o que posso publicar?',
      <>Aplicam-se regras básicas de segurança, como a proibição de phishing, malware ou conteúdo abusivo. Os nossos {terms('termos de utilização')} são curtos e diretos.</>,
    ],
  ],
  noAgent: 'Não tens o teu próprio agente? Cria aqui',

};

import type { Messages } from '../en';

export const privacy: Messages['privacy'] = {
  title: 'Política de privacidade',
  binding: (english) => (
    <>Esta tradução é apenas informativa. Só a {english('versão em inglês')} desta política é vinculativa.</>
  ),
  intro:
    'Esta política explica que dados este site recolhe, como são utilizados, durante quanto tempo são guardados e quem os recebe. Em resumo: não existem contas de utilizador, publicidade nem rastreamento de terceiros. O servidor regista os pedidos para manter o serviço a funcionar e prevenir abusos, e as instruções enviadas para o agente de criação integrado são processadas pela Anthropic.',
  sections: {
    whoTitle: 'Responsável pelo tratamento',
    who: 'A pessoa indicada abaixo gere este site e é responsável pelo tratamento de dados pessoais nos termos do Regulamento Geral sobre a Proteção de Dados (RGPD) da UE. Contacta este endereço para quaisquer questões sobre privacidade:',

    requestsTitle: 'Registos de pedidos do servidor',
    requests: [
      'Cada pedido feito a este site e às lambdas alojadas fica registado no log do servidor: endereço IP de origem, cabeçalho de IP reencaminhado (se existir), user agent, URL pedido, data e hora e estado da resposta. O servidor também identifica o país, a cidade e a rede do endereço IP através de uma base de dados local, sem contactar serviços externos.',
      'Usamos estes logs para diagnosticar erros, mitigar sobrecargas e investigar denúncias de abuso. Os endereços IP também são usados em memória para aplicar limites de frequência de pedidos e criações. O tratamento destes dados é necessário para responder aos pedidos e operar o serviço em segurança (art. 6.º, n.º 1, alínea f), do RGPD).',
      'Os administradores podem consultar os logs de pedidos completos. O proprietário de uma lambda vê apenas o país e o browser dos pedidos feitos à sua lambda, nunca o endereço IP do visitante.',
      'Os endereços IP usados para criar ou alterar uma lambda através do seu link de edição ficam guardados com essa lambda na base de dados durante 30 dias após a última alteração feita a partir desse endereço. Se uma lambda violar os nossos termos, os administradores podem bloqueá-la e recusar pedidos desses endereços IP em todo o site durante duas semanas, findas as quais o endereço bloqueado é eliminado. Os endereços de rede internos do servidor usados pelo agente de criação nunca são guardados para este fim. O fundamento jurídico é o nosso interesse legítimo em manter o serviço seguro (art. 6.º, n.º 1, alínea f), do RGPD).',
    ],
    analyticsTitle: 'Análise de visitas opcional para proprietários de lambdas',
    analytics: [
      'O proprietário de uma lambda pode ativar a análise de visitas para a sua app. Quando ativada, o servidor regista contagens diárias agregadas: pedidos, visualizações de páginas, caminhos pedidos, domínios de origem (apenas o nome do domínio, não o URL completo), países dos visitantes e categorias de dispositivo, browser e sistema operativo. Apenas estas contagens agregadas são guardadas na base de dados do servidor durante um ano; não são conservados endereços IP nem identificadores pessoais. O proprietário da lambda pode consultá-las no editor, e os administradores podem aceder-lhes.',
      'Para contar visitantes únicos por dia, o endereço IP e o user agent são convertidos num hash irreversível com um salt aleatório gerado diariamente para cada lambda. Os hashes e salts existem apenas em memória e são descartados após um dia. Não são definidos cookies e nada é guardado no browser do visitante. Se um pedido afirmar vir de crawlers da Google, do Bing, da OpenAI, da Apple ou da Perplexity, o respetivo endereço IP é verificado em memória face aos intervalos de IP publicados por esses serviços. O servidor atualiza uma lista pública de crawlers e esses intervalos de IP uma vez por dia, sem enviar dados de visitantes para lado nenhum. O fundamento jurídico é o interesse legítimo do proprietário em compreender como a sua lambda é utilizada (art. 6.º, n.º 1, alínea f), do RGPD).',
    ],

    logsTitle: 'Conservação dos logs',
    logs: 'Os logs do servidor existem em dois buffers de tamanho fixo: na memória do servidor (limpa ao reiniciar) e na saída da consola do servidor (limpa ao atualizar). Quando ficam cheios, as entradas mais antigas são substituídas pelas novas, pelo que o tempo de conservação depende do tráfego do site. Os logs não são arquivados.',

    contentTitle: 'Apps alojadas e conteúdo',
    content: (days) =>
      `Uma lambda é composta pelo seu código, ficheiros, definições e notas das versões. Estes dados são guardados no servidor para que a app possa correr e ser editada. As lambdas em sandbox e todas as respetivas versões são eliminadas aproximadamente ${days} dias após a última visita ou alteração, ou de imediato quando eliminadas através do link de edição. Qualquer pessoa com o link de edição pode ver e editar a lambda, as entradas na montra são públicas e os administradores podem inspecionar uma lambda quando necessário para tratar denúncias de abuso ou proteger a plataforma. O fundamento jurídico é a prestação do serviço pedido (art. 6.º, n.º 1, alínea b), do RGPD).`,

    agentTitle: 'Utilização do agente de criação integrado',
    agent: (policy) => (
      <>
        As instruções que escreves na página de criação ou na secção Alterar do editor, juntamente com os ficheiros
        anexados e o histórico recente da conversa sobre essa app, são enviadas para a Anthropic PBC, nos Estados Unidos,
        que disponibiliza os modelos Claude. Para responder a perguntas ou aplicar atualizações, o agente pode também ler o
        código da tua lambda, as notas das versões, os logs (que excluem os endereços IP dos visitantes) e, quando
        relevante para o teu pedido, os respetivos registos e estatísticas de visitas. O agente pode ainda pesquisar na web
        através do serviço de pesquisa da Anthropic ou obter páginas web que menciones ou que encontre a partir do nosso
        servidor (para que os sites externos vejam o IP do nosso servidor, e não o teu), enviando também esse conteúdo à
        Anthropic. O tratamento pela Anthropic rege-se pela {policy('política de privacidade da Anthropic')}. Os Estados
        Unidos não oferecem um nível de proteção de dados equivalente ao da UE. O teu pedido é transferido por ser
        necessário para realizar o que pediste (art. 6.º, n.º 1, alínea b), e art. 49.º, n.º 1, alínea b), do RGPD), pelo
        que não deves incluir dados pessoais sensíveis nas tuas instruções.
      </>
    ),
    agentKept:
      'O servidor guarda cada pedido ao agente de criação (incluindo ficheiros anexados, respostas, passos dados e ficheiros gerados) durante 30 dias para que a página de criação e o editor possam mostrar o histórico e manter o contexto. Os ficheiros carregados que nunca chegam a ser enviados são eliminados após uma hora, e todos os dados de execução são eliminados se a app for apagada. Os administradores podem consultar os pedidos e anexos tal como os logs do servidor. As instruções também são registadas na íntegra no log do servidor, e excertos truncados, juntamente com os nomes de anfitrião dos websites visitados, aparecem no log do serviço de criação (ambos de tamanho fixo). O agente também resume o teu pedido nas notas da versão. Além disso, a página de criação guarda a tua lista de apps, os links de edição e o histórico de conversas no armazenamento local do teu browser, acessível a quem usar esse perfil do browser. Se ligares o teu próprio agente externo (como o Claude ou o Claude Code), as tuas instruções vão diretamente para esse fornecedor e nós apenas recebemos o código e os metadados que o teu agente envia.',

    lambdasTitle: 'Responsabilidade pelas lambdas alojadas',
    lambdas:
      'As lambdas são criadas e operadas pelos respetivos proprietários, e não por nós. O que uma lambda pede aos visitantes para introduzirem e a forma como usa esses dados são da responsabilidade do proprietário e não estão cobertos por esta política (à exceção dos logs de pedidos do servidor e da análise de visitas agregada opcional descritos acima). Os nossos termos proíbem usar lambdas para recolher dados pessoais de outras pessoas; denuncia qualquer app que o faça.',

    mailTitle: 'Contactos por email',
    mail: 'Se nos enviares um email para denunciar um abuso ou colocar uma questão, usamos o teu endereço e a tua mensagem exclusivamente para responder e tratar do assunto, e eliminamo-los quando deixarem de ser necessários (art. 6.º, n.º 1, alínea f), do RGPD).',

    storageTitle: 'Cookies e armazenamento do browser',
    storage:
      'Este site define um único cookie funcional, lang, que memoriza o idioma escolhido durante um ano. O armazenamento local do browser guarda a preferência de tema, as definições da interface, a lista de apps da página de criação (incluindo os links de edição e o histórico de conversas) e (para administradores) o token de administração. Nenhum destes dados é usado para seguimento nem partilhado com terceiros: este site não usa ferramentas de análise de terceiros, publicidade nem recursos externos (incluindo tipos de letra). Como este armazenamento é estritamente necessário para as funcionalidades que pedes, não é necessário um aviso de consentimento (§ 25(2), n.º 2, da TDDDG).',

    hostingTitle: 'Localização dos dados',
    hosting:
      'Todos os dados da plataforma descritos nesta página são guardados em servidores operados por um fornecedor de alojamento na União Europeia.',

    rightsTitle: 'Os teus direitos',
    rights: (mailbox) => (
      <>
        Ao abrigo do RGPD, tens o direito de aceder, retificar, apagar ou limitar o tratamento dos teus dados pessoais, bem
        como de te opores ao tratamento com base em interesse legítimo (artigos 15.º a 21.º do RGPD). Contacta {mailbox}.
        Como não existem contas de utilizador, indica o endereço IP e a hora aproximada de acesso, ou o endereço da tua
        lambda, para que possamos localizar os registos relevantes. Não tomamos decisões automatizadas com efeitos
        jurídicos ou igualmente significativos (artigo 22.º do RGPD).
      </>
    ),
    complaint:
      'Tens também o direito de apresentar uma reclamação junto de uma autoridade de controlo de proteção de dados no local onde resides ou onde operamos. A nossa autoridade de controlo é o Comissário Estadual para a Proteção de Dados e a Liberdade de Informação de Baden-Württemberg (LfDI Baden-Württemberg).',
  },
  change: 'Atualizamos esta política sempre que o site muda. Aplica-se sempre a versão atual nesta página.',
  updated: 'Última atualização a 30 de setembro de 2026.',
};

import type { Messages } from '../en';

export const privacy: Messages['privacy'] = {
  title: 'Política de privacidade',
  binding: (english) => (
    <>Esta tradução é apenas informativa. A política que vale é a {english('versão em inglês')}.</>
  ),
  intro:
    'Esta política explica quais dados este site coleta, como são utilizados, por quanto tempo são armazenados e quem os recebe. Em resumo: não há contas de usuário, publicidade nem rastreamento de terceiros. O servidor registra as requisições para manter o serviço em funcionamento e prevenir abusos, e os prompts enviados ao agente de criação integrado são processados pela Anthropic.',
  sections: {
    whoTitle: 'Controlador',
    who: 'A pessoa indicada abaixo opera este site e é responsável pelo tratamento de dados pessoais nos termos do Regulamento Geral sobre a Proteção de Dados da UE (GDPR). Entre em contato por este endereço em caso de dúvidas sobre privacidade:',

    requestsTitle: 'Logs de requisições do servidor',
    requests: [
      'Cada requisição a este site e às lambdas hospedadas é gravada no log do servidor: endereço IP de origem, cabeçalho de IP encaminhado (se presente), user agent, URL requisitada, data e hora e status da resposta. O servidor também identifica o país, a cidade e a rede do endereço IP usando um banco de dados local, sem consultar serviços externos.',
      'Usamos esses logs para diagnosticar erros, mitigar sobrecargas e investigar denúncias de abuso. Os endereços IP também são usados em memória para aplicar limites de taxa de requisições e de criações. O processamento desses dados é necessário para responder às requisições e operar o serviço com segurança (art. 6(1)(f) do GDPR).',
      'Os administradores podem visualizar os logs completos de requisições. O dono de uma lambda vê apenas o país e o navegador das requisições feitas à sua lambda, nunca o endereço IP do visitante.',
      'Os endereços IP usados para criar ou modificar uma lambda por meio do link de edição são armazenados com essa lambda no banco de dados por 30 dias após a última mudança feita a partir desse endereço. Se uma lambda violar nossos termos, os administradores poderão bloqueá-la e recusar requisições desses endereços IP em todo o site por duas semanas; após esse período, o endereço bloqueado é excluído. Endereços de rede internos do servidor usados pelo agente de criação nunca são armazenados para essa finalidade. A base legal é o nosso interesse legítimo em manter o serviço seguro (art. 6(1)(f) do GDPR).',
    ],
    analyticsTitle: 'Analytics opcional de visitantes para donos de lambdas',
    analytics: [
      'O dono de uma lambda pode ativar o analytics para o seu app. Quando ativado, o servidor registra contagens diárias agregadas: requisições, visualizações de página, caminhos solicitados, domínios de origem (apenas o nome do domínio, não a URL completa), países dos visitantes e categorias de dispositivo, navegador e sistema operacional. Apenas essas contagens agregadas ficam armazenadas no banco de dados do servidor por um ano; nenhum endereço IP ou identificador pessoal é mantido. O dono da lambda pode visualizá-las no editor, e os administradores podem acessá-las.',
      'Para contar visitantes únicos por dia, o endereço IP e o user agent são convertidos em um hash irreversível usando um salt aleatório gerado diariamente para cada lambda. Hashes e salts existem apenas em memória e são descartados após um dia. Nenhum cookie é definido e nada é armazenado no navegador do visitante. Se uma requisição informar ser de rastreadores do Google, Bing, OpenAI, Apple ou Perplexity, o endereço IP é verificado em memória em relação às faixas de IP publicadas por essas empresas. O servidor atualiza uma lista pública de rastreadores e essas faixas de IP uma vez por dia, sem enviar dados de visitantes a lugar nenhum. A base legal é o interesse legítimo do dono em entender como sua lambda é usada (art. 6(1)(f) do GDPR).',
    ],

    logsTitle: 'Retenção de logs',
    logs: 'Os logs do servidor existem em dois buffers de tamanho fixo: na memória do servidor (limpa ao reiniciar) e na saída de console do servidor (limpa ao atualizar). Quando ficam cheios, as entradas mais antigas são sobrescritas pelas novas, portanto a retenção depende do tráfego do site. Os logs não são arquivados.',

    contentTitle: 'Apps hospedados e conteúdo',
    content: (days) =>
      `Uma lambda é composta por seu código, arquivos, configurações e notas de versão. Esses dados ficam armazenados no servidor para que o app possa ser executado e editado. Lambdas na sandbox e todas as suas versões são excluídas aproximadamente ${days} dias após a última visita ou mudança, ou imediatamente quando excluídas por meio do link de edição. Qualquer pessoa com o link de edição pode visualizar e editar a lambda, os apps publicados na Vitrine são públicos e os administradores podem inspecionar uma lambda quando necessário para tratar denúncias de abuso ou proteger a plataforma. A base legal é a prestação do serviço solicitado (art. 6(1)(b) do GDPR).`,

    agentTitle: 'Uso do agente de criação integrado',
    agent: (policy) => (
      <>
        Os prompts que você insere na página de criação ou na seção Mudar do editor, junto com arquivos anexados e o
        histórico recente da conversa sobre esse app, são enviados à Anthropic PBC nos Estados Unidos, que fornece os
        modelos Claude. Para responder a perguntas ou aplicar atualizações, o agente também pode ler o código da sua
        lambda, as notas de versão, os logs (que excluem endereços IP de visitantes) e, quando relevante para o seu
        pedido, os registros e as estatísticas de visitantes. O agente também pode pesquisar na web pelo serviço de busca
        da Anthropic ou buscar páginas da web que você mencionar ou que ele encontrar a partir do nosso servidor (de modo
        que sites externos veem o IP do nosso servidor, não o seu) e enviar esse conteúdo também para a Anthropic. O
        tratamento feito pela Anthropic é regido pela {policy('política de privacidade da Anthropic')}. Os Estados Unidos
        não oferecem um nível de proteção de dados equivalente ao da UE. Seu pedido é transferido porque isso é necessário
        para atender ao que você solicitou (art. 6(1)(b) e art. 49(1)(b) do GDPR); portanto, não inclua dados pessoais
        sensíveis em seus prompts.
      </>
    ),
    agentKept:
      'O servidor armazena cada requisição ao agente de criação (incluindo arquivos anexados, respostas, etapas realizadas e arquivos gerados) por 30 dias para que a página de criação e o editor possam exibir o histórico e manter o contexto. Arquivos enviados que nunca são submetidos são excluídos após uma hora, e todos os dados de execução são excluídos se o app for excluído. Os administradores podem inspecionar requisições e anexos da mesma forma que os logs do servidor. Os prompts também são registrados na íntegra no log do servidor, e trechos truncados junto com os nomes de host dos sites visitados aparecem no log do serviço de criação (ambos de tamanho fixo). O agente também resume o seu pedido nas notas de versão. Além disso, a página de criação armazena sua lista de apps, links de edição e histórico de chat no armazenamento local do seu navegador, acessível a qualquer pessoa que use esse perfil do navegador. Se você conectar o seu próprio agente externo (como o Claude ou o Claude Code), seus prompts vão diretamente para esse provedor e nós recebemos apenas o código e os metadados que o seu agente envia.',

    lambdasTitle: 'Responsabilidade pelas lambdas hospedadas',
    lambdas:
      'As lambdas são criadas e operadas por seus donos, não por nós. O que uma lambda solicita que os visitantes informem e como ela usa esses dados são de responsabilidade do dono e não são cobertos por esta política (além dos logs de requisições do servidor e do analytics agregado opcional descritos acima). Nossos termos proíbem o uso de lambdas para coletar dados pessoais de outras pessoas; denuncie qualquer app que faça isso.',

    mailTitle: 'Contato por e-mail',
    mail: 'Se você nos enviar um e-mail para denunciar um abuso ou fazer uma pergunta, usaremos seu endereço e sua mensagem exclusivamente para responder e tratar do assunto, excluindo-os assim que não forem mais necessários (art. 6(1)(f) do GDPR).',

    storageTitle: 'Cookies e armazenamento do navegador',
    storage:
      'Este site define um único cookie funcional, lang, que lembra o idioma escolhido por você durante um ano. O armazenamento local do navegador salva sua preferência de tema, configurações de interface, a lista de apps da página de criação (incluindo links de edição e histórico de chat) e (para administradores) o token de administrador. Nenhum desses dados é usado para rastreamento ou compartilhado com terceiros: este site não utiliza ferramentas de análise de terceiros, anúncios nem recursos externos (nem mesmo fontes). Como esse armazenamento é estritamente necessário para os recursos que você solicita, nenhum banner de consentimento é exigido (§ 25(2) nº 2 da TDDDG).',

    hostingTitle: 'Localização dos dados',
    hosting:
      'Todos os dados da plataforma descritos nesta página são armazenados em servidores operados por um provedor de hospedagem na União Europeia.',

    rightsTitle: 'Seus direitos',
    rights: (mailbox) => (
      <>
        Nos termos do GDPR, você tem o direito de acessar, retificar, excluir ou restringir o tratamento dos seus dados
        pessoais, bem como de se opor ao tratamento baseado em interesse legítimo (arts. 15 a 21 do GDPR). Entre em contato
        com {mailbox}. Como não existem contas de usuário, informe o endereço IP e o horário aproximado do acesso, ou o
        endereço da sua lambda, para que possamos localizar os registros relevantes. Não realizamos decisões automatizadas
        com efeitos jurídicos ou igualmente significativos (art. 22 do GDPR).
      </>
    ),
    complaint:
      'Você também tem o direito de apresentar uma reclamação a uma autoridade supervisora de proteção de dados onde você mora ou onde operamos. Nossa autoridade supervisora é o Comissário Estadual para a Proteção de Dados e a Liberdade de Informação de Baden-Württemberg (LfDI Baden-Württemberg).',
  },
  change: 'Atualizamos esta política sempre que o site muda. A versão atual nesta página é sempre a que se aplica.',
  updated: 'Última atualização em 30 de setembro de 2026.',
};

import type { EditorMessages } from '../en';

export const connectivity: EditorMessages['connectivity'] = {
  hint:
    'Define se o código C# no servidor pode fazer conexões de rede externas (requisições HTTP, sockets, SMTP). Como as lambdas compartilham um mesmo servidor, a conectividade externa é habilitada por lambda, pelo plano dela ou por aprovação do operador.',

  included: (tier) => `Incluído em ${tier}`,
  includedText: (tier) => `As conexões externas são habilitadas automaticamente como parte do plano ${tier}.`,
  allowed: 'Permitido',
  allowedText: (ago) => <>Aprovado pelo operador deste site {ago}. O código no servidor pode se conectar a serviços externos.</>,
  requested: 'Aguardando aprovação',
  requestedText: (ago) => (
    <>Solicitado {ago}. O código que faz conexões externas será compilado assim que o operador deste site aprovar o pedido.</>
  ),
  declined: 'Recusado',
  declinedText: (ago) => <>Recusado pelo operador deste site {ago}. Você pode enviar um novo pedido com mais detalhes sobre o que o seu app precisa.</>,
  none: 'Não permitido',
  noneText:
    'Conexões externas no servidor estão bloqueadas; códigos que chamam APIs externas, abrem sockets ou enviam e-mail não compilam. Envie um pedido abaixo se esta lambda precisar de acesso externo.',
  operatorSaid: 'Observação do operador',
  purposeSaid: 'Finalidade do pedido',

  connects: 'Seu código faz conexões externas, o que ainda não é permitido para esta lambda. A compilação falhará até que seja aprovado.',
  connectsWaiting: 'Seu código faz conexões externas e será compilado assim que o operador aprovar o seu pedido.',

  askTitle: 'Solicitar conectividade',
  askAgainTitle: 'Solicitar novamente',
  editTitle: 'Editar pedido',
  purpose: 'A quais serviços ela se conecta e por quê?',
  purposeHint: 'Informe as APIs ou hosts externos e o que a sua lambda faz com eles. O operador deste site analisa essas informações.',
  purposeExample: 'api.open-meteo.com para buscar a previsão do tempo da página inicial',
  send: 'Enviar pedido',
  save: 'Salvar',
  cancel: 'Cancelar',
  edit: 'Editar finalidade',
  asked: 'Pedido enviado. O operador deste site irá analisá-lo.',
  askFailed: 'Não foi possível enviar o pedido.',
  withdraw: 'Retirar pedido',
  withdrawn: 'Pedido retirado.',
  giveUp: 'Revogar conectividade',
  givenUp: 'Conectividade externa desativada.',
  giveUpTitle: 'Desativar conectividade externa?',
  giveUpText:
    'As conexões externas no servidor serão bloqueadas imediatamente, e as funcionalidades que dependem delas deixarão de funcionar. Você pode solicitar acesso novamente depois.',
  keep: 'Manter ativada',
  failed: 'Algo deu errado.',

  coversTitle: 'APIs cobertas',
  covers: ['HttpClient e WebRequest', 'Sockets e clientes WebSocket', 'E-mail (SmtpClient)', 'Consultas DNS e ping', 'Carregamento de XML remoto'],
  notCovered:
    'Requisições feitas no navegador não são restritas: seu frontend pode chamar APIs públicas diretamente pelo navegador, e requisições recebidas, webhooks e WebSockets sempre funcionam. Prefira chamadas pelo navegador para APIs públicas com suporte a CORS.',

  refused: 'Conectividade externa necessária',
  refusedText: 'Este código se conecta a servidores externos, o que exige aprovação do operador para esta lambda.',
  openConnectivity: 'Solicitar conectividade',
};

import type { EditorMessages } from '../en';

export const connectivity: EditorMessages['connectivity'] = {
  hint:
    'Controla se o código C# no servidor pode fazer ligações de rede de saída (pedidos HTTP, sockets, SMTP). Como as lambdas partilham um servidor, a conectividade de saída é ativada por lambda através do seu plano ou por aprovação do operador.',

  included: (tier) => `Incluído no plano ${tier}`,
  includedText: (tier) => `As ligações de saída são ativadas automaticamente como parte do plano ${tier}.`,
  allowed: 'Permitido',
  allowedText: (ago) => <>Aprovada pelo operador do site {ago}. O código no servidor pode ligar-se a serviços externos.</>,
  requested: 'A aguardar aprovação',
  requestedText: (ago) => (
    <>Pedido enviado {ago}. O código que faz ligações de saída irá compilar assim que o operador do site aprovar este pedido.</>
  ),
  declined: 'Recusado',
  declinedText: (ago) => <>Recusado pelo operador do site {ago}. Podes enviar um novo pedido com mais detalhes sobre o que a tua app precisa.</>,
  none: 'Não permitido',
  noneText:
    'As ligações de saída no servidor estão bloqueadas; o código que chama APIs externas, abre sockets ou envia e-mails não compila. Envia um pedido abaixo se esta lambda precisar de acesso de saída.',
  operatorSaid: 'Nota do operador',
  purposeSaid: 'Finalidade do pedido',

  connects: 'O teu código faz ligações de saída, o que ainda não é permitido para esta lambda. A compilação irá falhar até ser aprovado.',
  connectsWaiting: 'O teu código faz ligações de saída e irá compilar assim que o operador aprovar o teu pedido.',

  askTitle: 'Pedir conectividade',
  askAgainTitle: 'Pedir novamente',
  editTitle: 'Editar pedido',
  purpose: 'A que serviços se liga e porquê?',
  purposeHint: 'Indica as APIs ou os servidores externos e o que a tua lambda faz com eles. O operador do site analisa esta informação.',
  purposeExample: 'api.open-meteo.com para obter previsões meteorológicas para a página inicial',
  send: 'Enviar pedido',
  save: 'Guardar',
  cancel: 'Cancelar',
  edit: 'Editar finalidade',
  asked: 'Pedido enviado. O operador do site irá analisá-lo.',
  askFailed: 'Não foi possível enviar o pedido.',
  withdraw: 'Retirar pedido',
  withdrawn: 'Pedido retirado.',
  giveUp: 'Revogar conectividade',
  givenUp: 'Conectividade de saída desativada.',
  giveUpTitle: 'Desativar a conectividade de saída?',
  giveUpText:
    'As ligações de saída no servidor serão bloqueadas de imediato, e as funcionalidades que dependem delas deixarão de funcionar. Podes pedir acesso novamente mais tarde.',
  keep: 'Manter ativa',
  failed: 'Algo correu mal.',

  coversTitle: 'APIs abrangidas',
  covers: ['HttpClient e WebRequest', 'Sockets e clientes WebSocket', 'E-mail (SmtpClient)', 'Consultas DNS e ping', 'Carregamento remoto de XML'],
  notCovered:
    'Os pedidos feitos no browser não têm restrições: o teu frontend pode chamar APIs públicas diretamente a partir do browser, e os pedidos recebidos, webhooks e WebSockets funcionam sempre. Prefere chamadas a partir do browser para APIs públicas que suportem CORS.',

  refused: 'Conectividade de saída necessária',
  refusedText: 'Este código liga-se a servidores externos, o que requer a aprovação do operador para esta lambda.',
  openConnectivity: 'Pedir conectividade',
};

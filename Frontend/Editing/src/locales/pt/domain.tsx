import type { EditorMessages } from '../en';

export const domain: EditorMessages['domain'] = {
  readFailed: 'Não foi possível carregar as configurações de domínio.',
  reaching: (domain) => `Requisições para ${domain} agora são direcionadas para esta lambda.`,
  saveFailed: 'Não foi possível salvar o domínio.',
  removed: 'Domínio próprio removido. Esta lambda agora responde no endereço padrão.',
  removeFailed: 'Não foi possível remover o domínio.',
  hint:
    'Seu plano permite servir esta lambda em um domínio próprio. Aponte seus registros DNS para este servidor primeiro e depois informe o domínio abaixo. Requisições para o endereço antigo serão redirecionadas automaticamente.',
  loading: 'Carregando…',
  example: 'seu-dominio.com.br',
  open: (domain) => `Abrir ${domain}`,
  label: 'Domínio próprio',
  serving: (domain) => <>Ativo em {domain}. O endereço padrão redireciona para cá automaticamente.</>,
  none: 'Nenhum domínio próprio definido. Informe um subdomínio (shop.example.com) ou um domínio raiz (example.com).',
  change: 'Mudar',
  use: 'Salvar domínio',
  remove: 'Remover',
  confirm: 'Remover domínio próprio?',
  keep: 'Manter domínio',
  confirmText: (domain) => (
    <>
      As requisições para {domain} deixarão de ser direcionadas para esta lambda imediatamente, e o endereço padrão
      voltará a atendê-la diretamente. Seus registros DNS no provedor não serão alterados.
    </>
  ),
  point: 'Aponte seu domínio para este servidor',
  check: 'Verificar DNS novamente',
  records:
    'Adicione estes registros DNS no seu provedor de domínio. Você pode omitir os registros AAAA se não precisar de IPv6.',
  www: (www, domain) => (
    <>
      Requisições para {www} redirecionam para {domain} para que os buscadores indexem uma única URL canônica. Os
      registros www são opcionais.
    </>
  ),
  noTarget:
    'Esta instalação ainda não tem um destino DNS público configurado. Pergunte ao operador do site para onde apontar seu domínio.',
  type: 'Tipo',
  name: 'Nome',
  value: 'Valor',
  pointsHere: (domain) => <>{domain} aponta para este servidor.</>,
  alsoElsewhere: (addresses) =>
    ` Ele também resolve para ${addresses}, que pertence a outro servidor; visitantes direcionados para lá não chegarão a esta lambda.`,
  elsewhere: (addresses) => `Atualmente resolve para ${addresses}, que ainda não corresponde a este servidor.`,
  wait: 'Mudanças de DNS podem levar algum tempo para propagar, até o TTL do registro anterior.',
  cname: 'Usar um registro CNAME',
  cnameText: (target) => (
    <>
      Para um subdomínio, você pode apontar um registro CNAME para {target} para que ele acompanhe automaticamente as
      mudanças de IP do servidor. Observe algumas limitações:
    </>
  ),
  cnameRoot: (example) => (
    <>
      Registros CNAME não são permitidos na raiz de um domínio ({example}) junto com registros padrão do domínio raiz.
      Alguns provedores de DNS oferecem ALIAS, ANAME ou CNAME flattening como alternativa.
    </>
  ),
  cnameAlone: 'Um hostname com CNAME não pode ter outros registros, como MX (e-mail) ou TXT (verificação).',
  cnameLookup: 'Os clientes fazem uma consulta DNS adicional ao se conectar.',
  copy: 'Copiar',
  copyValue: (value) => `Copiar ${value}`,
};

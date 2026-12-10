import type { EditorMessages } from '../en';

export const domain: EditorMessages['domain'] = {
  readFailed: 'Não foi possível carregar as definições do domínio.',
  reaching: (domain) => `Os pedidos para ${domain} já são encaminhados para esta lambda.`,
  saveFailed: 'Não foi possível guardar o domínio.',
  removed: 'Domínio próprio removido. Esta lambda volta a responder no seu endereço predefinido.',
  removeFailed: 'Não foi possível remover o domínio.',
  hint:
    'O teu plano permite servir esta lambda num domínio próprio. Aponta primeiro os registos DNS para este servidor e depois indica o domínio abaixo. Os pedidos para o URL alojado anterior serão redirecionados automaticamente.',
  loading: 'A carregar…',
  example: 'o-teu-dominio.pt',
  open: (domain) => `Abrir ${domain}`,
  label: 'Domínio próprio',
  serving: (domain) => <>Ativo em {domain}. O endereço predefinido redireciona automaticamente para aqui.</>,
  none: 'Nenhum domínio próprio definido. Introduz um subdomínio (loja.example.com) ou um domínio raiz (example.com).',
  change: 'Mudar',
  use: 'Guardar domínio',
  remove: 'Remover',
  confirm: 'Remover domínio próprio?',
  keep: 'Manter domínio',
  confirmText: (domain) => (
    <>
      Os pedidos para {domain} deixam imediatamente de ser encaminhados para esta lambda e o endereço predefinido volta a
      servi-la diretamente. Os registos DNS no teu fornecedor não serão alterados.
    </>
  ),
  point: 'Aponta o teu domínio para este servidor',
  check: 'Verificar DNS novamente',
  records:
    'Adiciona estes registos DNS no teu fornecedor de domínios. Podes omitir os registos AAAA se não precisares de IPv6.',
  www: (www, domain) => (
    <>
      Os pedidos para {www} redirecionam para {domain} para que os motores de pesquisa indexem um único URL canónico. Os
      registos www são opcionais.
    </>
  ),
  noTarget:
    'Esta instalação ainda não tem um destino DNS público configurado. Pergunta ao operador do site para onde deves apontar o teu domínio.',
  type: 'Tipo',
  name: 'Nome',
  value: 'Valor',
  pointsHere: (domain) => <>{domain} aponta para este servidor.</>,
  alsoElsewhere: (addresses) =>
    ` Também resolve para ${addresses}, que pertence a outro servidor; os visitantes encaminhados para lá não vão chegar a esta lambda.`,
  elsewhere: (addresses) => `Atualmente resolve para ${addresses}, que ainda não corresponde a este servidor.`,
  wait: 'As alterações de DNS podem demorar algum tempo a propagar, até ao TTL do registo anterior.',
  cname: 'Usar antes um registo CNAME',
  cnameText: (target) => (
    <>
      Para um subdomínio, podes apontar um registo CNAME para {target} para acompanhar automaticamente alterações de IP do
      servidor. Tem em conta algumas limitações:
    </>
  ),
  cnameRoot: (example) => (
    <>
      Os registos CNAME não são permitidos na raiz de um domínio ({example}) juntamente com os registos normais de raiz.
      Alguns fornecedores de DNS oferecem ALIAS, ANAME ou CNAME flattening como alternativa.
    </>
  ),
  cnameAlone: 'Um nome de anfitrião com um CNAME não pode ter outros registos, como MX (email) ou TXT (verificação).',
  cnameLookup: 'Os clientes fazem mais uma consulta DNS ao ligarem-se.',
  copy: 'Copiar',
  copyValue: (value) => `Copiar ${value}`,
};

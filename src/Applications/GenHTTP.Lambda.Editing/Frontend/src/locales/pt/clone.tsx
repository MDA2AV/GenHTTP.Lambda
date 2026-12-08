import type { EditorMessages } from '../en';

export const clone: EditorMessages['clone'] = {
  button: 'Clonar',
  title: 'Clonar com Git',
  intro:
    'Trabalhe nesta lambda localmente com seu próprio editor ou agente de código. Cada commit na main vira uma versão, e cada branch vira um rascunho.',
  keyWarning: 'Esta URL contém sua chave de edição. Qualquer pessoa com ela pode modificar seu app, então mantenha-a em sigilo.',
  draft: (branch) => <>Este rascunho corresponde ao branch {branch}.</>,
  pushing: 'Fazendo push',
  toMain: (deploy) => <>Fazer push para main salva uma nova versão sem fazer deploy. Adicione {deploy} para colocá-la no ar imediatamente.</>,
  toBranch: 'Fazer push de um branch cria ou atualiza um rascunho com sua própria URL de prévia.',
  agents: (file) => <>Consulte {file} no repositório para ver as instruções para agentes.</>,
  readOnly: 'As demos são somente leitura. Clone esta para explorar localmente ou crie sua própria cópia para fazer alterações.',
  copy: 'Copiar',
  copied: 'Copiado',
};

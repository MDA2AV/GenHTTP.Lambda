import type { EditorMessages } from '../en';

export const clone: EditorMessages['clone'] = {
  button: 'Clonar',
  title: 'Clonar com Git',
  intro:
    'Trabalha nesta lambda localmente com o teu próprio editor ou agente de programação. Cada commit em main torna-se uma versão e cada ramo torna-se um rascunho.',
  keyWarning: 'Este URL contém a tua chave de edição. Quem o tiver pode modificar a tua app, por isso mantém-no privado.',
  draft: (branch) => <>Este rascunho corresponde ao ramo {branch}.</>,
  pushing: 'Fazer push',
  toMain: (deploy) => <>Fazer push para main guarda uma nova versão sem fazer deploy. Adiciona {deploy} para a pôr online de imediato.</>,
  toBranch: 'Fazer push de um ramo cria ou atualiza um rascunho com o seu próprio URL de pré-visualização.',
  agents: (file) => <>Consulta {file} no repositório para veres as instruções para agentes.</>,
  readOnly: 'As demos são só de leitura. Clona-a para a explorar localmente ou cria a tua própria cópia para fazeres alterações.',
  copy: 'Copiar',
  copied: 'Copiado',
};

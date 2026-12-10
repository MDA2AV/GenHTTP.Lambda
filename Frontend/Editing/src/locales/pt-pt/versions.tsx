import type { EditorMessages } from '../en';

export const versions: EditorMessages['versions'] = {
  hint: (limit) =>
    `Cada versão é uma cópia imutável do código e dos recursos, juntamente com o que foi pedido e alterado. Compara quaisquer duas versões ou volta atrás a qualquer momento. As versões mais antigas além das ${limit} são removidas automaticamente, exceto a que está online.`,
  none: 'Ainda não há versões.',
  noDescription: 'Sem descrição',
  online: 'online',
  putOnline: 'Fazer deploy desta versão',
  rollBackTitle: 'Repor esta versão anterior',
  deploy: 'Fazer deploy',
  rollBack: 'Reverter',
  readFailed: 'Não foi possível carregar esta versão.',
  comparing: 'A comparar…',
  unchanged: 'Sem diferenças em relação à versão anterior.',
  first: 'Versão inicial.',
  status: { added: 'adicionado', removed: 'removido', changed: 'alterado', same: 'inalterada' },
  groups: {
    code: 'Código',
    resources: 'Recursos',
  },
  files: 'Explorar ficheiros',
  docs: 'Ler documentação',
  feature: 'Criar rascunho a partir daqui',
  featureTitle: 'Testa alterações numa cópia desta versão sem afetar o que está online',
  binary: 'Não é possível comparar um ficheiro binário linha a linha.',
  tooLarge: 'O ficheiro é demasiado grande para comparar linha a linha.',
};

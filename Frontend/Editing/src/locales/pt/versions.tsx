import type { EditorMessages } from '../en';

export const versions: EditorMessages['versions'] = {
  hint: (limit) =>
    `Cada versão é uma cópia imutável do seu código e recursos, junto com o que foi solicitado e alterado. Compare duas versões ou reverta quando quiser. Versões mais antigas além de ${limit} são removidas automaticamente, exceto a que está no ar.`,
  none: 'Nenhuma versão ainda.',
  noDescription: 'Sem descrição',
  online: 'no ar',
  putOnline: 'Fazer deploy desta versão',
  rollBackTitle: 'Restaurar esta versão anterior',
  deploy: 'Fazer deploy',
  rollBack: 'Reverter',
  readFailed: 'Não foi possível carregar esta versão.',
  comparing: 'Comparando…',
  unchanged: 'Nenhuma diferença em relação à versão anterior.',
  first: 'Versão inicial.',
  status: { added: 'adicionado', removed: 'removido', changed: 'alterado', same: 'inalterada' },
  groups: {
    code: 'Código',
    resources: 'Recursos',
  },
  files: 'Explorar arquivos',
  docs: 'Ler documentação',
  feature: 'Criar rascunho a partir daqui',
  featureTitle:
    'Teste mudanças em uma cópia desta versão sem afetar o que está no ar',
  binary: 'Arquivo binário não pode ser comparado linha a linha.',
  tooLarge: 'Arquivo grande demais para comparar linha a linha.',
};

import type { EditorMessages } from '../en';

export const tabs: EditorMessages['tabs'] = {
  codeName: 'Nomes de arquivos C# podem conter letras, dígitos, hífens, underscores e pontos, devem começar com uma letra, terminar em .cs e ter no máximo 40 caracteres.',
  name: 'Use letras, dígitos e - _ . + @ ( ) [ ] { } $ ~, separados por barras para pastas, sem espaços nem pontos no final.',
  taken: 'Esse nome no nível raiz é reservado para projetos exportados e clonados. Mova-o para uma pasta ou escolha outro nome.',
  lambda: 'A pasta .lambda/ não é mais usada. Coloque a documentação em docs/ e os testes em tests/.',
  assets: 'Os arquivos servidos ficam em recursos, e não em assets/. Adicione-o em recursos.',
  resourceName: 'Use letras, dígitos, hífens, underscores e pontos, com até seis pastas de profundidade e uma extensão de arquivo para que seja servido com o tipo de conteúdo correto.',
  exists: 'Já existe um arquivo com esse nome.',
  remove: (name) => `Remover ${name}? O conteúdo será perdido.`,
  removeFolder: (name, files) => `Remover ${name} e ${files === 1 ? '1 arquivo' : `${files} arquivos`} dentro dela?`,
  there: (name) => `${name} já existe.`,
  entry: 'Ponto de entrada: retorna o handler que atende às requisições',
  errors: 'tem erros',
  removeFile: (name) => `Remover ${name}`,
  removeTitle: 'Remover',
  codePlaceholder: 'Store.cs, models/Item.cs ou docs/notes.md',
  resourcePlaceholder: 'web/index.html',
  upload: 'Enviar arquivo',
};

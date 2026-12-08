import type { EditorMessages } from '../en';

export const tabs: EditorMessages['tabs'] = {
  codeName: 'Os nomes de ficheiros C# podem conter letras, dígitos, hífenes, underscores e pontos, têm de começar por uma letra, terminar em .cs e ter no máximo 40 caracteres.',
  name: 'Usa letras, dígitos e - _ . + @ ( ) [ ] { } $ ~, separados por barras para pastas, sem espaços nem nomes a terminar em ponto.',
  taken: 'Esse nome de nível superior está reservado a projetos exportados e clonados. Move-o para uma pasta ou escolhe outro nome.',
  lambda: 'A pasta .lambda/ já não é usada. Coloca a documentação em docs/ e os testes em tests/.',
  assets: 'Os ficheiros servidos pertencem aos recursos e não a assets/. Adiciona-o antes em recursos.',
  resourceName: 'Usa letras, dígitos, hífenes, underscores e pontos, até seis pastas de profundidade, com uma extensão de ficheiro para que seja servido com o tipo de conteúdo certo.',
  exists: 'Já existe um ficheiro com esse nome.',
  remove: (name) => `Remover ${name}? O conteúdo vai perder-se.`,
  removeFolder: (name, files) => `Remover ${name} e ${files === 1 ? '1 ficheiro' : `${files} ficheiros`} no seu interior?`,
  there: (name) => `${name} já existe.`,
  entry: 'Ponto de entrada: devolve o handler que serve os pedidos',
  errors: 'tem erros',
  removeFile: (name) => `Remover ${name}`,
  removeTitle: 'Remover',
  codePlaceholder: 'Store.cs, models/Item.cs ou docs/notes.md',
  resourcePlaceholder: 'web/index.html',
  upload: 'Carregar ficheiro',
};

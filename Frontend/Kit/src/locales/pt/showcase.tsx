import type { KitMessages } from '../en';

export const showcase: KitMessages['showcase'] = {
  eyebrow: 'Vitrine',
  title: 'Criado aqui, no ar agora',
  intro:
    'Apps públicos compartilhados por seus criadores. Todos estão no ar, então clicar em um card abre o app em funcionamento. Os apps com atividade mais recente aparecem primeiro.',
  counted: (total) => (total === 1 ? '1 lambda' : `${total} lambdas`),
  failed: 'Não foi possível carregar a vitrine.',
  loadingMore: 'Carregando mais…',
  showMore: 'Mostrar mais',
  nothingTitle: 'Nada na vitrine ainda',
  nothing: (tab) => (
    <>
      Criou algo que vale a pena compartilhar? Abra o editor do seu app, acesse {tab('Vitrine')} e adicione um título,
      uma breve descrição e uma captura de tela. Ele aparecerá aqui enquanto estiver no ar.
    </>
  ),
  buildOne: 'Criar um app',
  yoursTitle: 'Quer destacar seu app?',
  yours: (tab) => (
    <>
      Abra o editor do seu app e acesse {tab('Vitrine')}, ou peça ao seu agente para listá-lo. Apenas quem possui a chave
      de edição pode publicar na vitrine, e você pode remover o app a qualquer momento.
    </>
  ),
  buildSomething: 'Criar um app',
};

export const card: KitMessages['card'] = {
  noPicture: 'Sem imagem ainda',
  title: 'Título',
  description: 'Breve descrição do que o app faz.',
  opens: (title, address) => `${title}, abre ${address} em uma nova aba`,
};

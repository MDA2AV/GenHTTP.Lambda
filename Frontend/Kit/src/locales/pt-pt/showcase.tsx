import type { KitMessages } from '../en';

export const showcase: KitMessages['showcase'] = {
  eyebrow: 'Montra',
  title: 'Criado aqui, online agora',
  intro:
    'Apps públicas partilhadas pelos seus criadores. Todas estão online, pelo que ao clicar num cartão abre a app em funcionamento. As apps com atividade mais recente aparecem primeiro.',
  counted: (total) => (total === 1 ? '1 lambda' : `${total} lambdas`),
  failed: 'Não foi possível carregar a montra.',
  loadingMore: 'A carregar mais…',
  showMore: 'Mostrar mais',
  nothingTitle: 'Ainda não há nada na montra',
  nothing: (tab) => (
    <>
      Criaste algo que vale a pena partilhar? Abre o editor da tua app, vai a {tab('Montra')} e adiciona um título,
      uma breve descrição e uma captura de ecrã. Vai aparecer aqui enquanto estiver online.
    </>
  ),
  buildOne: 'Criar uma app',
  yoursTitle: 'Queres destacar a tua app?',
  yours: (tab) => (
    <>
      Abre o editor da tua app e vai a {tab('Montra')}, ou pede ao teu agente para a publicar lá. Só quem tem a
      chave de edição pode publicá-la na montra, e podes removê-la a qualquer momento.
    </>
  ),
  buildSomething: 'Criar uma app',
};

export const card: KitMessages['card'] = {
  noPicture: 'Ainda sem imagem',
  title: 'Título',
  description: 'Breve descrição do que a app faz.',
  opens: (title, address) => `${title}, abre ${address} num novo separador`,
};

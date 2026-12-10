import type { KitMessages } from '../en';

export const showcase: KitMessages['showcase'] = {
  eyebrow: 'ショーケース',
  title: 'ここで作られ、公開中のアプリ',
  intro:
    '作成者が公開を許可したアプリです。どれも実際に動作しているため、カードをクリックするとそのまま開けます。最近よく使われている順に表示しています。',
  counted: (total) => `${total}件のlambda`,
  failed: 'ショーケースを読み込めませんでした。',
  loadingMore: 'さらに読み込み中…',
  showMore: 'もっと見る',
  nothingTitle: 'ショーケースにはまだ何もありません',
  nothing: (tab) => (
    <>
      共有したいアプリができましたか？アプリのエディターを開き、{tab('ショーケース')}からタイトル、簡単な説明、スクリーンショットを追加してください。公開されている間、ここに表示されます。
    </>
  ),
  buildOne: 'アプリを作る',
  yoursTitle: '自分のアプリも掲載しませんか？',
  yours: (tab) => (
    <>
      アプリのエディターを開いて{tab('ショーケース')}に進むか、エージェントに掲載を依頼してください。掲載できるのは編集用キーを持つ人だけで、いつでも取り下げることができます。
    </>
  ),
  buildSomething: 'アプリを作成する',
};

export const card: KitMessages['card'] = {
  noPicture: '画像はまだありません',
  title: 'タイトル',
  description: 'アプリの機能についての短い説明です。',
  opens: (title, address) => `${title}：${address}を新しいタブで開きます`,
};

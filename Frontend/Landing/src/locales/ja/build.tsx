import type { Messages } from '../en';

export const build: Messages['build'] = {
  title: 'AIでアプリを作る',
  intro:
    '必要なものをビルドエージェントに伝えてください。アプリを作成してここで公開し、一覧に保存するので、いつでも質問や更新の依頼ができます。',
  other: (ship, create) => (
    <>
      {ship('ご自身のエージェントを接続')}したり、{create('自分でコードを書く')}こともできます。
    </>
  ),
  profiles: {
    enterprise: {
      intro:
        'チームに必要なものを言葉で伝えてください。エージェントがアプリを作ってここで公開し、一覧に残すので、いつでも質問したり変更を頼んだりできます。',
    },
  },
};

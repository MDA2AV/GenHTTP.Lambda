import type { Messages } from '../en/site';

export const create: Messages['create'] = {
  title: 'lambdaを作成',
  whatTitle: 'はじめ方を選ぶ',
  whatText:
    'カスタマイズできる動作中のテンプレートから始めるか、空のlambdaから始められます。',
  seeIt: 'ライブデモ',
  startFrom: 'このテンプレートを使う',
  starters: {
    'demo-crud': {
      title: 'リストと記録',
      description: 'タスク、メモ、在庫などの項目を訪問者が追加・編集・チェックできるデータベース連携アプリです。',
    },
    'demo-registration': {
      title: 'ユーザー登録とログイン',
      description: 'アカウント登録、サインイン、サインイン済みのユーザーだけが閲覧できる保護されたページを備えています。',
    },
    'demo-game': {
      title: 'マルチプレイヤーゲーム',
      description: 'プレイヤー間でリアルタイムに状態を共有しながら、ブラウザー上で同時に遊べるマルチプレイヤーゲームです。',
    },
    'demo-files': {
      title: 'ファイルと画像の共有',
      description: '画像やドキュメントをワークスペースにアップロードし、訪問者と共有できます。',
    },
    'demo-live': {
      title: 'リアルタイム更新',
      description: '投票、スコア、ダッシュボードなど、データの変化にあわせてリアルタイムに自動更新されるページです。',
    },
    empty: {
      title: '空のlambda',
      description: '空のプロジェクトから始めて、思いどおりのものをゼロから作れます。',
    },
  },

  addressTitle: 'アドレスを選ぶ',
  fromDemo: (title) => <>{title}：このデモの編集可能なコピーからlambdaを始めます。</>,
  fromNothing: '空のlambdaから始めて、自由にコードを書けます。',
  pickAgain: '別のテンプレートを選ぶ',
  publicKey: '公開キー',
  free: (key) => `「${key}」は利用できます。`,
  keyHint: '英小文字、数字、ハイフンで3文字以上にしてください。空欄にすると自動生成されます。',
  accept: '利用規約に同意します',
  fullTerms: '利用規約の全文を読む',
  back: '戻る',
  creating: '作成中…',
  submit: 'lambdaを作成',
  keepLink: '次のページに編集用リンクが表示されます。エディターに戻る唯一の方法なので、安全な場所に保管してください。',
  failed: 'lambdaを作成できませんでした。',
  termsShort:
    'lambdaは共有インフラ上で動作します。lambdaを作成することで、マルウェア、フィッシングページ、暗号資産マイナー、他システムへの攻撃・スキャン・妨害を行うものをホストしないこと、および利用権のないコンテンツを公開しないことに同意したものとみなされます。編集用リンクを持つ人は誰でもlambdaを編集できるため、パスワードと同じように扱ってください。サンドボックスのlambdaは利用されている間オンラインに保たれますが、1か月間使われないアプリはオフラインになり、その2か月後に削除されます。ホストされたアプリはいつでも削除される場合があります。',
};

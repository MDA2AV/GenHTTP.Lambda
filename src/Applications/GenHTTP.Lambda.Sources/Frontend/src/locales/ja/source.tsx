import type { SourceMessages } from '../en/source';

/**
 * 公開されたソースコードのページ（/source とその下の各プロジェクト）の日本語テキスト。
 *
 * 日本語の文は単語の間にスペースを入れないため、JSX のテキストは途中で改行せず、
 * 改行するのは {…} の直前か直後だけにしています。
 */
export const source: SourceMessages = {
  shell: {
    section: 'オープンソース',
    home: (platform) => `${platform}、ホームページ`,
  },

  lambda: {
    label: 'lambdaとは？',
    text: (platform) =>
      `「${platform}」上でホストされているWebアプリです。作りたいものを伝えるだけで、AIエージェントがC#でコードを作成し、完全なバージョン履歴とともに数分で専用URLに公開されます。`,
    build: '自分で作成する',
  },

  catalog: {
    eyebrow: 'オープンソース',
    title: 'オープンソースのアプリを探す',
    intro:
      '作成者がソースコードを公開しているアプリです。バージョン履歴やドキュメント、テストもあわせて確認できます。コードをオンラインで閲覧したり、単体の.NETプロジェクトとしてダウンロードしたりできます。',
    searchLabel: 'プロジェクトを検索',
    searchPlaceholder: '名前や説明で検索',
    orderLabel: '並び替え',
    orders: {
      stars: 'スターが多い順',
      updated: '最近更新された順',
      published: '新しく公開された順',
    },
    counted: (total) => `${total}件のプロジェクト`,
    failed: 'プロジェクトを読み込めませんでした。',
    loadingMore: 'さらに読み込み中…',
    showMore: 'もっと見る',
    nothingTitle: '公開されたプロジェクトはまだありません',
    nothing: (tab) => (
      <>
        他の人の参考になりそうなアプリを作りましたか？アプリのエディターを開き、{tab('オープンソース')}
        でライセンスを選ぶと、コードをここに公開できます。
      </>
    ),
    noMatchTitle: '一致するプロジェクトがありません',
    noMatch: (query) => `「${query}」に一致する公開プロジェクトはありません。`,
    clear: 'すべてのプロジェクトを表示',
    yoursTitle: '自分のプロジェクトを公開する',
    yours: (tab) => (
      <>
        アプリのエディターを開いて{tab('オープンソース')}
        に進むか、エージェントに公開を依頼してください。選んだライセンスで公開できるのは編集用キーを持つ人だけで、アプリのデータ（記録、ファイル、シークレット）が含まれることはありません。
      </>
    ),
    build: 'アプリを作成する',
    online: 'オンライン',
    offline: 'オフライン',
    changed: (ago) => `${ago}に更新`,
    stars: (count) => `スター${count}個`,
  },

  project: {
    loading: 'ソースコードを読み込み中…',
    failed: 'ソースコードを読み込めませんでした。',
    missingTitle: '公開されているソースコードが見つかりません',
    missing: '所有者が公開を停止したか、このアドレスにlambdaが存在しない可能性があります。',
    all: 'すべてのプロジェクト',
    by: (name) => `作者：${name}`,
    versions: (count) => `${count}個のバージョン`,
    onlineAt: (address) => <>オンライン：{address}</>,
    offline: '現在オフライン',
    openApp: 'アプリを開く',
    opens: (address) => `${address}を新しいタブで開きます`,
    published: (ago) => `${ago}に公開`,
    changed: (ago) => `${ago}に更新`,
    picture: (name) => `${name}のスクリーンショット`,
    tabsLabel: 'プロジェクトのセクション',
    tabs: {
      code: 'コード',
      docs: 'ドキュメント',
      tests: 'テスト',
      changes: '変更履歴',
    },
  },

  versions: {
    label: 'バージョン',
    choose: 'バージョンを切り替え',
    newest: '最新',
    online: 'オンライン',
    older: (version, ago, newest) =>
      `${ago}に保存されたバージョン${version}を表示しています。最新はバージョン${newest}です。`,
    toNewest: '最新を表示',
    noChange: '変更メモなし',
  },

  star: {
    star: 'スター',
    add: 'このプロジェクトにスターを付ける',
    remove: 'スターを外す',
    count: (count) => `スター${count}個`,
    failed: 'スターを更新できませんでした。',
  },
  clone: {
    button: 'コード',
    title: 'Gitでクローン',
    what: (oldest, newest) =>
      oldest === newest
        ? `mainブランチの現在のバージョン（タグv${newest}）が含まれます。`
        : `v${oldest}からv${newest}までのタグが付いた全バージョンがmainに含まれており、mainが最新です。`,
    readOnly:
      '読み取り専用のリポジトリです。これをベースに構築するには、自分のlambdaを作成してファイルをコピーしてください（リポジトリ内のAGENTS.mdとライセンスをご確認ください）。',
  },

  download: {
    title: (version) => `バージョン${version}をダウンロード`,
    what:
      'Dockerfile、ドキュメント、テスト、ライセンスを含む独立した.NET 10プロジェクトです。アプリのデータ（記録、保存されたファイル、シークレット）は含まれません。',
    zip: 'ZIPをダウンロード',
    preparing: 'ダウンロードを準備中…',
    slow: 'バージョンの初回ダウンロード時はその場でパッケージを作成するため、少し時間がかかる場合があります。',
    failed: 'プロジェクトのダウンロードを準備できませんでした。もう一度お試しください。',
    run: 'ローカルで実行',
    local: '.NET 10 SDKで：',
    container: 'またはDockerで：',
    agent: 'または、お使いのコーディングエージェントでフォルダーを開き、ライセンスに従って開発を進めることもできます。',
    copy: 'コピー',
    copied: 'コピーしました',
  },

  tree: {
    label: 'ファイル',
    files: (count) => `ファイル${count}個`,
    packing: 'バージョンのファイルを読み込み中…',
    packingSlow: 'バージョンを初めて開く際はその場でパッケージ化されるため、大きなプロジェクトでは少し時間がかかる場合があります。',
    failed: 'このバージョンのファイルを読み込めませんでした。',
    legend: 'ファイルの種類',
    kinds: {
      code: 'lambdaのC#コードと関連ソースファイル',
      resource: '配信されるリソースとマイグレーション：ページ、スクリプト、スタイル、画像、データベースマイグレーション',
      docs: 'プロダクトの概要と設計方針',
      tests: 'テストのドキュメントとスクリプト',
      platform: 'スタンドアロン実行用のローカルプラットフォームシム',
      project: 'ホストのエントリポイント、プロジェクトファイル、Dockerfile、ライセンス',
    },
    short: {
      code: 'コード',
      resource: 'リソース',
      docs: 'ドキュメント',
      tests: 'テスト',
      platform: 'プラットフォーム',
      project: 'プロジェクト',
    },
  },

  file: {
    loading: '読み込み中…',
    failed: 'このファイルを読み込めませんでした。',
    missing: (path) => `このバージョンに${path}は存在しません。`,
    binary: 'バイナリファイルは表示できません。',
    tooLarge: 'ファイルサイズが大きすぎるため、ここでは表示できません。',
    download: 'ダウンロード',
    raw: '元のファイル',
    rawTitle: 'Rawファイルを開く',
    copy: 'コピー',
    copied: 'コピーしました',
    lines: (count) => `${count}行`,
    plain: 'ファイルが大きいため、シンタックスハイライトを無効にしています。',
    line: (line) => `${line}行目`,
  },

  docs: {
    pages: 'ページ',
    product: '概要',
    decisions: '設計判断',
    loading: '読み込み中…',
    failed: 'このページを読み込めませんでした。',
    noneTitle: 'このバージョンにはドキュメントがありません',
    none: 'ドキュメントはdocs/に保存され、アプリの機能、対象ユーザー、主な設計方針を説明します。',
  },

  tests: {
    files: 'スクリプトとデータ',
    noneTitle: 'このバージョンにはテストに関する記載がありません',
    none: 'テスト手順はtests/README.mdに記載され、テストスクリプトと同じ場所に置かれます。',
  },

  changes: {
    title: 'バージョン履歴',
    intro: '保存されたバージョンは変更されません。各項目には、そのバージョンでの変更内容が記載されています。',
    agent: 'エージェントが作成',
    online: 'オンライン',
    browse: 'コードを閲覧',
    noChange: 'メモなし',
  },
};

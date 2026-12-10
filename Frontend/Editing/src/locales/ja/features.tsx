import type { EditorMessages } from '../en';

export const features: EditorMessages['features'] = {
  hint:
    '下書きを使うと、他の人に見られる前に、専用のプレビューリンクとテスト用データで変更を試せます。下書きを公開するまで、訪問者には公開中のアプリがそのまま表示されます。',
  newFeature: '新しい下書き',
  full: (limit) => `下書きの上限（${limit}件）に達しています。先にいずれかを公開するか、破棄してください。`,
  emptyTitle: '下書きはありません',
  emptyText:
    '下書きでは、公開する前に変更を安全にプレビューできます。エージェントが確認用の変更を用意すると、ここに表示されます。',
  start: '下書きを作る',
  askAgentNew: 'エージェントに変更を依頼',
  noChange: '変更の説明はまだありません',
  behindTitle: 'この下書きの作成後に、アプリが変更されています',
  behind: () => '古くなっている',
  branchTitle: 'この下書きのGitブランチ',
  previewOnline: 'プレビューは動作中',
  previewOutdated: 'プレビューが古くなっています',
  previewOffline: 'プレビューはオフライン',
  changed: '最終更新',
  openPreview: '試す',
  openPreviewTitle: 'プレビューを新しいタブで開く',
  count: (open, limit) => `作業中の下書き：${open}／${limit}個`,
  loading: '下書きを読み込み中…',
  readFailed: 'この下書きを読み込めませんでした。',

  newTitle: '下書きを作る',
  newText:
    'テスト用データ付きのプレビュー用コピーを作成します。公開中のアプリを使う訪問者に影響を与えずに、自由に試せます。',
  newTextFiles:
    '未保存の編集内容はこの下書きに保存されるため、公開する前にプレビューで確認できます。',
  name: '名前',
  namePlaceholder: 'ランキング',
  wanted: '何をするものですか？',
  wantedPlaceholder: '任意。上位10件のスコアを保存し、ゲーム終了ごとに表示する。',
  olderBase: (newest) =>
    `古いバージョンから作成するため、この下書きは最初から古くなっています。公開するには、バージョン${newest}までの変更を取り込む必要があります。`,
  create: '下書きを作成',
  createFailed: '下書きを作成できませんでした。',
  retry: 'もう一度試す',
  madeNotSaved: (name) =>
    `下書き「${name}」を作成しましたが、編集内容をまだ保存できませんでした。もう一度試すか、このダイアログを閉じて「下書き」から開いてください。`,
  created: (name) => `下書き「${name}」を作成しました。`,
  cancel: 'キャンセル',

  featureHint:
    'テスト用データを使ったアプリのプレビュー用コピーです。下書きを公開するまで、実際の訪問者には変更内容が表示されません。',
  askAgent: 'エージェントに依頼',
  askCatchUp: 'エージェントに下書きを更新してもらう',
  catchUp: 'この下書きの変更を残したまま、公開中の最新バージョンの変更を取り込んで更新してください。',
  editCode: 'コードを編集',
  deployPreview: 'プレビューを開始',
  updatePreview: 'プレビューを更新',
  previewDeployed: 'プレビューが稼働中です。',
  previewFailed: 'プレビューを開始できませんでした。',
  previewStopped: 'プレビューを停止しました。',
  previewRejected: 'プレビューは更新されませんでした',
  previewNotCompiling: 'コードをコンパイルできないため、プレビューには前回コンパイルできたバージョンが表示されたままです。',
  started: '作成',
  changes: () => '変更されたファイル',
  noChanges: () => 'まだ変更はありません。',
  editNotes: '名前とメモ',
  what: '何を変更しますか？',
  whatPlaceholder: '上位10件のスコアを表示するランキングを追加',
  missed: () => 'この下書きを作成してからアプリに加えられた変更',
  missedNothing: 'ファイルの変更はありません。',

  behindText: (_base, newest) =>
    `この下書きを作成したあとにバージョン${newest}が保存されました。今この下書きを公開するとその変更が上書きされてしまうため、先に最新の状態にしてください（エージェントに任せることもできます）。`,
  moveBase: '最新の状態にする',
  close: '閉じる',
  mergeTitle: (name) => `「${name}」を公開する`,
  mergeTitleShort: '新しいバージョンとして保存して公開する',
  leaks: (path, files) =>
    `${files}が公開中のアプリを指す${path}へ直接リンクしています。プレビューでは、これらのリンクからテスト用データではなく公開中のアプリの実際のデータが読み書きされてしまいます。エージェントに相対パス（「api/items」など）を使うよう依頼してください。`,
  mergeButton: '公開する',
  saveFirst: '先に変更を保存してください。プレビューにも公開にも、保存されたファイルが使われます。',
  mergeAndDeploy: () => '公開する',
  mergeText: (version) =>
    `この下書きをバージョン${version}として保存し、公開します。公開中のアプリのデータはそのまま残ります。`,
  deployTooNote: (active) => `バージョン${active}はバージョン履歴に残ります。`,
  deployTooOffline: 'アプリは現在オフラインです。この操作で公開されます。',
  notCompiling: 'コードをコンパイルできないため、公開されませんでした。先に下書きのエラーを修正してください。',
  mergeFailed: 'この下書きを公開できませんでした。',
  merged: (version) => `バージョン${version}として保存しました。`,
  mergedOnline: (version) => `バージョン${version}を公開しました。`,

  notesTitle: '名前とメモ',
  save: '保存',
  saveFailed: '変更を保存できませんでした。',

  baseTitle: '下書きを最新の状態にしますか？',
  baseText: () =>
    '公開する前に、下書きには最新バージョンのすべての変更が含まれている必要があります。ご自身またはエージェントがすでにそれらの変更を取り込んでいる場合のみ、最新の状態にしてください。',
  moveTo: () => '最新の状態にする',
  baseWarning: 'この点は自動で確認されません。新しい変更がこの下書きに含まれていないまま公開すると、それらの変更が上書きされます。',

  deleteTitle: (name) => `「${name}」を削除しますか？`,
  deleteText: 'コード、プレビュー、テスト用データは完全に削除されます。公開中のアプリや保存済みのバージョンには影響しません。',
  keep: '下書きを残す',
  deleteForGood: '完全に削除',
  deleteFailed: '下書きを破棄できませんでした。',
  deleted: (name) => `下書き「${name}」を破棄しました。`,

  all: 'すべての下書き',
  actions: '下書きの操作',
  download: 'ZIPをダウンロード',
  stopPreview: 'プレビューを停止',
  delete: '下書きを破棄',
  viewsLabel: '下書きのセクション',
  views: {
    overview: '下書き',
    docs: 'ドキュメント',
    code: 'コード',
    tests: 'テスト',
    data: 'テスト用データ',
    logs: 'ログ',
  },
  missingTitle: 'この下書きは存在しません',
  missingText: '公開済みか、破棄された可能性があります。公開された変更はバージョン履歴で確認できます。',
  profiles: {
    enterprise: {
      namePlaceholder: '承認ステップ',
      wantedPlaceholder: '任意。各申請を確定する前にチームリーダーが承認できるようにする。',
      whatPlaceholder: 'チームリーダーによる承認ステップを追加',
    },
  },
};

import type { EditorMessages } from '../en';

export const code: EditorMessages['code'] = {
  title: 'コード',
  version: (version) => `バージョン${version}`,
  edited: '（編集中）',
  loadFailed: 'このバージョンを読み込めませんでした。',
  compiles: '正常にコンパイルできます。',
  notYet: 'まだコンパイルできません。',
  checkFailed: 'コードを確認できませんでした。',
  saved: (version) => `バージョン${version}として保存しました。`,
  featureSaved: '下書きに保存しました。',
  featureLoadFailed: 'この下書きを読み込めませんでした。',
  previewOnline: '保存しました。プレビューを更新しました。',
  previewRefused: '保存しましたが、コードがまだコンパイルできません。プレビューには最後にコンパイルできたバージョンが引き続き表示されます。下のコンパイラー出力を確認してください。',
  isOnline: (version) => `バージョン${version}がオンラインになりました。`,
  notOnline: 'デプロイできませんでした。下のコンパイラー出力を確認してください。',
  failed: '問題が発生しました。',
  unchanged: '前回の保存から変更はありません。',
  demo: '読み取り専用のデモです。変更するには、自分用のコピーを作成してください。',
  hint: (b) => (
    <>
      このバージョンのファイルです。{b('コード')}にはC#ファイル（どのフォルダーにあってもコンパイルされます）と、ドキュメントやテスト、フロントエンドのソースなどコンパイルや配信はされずにバージョンと一緒に保存される補助ファイルが入ります。{b('リソース')}には配信されるファイルやマイグレーション（HTML、スクリプト、スタイル、画像、SQLマイグレーション）が入ります。保存すると公開中のバージョンには影響せず新しいバージョンが作成されます。変更を先に試す場合は下書きをご利用ください。Ctrl-Sで保存、F12で定義へ移動できます。
    </>
  ),
  hintFeature: (b) => (
    <>
      この下書きのファイルです。{b('コード')}（どのフォルダーにあってもコンパイルされるC#ファイルと、保存されるドキュメントやテスト）と{b('リソース')}（配信されるファイルやマイグレーション）が含まれます。保存すると下書きとプレビューリンクが更新され、公開中のサイトへの訪問者には影響しません。
    </>
  ),
  inFeature: (name) => `下書き「${name}」`,
  changedElsewhere:
    'この下書きは開いたあとに別の場所（エージェントなど）で更新されました。変更を上書きしないよう、保存する前に最新の内容を再読み込みしてください。',
  readAgain: '保存内容を再読み込み',
  newer: (version) => `現在開いているものより新しいバージョン${version}があります。`,
  check: 'チェック',
  save: '保存',
  deploy: 'デプロイ',
  deployPreviewTitle: '保存して下書きのプレビューを更新',
  binary: (size) => `バイナリファイルはここでは編集できません（${size}）。`,
  saveAndDeploy: '保存してデプロイ',
  saveVersion: '新しいバージョンを保存',
  fromOlder: (version, newest) =>
    `現在バージョン${version}を編集中ですが、より新しいバージョン${newest}があります。保存すると、バージョン${version}以降の変更を含まない新しい最新バージョンが作成されます。`,
  featureInstead: (start) => (
    <>
      先に動作を試したい場合は、{start('代わりに下書きとして保存')}すると、公開前に専用のプレビューリンクで確認できます。
    </>
  ),
  cancel: 'キャンセル',
  what: '変更内容（任意。バージョン履歴に表示されます）',
  placeholder: 'お問い合わせフォームを追加',
  goToDefinition: '定義へ移動',
  versionLabel: 'バージョン',
  shown: (version, online, newest) =>
    `バージョン${version}${online ? '、オンライン' : newest ? '、最新' : ''}`,
  optionOnline: '（オンライン）',
  switchUnsaved: '未保存の変更があります。このままバージョンを切り替えますか？',
  noVersion: 'まだバージョンがありません。',
  label: 'ファイル',
  codeGroup: 'コード',
  codeWhy: '一般には配信されません。.csファイルはすべてコンパイルされ、それ以外のファイルはバージョンと一緒に保存されます。',
  resources: 'リソース',
  resourcesPublic: '公開：このバージョンがResources経由で配信します。',
  resourcesPrivate: 'このバージョンに含まれますが、直接は配信されません。',
  noResources: 'このバージョンにリソースはありません。',
  count: (files) => (files === 1 ? '1個のファイル' : `${files}個のファイル`),
  groupUsage: (files, size) => `${files}、${size}`,
  usage: (used, of) => `このバージョンの上限${of}のうち${used}を使用中（コードとリソースの合計）。`,
  scope: (database, workspace, secrets) => (
    <>実行時のデータ（{database('データベース')}、{workspace('ワークスペース')}、{secrets('シークレット')}）はすべてのバージョンで共有されます。</>
  ),
  download: 'ダウンロード',
  newIn: (group) => `${group}に新しいファイル`,
  uploadIn: (group) => `${group}にアップロード`,
  pick: 'ファイルを選択すると、表示や編集ができます。',
};

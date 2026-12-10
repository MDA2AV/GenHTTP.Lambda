import type { EditorMessages } from '../en';

export const versions: EditorMessages['versions'] = {
  hint: (limit) =>
    `各バージョンは、コードとリソース、さらに依頼内容と変更点を記録した不変のスナップショットです。任意の2つのバージョンを比較したり、いつでもロールバックしたりできます。バージョンが${limit}個を超えると古いものから自動的に削除されますが、現在オンラインのバージョンは削除されません。`,
  none: 'まだバージョンはありません。',
  noDescription: '説明なし',
  online: 'オンライン',
  putOnline: 'このバージョンをデプロイ',
  rollBackTitle: 'この以前のバージョンを復元',
  deploy: 'デプロイ',
  rollBack: 'ロールバック',
  readFailed: 'このバージョンを読み込めませんでした。',
  comparing: '比較中…',
  unchanged: '前のバージョンとの違いはありません。',
  first: '初期バージョンです。',
  status: { added: '追加', removed: '削除', changed: '変更', same: '変更なし' },
  groups: {
    code: 'コード',
    resources: 'リソース',
  },
  files: 'ファイルを閲覧',
  docs: 'ドキュメントを読む',
  feature: 'ここから下書きを作成',
  featureTitle: '公開中の環境に影響を与えずに、このバージョンのコピーで変更をテストします',
  binary: 'バイナリファイルは行単位で比較できません。',
  tooLarge: 'ファイルが大きすぎるため、行単位で比較できません。',
};

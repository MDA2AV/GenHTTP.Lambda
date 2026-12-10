import type { EditorMessages } from '../en';

export const clone: EditorMessages['clone'] = {
  button: 'クローン',
  title: 'Gitでクローンする',
  intro:
    '普段お使いのエディターやコーディングエージェントで、このlambdaをローカルで開発できます。mainへの各コミットがバージョンになり、各ブランチが下書きになります。',
  keyWarning: 'このURLには編集用キーが含まれています。URLを知っている人は誰でもアプリを変更できるため、外部に共有しないでください。',
  draft: (branch) => <>この下書きはブランチ{branch}に対応しています。</>,
  pushing: 'プッシュするとき',
  toMain: (deploy) => <>mainにプッシュすると新しいバージョンが保存されますが、デプロイはされません。{deploy}を付けると、すぐに公開されます。</>,
  toBranch: 'ブランチをプッシュすると、専用のプレビューURLを持つ下書きが作成または更新されます。',
  agents: (file) => <>エージェント向けの手順は、リポジトリ内の{file}を参照してください。</>,
  readOnly: 'デモは読み取り専用です。クローンしてローカルで確認するか、自分用のコピーを作成して変更できます。',
  copy: 'コピー',
  copied: 'コピーしました',
};

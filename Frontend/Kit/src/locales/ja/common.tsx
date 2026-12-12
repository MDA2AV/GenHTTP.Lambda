import type { KitMessages } from '../en';

export const shell: KitMessages['shell'] = {
  main: 'ホーム',
  build: 'アプリ作成',
  ship: '公開する',
  showcase: 'ショーケース',
  admin: '管理',
  source: 'ソースコード',
  sourceOnGitHub: 'GitHubのGenHTTP Lambda',
  communityOnDiscord: 'DiscordのGenHTTP Lambda',
  lightMode: 'ライトモードに切り替え',
  darkMode: 'ダークモードに切り替え',
  openMenu: 'メニューを開く',
  closeMenu: 'メニューを閉じる',
  language: '言語',
  terms: '利用規約',
  privacy: 'プライバシーポリシー',
  imprint: '運営者情報',
  writeCode: '自分でコードを書く',
  contact: 'お問い合わせ',
};

export const common: KitMessages['common'] = {
  loading: '読み込み中…',
  loadingEditor: 'エディターを読み込み中…',
  editorFailed: 'エディターを読み込めませんでした',
  pageFailed: 'ページを読み込めませんでした',
  editorFailedWhy: 'このタブを開いている間にサイトが更新された可能性があります。',
  reload: 'ページを再読み込み',
  backToStart: 'ホームに戻る',
  tryAgain: 'もう一度試す',
  copy: 'コピー',
  copied: 'コピーしました',
  copyToClipboard: 'クリップボードにコピー',
  openInNewTab: '新しいタブで開く',
  close: '閉じる',
  operatorCountry: 'ドイツ',
};

export const notFound: KitMessages['notFound'] = {
  title: 'ページが見つかりません',
  heading: 'このページは存在しません',
  text: 'リンクが古くなっているか、リンク先のlambdaが削除された可能性があります。',
};

export const abuse: KitMessages['abuse'] = {
  report: '不正を報告',
  title: 'lambdaを報告する',
  write: '報告を送信',
  subject: '不正利用の報告',
  intro:
    'ここでは誰でもアプリを公開できるため、不正な利用が起きることがあります。フィッシングや攻撃、著作権侵害にあたるページを見つけたらお知らせください。確認のうえ削除します。',
  how: (mailbox, strong, path) => (
    <>
      {mailbox}宛てに、{strong('ページのURL')}（例：{path}）と問題の概要を添えてメールをお送りください。スクリーンショットがあると助かります。報告にアカウントは不要です。
    </>
  ),
  next: (strong, terms) => (
    <>
      {strong('その後の流れ：')}すべての報告を人が直接確認しています。{terms('利用規約')}に違反している場合は、通常1日以内にそのページをオフラインにします。公開者の情報は開示できず、すべてのメッセージに返信することもできませんが、いただいた報告にはすべて目を通しています。
    </>
  ),
  danger:
    '誰かに差し迫った危険がある場合や、犯罪が行われている場合は、警察などの関係機関にもご連絡ください。私たちに対応できるのは、公開されているページの削除のみです。',
};

import type { EditorMessages } from '../en';

export const connectivity: EditorMessages['connectivity'] = {
  hint:
    'サーバー側のC#コードから外部ネットワークに接続できるかどうか（HTTPリクエスト、ソケット、SMTP）を制御します。lambdaはホストを共有しているため、外部接続はプランに含まれるか、運営者の承認によってlambdaごとに有効化されます。',

  included: (tier) => `${tier}に含まれます`,
  includedText: (tier) => `${tier}プランの一部として、外部接続が自動的に有効になっています。`,
  allowed: '許可済み',
  allowedText: (ago) => <>{ago}にサイト運営者によって承認されました。サーバー側のコードから外部サービスに接続できます。</>,
  requested: '承認待ち',
  requestedText: (ago) => (
    <>{ago}に申請しました。サイト運営者がこの申請を承認すると、外部接続を行うコードがコンパイルされるようになります。</>
  ),
  declined: '却下されました',
  declinedText: (ago) => <>{ago}にサイト運営者によって却下されました。アプリに何が必要かをより詳しく記載して、新しく申請できます。</>,
  none: '許可されていません',
  noneText:
    'サーバー側からの外部接続はブロックされており、外部APIの呼び出し、ソケット接続、メール送信を行うコードはコンパイルされません。このlambdaに外部アクセスが必要な場合は、下から申請してください。',
  operatorSaid: '運営者からのメモ',
  purposeSaid: '申請された用途',

  connects: 'コード内で外部接続を行っていますが、このlambdaではまだ許可されていません。承認されるまでコンパイルは失敗します。',
  connectsWaiting: 'コード内で外部接続を行っています。運営者が申請を承認するとコンパイルされるようになります。',

  askTitle: '外部接続を申請',
  askAgainTitle: '再申請する',
  editTitle: '申請内容を編集',
  purpose: 'どのサービスに接続し、どのような目的で使用しますか？',
  purposeHint: '接続先の外部APIやホスト名と、lambdaがそれらを使って何を行うかを記載してください。サイト運営者が審査の際に参照します。',
  purposeExample: 'api.open-meteo.com（トップページに天気予報を取得するため）',
  send: '申請を送信',
  save: '保存',
  cancel: 'キャンセル',
  edit: '用途を編集',
  asked: '申請を送信しました。サイト運営者が確認します。',
  askFailed: '申請を送信できませんでした。',
  withdraw: '申請を取り下げる',
  withdrawn: '申請を取り下げました。',
  giveUp: '外部接続を取り消す',
  givenUp: '外部接続を無効にしました。',
  giveUpTitle: '外部接続を無効にしますか？',
  giveUpText:
    'サーバー側からの外部接続は直ちにブロックされ、外部接続に依存する機能は動作しなくなります。必要になった場合は、あとから再度申請できます。',
  keep: '有効のままにする',
  failed: '問題が発生しました。',

  coversTitle: '対象のAPI',
  covers: ['HttpClientとWebRequest', 'ソケットとWebSocketクライアント', 'メール（SmtpClient）', 'DNSルックアップとping', 'リモートXMLの読み込み'],
  notCovered:
    'ブラウザー側からのリクエストは制限されません。フロントエンドからブラウザー経由で公開APIを直接呼び出せるほか、受信リクエスト、Webhook、WebSocketも通常どおり動作します。CORSに対応した公開APIは、ブラウザー側から呼び出すことを推奨します。',

  refused: '外部接続が必要です',
  refusedText: 'このコードは外部サーバーに接続するため、このlambdaに対する運営者の承認が必要です。',
  openConnectivity: '外部接続を申請',
};

import type { EditorMessages } from '../en';

export const domain: EditorMessages['domain'] = {
  readFailed: 'ドメイン設定を読み込めませんでした。',
  reaching: (domain) => `${domain}へのリクエストがこのlambdaに届くようになりました。`,
  saveFailed: 'ドメインを保存できませんでした。',
  removed: '独自ドメインを削除しました。このlambdaはデフォルトのアドレスで応答するようになりました。',
  removeFailed: 'ドメインを削除できませんでした。',
  hint:
    '現在のプランでは、このlambdaを独自ドメインで公開できます。先にDNSレコードをこのサーバーに向けてから、下にドメインを入力してください。従来のホスティングURLへのリクエストは自動的にリダイレクトされます。',
  loading: '読み込み中…',
  example: 'your-domain.com',
  open: (domain) => `${domain}を開く`,
  label: '独自ドメイン',
  serving: (domain) => <>{domain}で稼働中です。デフォルトのアドレスからは自動的にこちらへリダイレクトされます。</>,
  none: '独自ドメインは未設定です。サブドメイン（shop.example.com）またはルートドメイン（example.com）を入力してください。',
  change: '変更',
  use: 'ドメインを保存',
  remove: '削除',
  confirm: '独自ドメインを削除しますか？',
  keep: 'ドメインを残す',
  confirmText: (domain) => (
    <>
      {domain}へのリクエストは直ちにこのlambdaへ届かなくなり、再びデフォルトのアドレスから直接配信されます。ドメイン管理事業者側のDNSレコードは変更されません。
    </>
  ),
  point: 'ドメインをこのサーバーに向ける',
  check: 'DNSを再確認',
  records:
    'ご利用のドメイン管理事業者で、以下のDNSレコードを追加してください。IPv6が不要な場合は、AAAAレコードを省略できます。',
  www: (www, domain) => (
    <>
      検索エンジンに正規URLを1つだけ登録するため、{www}へのリクエストは{domain}にリダイレクトされます。www用のレコードは任意です。
    </>
  ),
  noTarget:
    'この環境には、公開用のDNS向け先がまだ設定されていません。ドメインをどこに向けるかは、サイト運営者にお問い合わせください。',
  type: 'タイプ',
  name: '名前',
  value: '値',
  pointsHere: (domain) => <>{domain}はこのサーバーを向いています。</>,
  alsoElsewhere: (addresses) =>
    `また、別のサーバーの${addresses}にも名前解決されています。そちらに向かった訪問者は、このlambdaに到達できません。`,
  elsewhere: (addresses) => `現在は${addresses}に名前解決されており、まだこのサーバーと一致していません。`,
  wait: 'DNSの変更が浸透するまで、以前のレコードのTTLを上限として時間がかかる場合があります。',
  cname: '代わりにCNAMEレコードを使う',
  cnameText: (target) => (
    <>
      サブドメインの場合は、CNAMEレコードで{target}に向けることもできます。サーバーのIPアドレスが変わっても自動で追従しますが、次の点にご注意ください。
    </>
  ),
  cnameRoot: (example) => (
    <>
      ドメインのルート（{example}）には標準のApexレコードがあるため、CNAMEレコードを併用できません。代替としてALIAS、ANAME、またはCNAMEフラット化に対応しているDNSプロバイダーもあります。
    </>
  ),
  cnameAlone: 'CNAMEを設定したホスト名には、MX（メール）やTXT（認証）など他のレコードを置けません。',
  cnameLookup: '接続時にクライアント側でDNSルックアップが1回多く発生します。',
  copy: 'コピー',
  copyValue: (value) => `${value}をコピー`,
};

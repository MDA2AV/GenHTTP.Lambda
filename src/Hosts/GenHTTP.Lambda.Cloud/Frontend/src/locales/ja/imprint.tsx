import type { Messages } from '../en';

export const imprint: Messages['imprint'] = {
  title: '運営者情報',
  intro:
    'ドイツ法（§ 5 DDG）に基づく、当サイトの運営者情報です。',
  sections: {
    providerTitle: '運営者',
    contactTitle: 'お問い合わせ',
    contact: (mail, abuse) => (
      <>
        メール：{mail}。不正利用や問題のあるlambdaを報告する場合は、{abuse}までご連絡ください。
      </>
    ),
    editorialTitle: 'コンテンツ責任者',
    editorial:
      '§ 18(2) MStVに基づく当サイトのページの責任者は以下のとおりです（ユーザーがホストするlambdaは各所有者が作成・運営しているため対象外です）：',
    dsaTitle: 'デジタルサービス法（DSA）に基づく連絡窓口',
    dsa: (mail) => (
      <>
        関係当局、欧州委員会、および本サービスをご利用の皆様は、{mail}までドイツ語または英語でお問い合わせいただけます（DSA第11条・第12条）。
      </>
    ),
  },
};

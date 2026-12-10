import type { EditorMessages } from '../en';

export const tabs: EditorMessages['tabs'] = {
  codeName: 'C#ファイル名には英字、数字、ハイフン、アンダースコア、ドットが使えます。英字で始まり、.csで終わる40文字以内の名前にしてください。',
  name: '英数字および「- _ . + @ ( ) [ ] { } $ ~」が使えます。フォルダーはスラッシュで区切り、スペースや末尾のドットは使用できません。',
  taken: 'その最上位の名前は、エクスポートまたはクローンされたプロジェクト用に予約されています。フォルダー内に移動するか、別の名前を指定してください。',
  lambda: '.lambda/フォルダーは現在使用されていません。ドキュメントはdocs/に、テストはtests/に配置してください。',
  assets: '配信するファイルはassets/ではなくリソースに配置します。代わりにリソースへ追加してください。',
  resourceName: '英字、数字、ハイフン、アンダースコア、ドットを使い、フォルダーは6階層まで指定できます。正しいコンテンツタイプで配信されるよう、拡張子も付けてください。',
  exists: 'その名前のファイルはすでに存在します。',
  remove: (name) => `${name}を削除しますか？中身は失われます。`,
  removeFolder: (name, files) => `${name}とその中の${files === 1 ? '1個のファイル' : `${files}個のファイル`}を削除しますか？`,
  there: (name) => `${name}はすでに存在します。`,
  entry: 'エントリーポイント：リクエストを処理するハンドラーを返します',
  errors: 'エラーあり',
  removeFile: (name) => `${name}を削除`,
  removeTitle: '削除',
  codePlaceholder: 'Store.cs、models/Item.cs、docs/notes.md',
  resourcePlaceholder: 'web/index.html',
  upload: 'ファイルをアップロード',
};

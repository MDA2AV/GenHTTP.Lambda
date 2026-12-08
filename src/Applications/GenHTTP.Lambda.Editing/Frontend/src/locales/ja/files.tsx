import type { EditorMessages } from '../en';

export const files: EditorMessages['files'] = {
  version: 'バージョン',
  shown: (version, online, newest) => `バージョン${version}${online ? '（オンライン）' : newest ? '（最新）' : ''}`,
  optionOnline: '（オンライン）',
  count: (files) => `ファイル${files}個`,
  usage: (files, used, of) => `${files}、${used}／${of}`,
  dataPublic: '公開：オンラインのバージョンがWorkspace経由で配信します。',
  dataPrivate: 'このlambda専用の非公開データです。どのバージョンにも含まれません。',
  uploadFailed: (path) => `${path}をアップロードできませんでした。`,
  deleteFolder: (path, held) =>
    held > 0
      ? `${path}と中の${held === 1 ? '1個のファイル' : `${held}個のファイル`}を削除しますか？`
      : `フォルダー${path}を削除しますか？`,
  deleteFile: (path) => `${path}を削除しますか？　削除するとlambdaから読み込めなくなります。`,
  deleteFailed: '項目を削除できませんでした。',
  full: 'ストレージ容量の上限に達しました',
  uploadInto: (folder) => `${folder}にアップロード`,
  upload: 'アップロード',
  reading: '読み込み中…',
  noData: 'まだファイルはありません。lambdaが実行中に書き込んだファイルがここに表示されます。',
  delete: (path) => `${path}を削除`,
  deleteShort: '削除',
  fileFailed: 'ファイルを読み込めませんでした。',
  pick: 'ファイルを選択すると中身を確認できます。',
  tooLarge: (name, size) => (
    <>
      {name}（{size}）は大きすぎるため、ここではプレビューできません。
    </>
  ),
  download: 'ダウンロード',
  readingFile: (name) => `${name}を読み込み中…`,
  missing: (name) => `このバージョンには${name}というファイルがありません。`,
  saved: '最終保存',
  notText: 'バイナリファイルです。中身を確認するにはダウンロードしてください。',
};

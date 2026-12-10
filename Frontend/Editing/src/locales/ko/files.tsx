import type { EditorMessages } from '../en';

export const files: EditorMessages['files'] = {
  version: '버전',
  shown: (version, online, newest) =>
    `버전 ${version}${online ? ', 온라인' : newest ? ', 최신' : ''}`,
  optionOnline: ' (온라인)',
  count: (files) => `파일 ${files}개`,
  usage: (files, used, of) => `${files}, ${of} 중 ${used}`,
  dataPublic: '공개: 온라인 버전이 Workspace로 제공해요.',
  dataPrivate: '이 람다 전용 비공개 파일이며 어떤 버전에도 포함되지 않아요.',
  uploadFailed: (path) => `${path} 파일을 업로드하지 못했어요.`,
  deleteFolder: (path, held) =>
    held > 0
      ? `${path} 폴더와 그 안의 파일 ${held}개를 삭제할까요?`
      : `${path} 폴더를 삭제할까요?`,
  deleteFile: (path) => `${path} 파일을 삭제할까요? 람다가 더 이상 이 파일을 읽을 수 없게 돼요.`,
  deleteFailed: '항목을 삭제하지 못했어요.',
  full: '저장 용량이 가득 찼어요',
  uploadInto: (folder) => `${folder} 폴더에 업로드`,
  upload: '업로드',
  reading: '불러오는 중…',
  noData: '아직 파일이 없어요. 람다가 실행 중에 저장한 파일이 여기에 표시돼요.',
  delete: (path) => `${path} 삭제`,
  deleteShort: '삭제',
  fileFailed: '파일을 읽지 못했어요.',
  pick: '내용을 확인하려면 파일을 선택하세요.',
  tooLarge: (name, size) => (
    <>
      {name} ({size}) 파일은 너무 커서 여기서 미리 볼 수 없어요.
    </>
  ),
  download: '다운로드',
  readingFile: (name) => `${name} 불러오는 중…`,
  missing: (name) => `이 버전에는 ${name} 파일이 없어요.`,
  saved: '저장됨',
  notText: '바이너리 파일이에요. 내용을 확인하려면 다운로드하세요.',
};

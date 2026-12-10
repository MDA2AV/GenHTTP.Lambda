import type { EditorMessages } from '../en';

export const tabs: EditorMessages['tabs'] = {
  codeName: 'C# 파일 이름은 영문자, 숫자, 하이픈, 밑줄, 점만 사용할 수 있으며, 영문자로 시작하고 .cs로 끝나야 하며 최대 40자까지예요.',
  name: '영문자, 숫자 및 - _ . + @ ( ) [ ] { } $ ~만 사용할 수 있어요. 폴더는 슬래시로 구분하고, 공백이나 점으로 끝나는 이름은 사용할 수 없어요.',
  taken: '내보내거나 클론한 프로젝트에서 최상위 이름으로 예약되어 있어요. 폴더 안으로 옮기거나 다른 이름을 선택하세요.',
  lambda: '.lambda/ 폴더는 더 이상 사용하지 않아요. 문서는 docs/에, 테스트는 tests/에 두세요.',
  assets: '제공되는 파일은 assets/가 아니라 리소스에 있어야 해요. 리소스 아래에 추가하세요.',
  resourceName: '영문자, 숫자, 하이픈, 밑줄, 점만 사용할 수 있으며, 폴더는 최대 6단계 깊이까지 가능해요. 올바른 콘텐츠 형식으로 제공되도록 파일 확장자도 포함하세요.',
  exists: '같은 이름의 파일이 이미 있어요.',
  remove: (name) => `${name} 파일을 삭제할까요? 내용도 함께 사라져요.`,
  removeFolder: (name, files) => `${name} 폴더와 그 안의 파일 ${files}개를 삭제할까요?`,
  there: (name) => `${name} 파일이 이미 있어요.`,
  entry: '진입점: 요청을 처리하는 핸들러를 반환해요',
  errors: '오류 있음',
  removeFile: (name) => `${name} 삭제`,
  removeTitle: '삭제',
  codePlaceholder: 'Store.cs, models/Item.cs 또는 docs/notes.md',
  resourcePlaceholder: 'web/index.html',
  upload: '파일 업로드',
};

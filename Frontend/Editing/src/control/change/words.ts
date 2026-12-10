import type { useEditorT } from '../../i18n';

/** The Change section's words, which its parts hand each other. */
export type Words = ReturnType<typeof useEditorT>['change'];

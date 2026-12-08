import type { ReactNode } from 'react';

type Node = ReactNode;

export const showcase = {
  loadFailed: 'Could not load showcase settings.',
  loading: 'Loading…',
  title: 'a title',
  description: 'a description',
  picture: 'a screenshot',
  updated: 'Showcase listing updated.',
  listed: 'Now listed in the showcase.',
  waiting: 'Saved. Your app will appear in the showcase once it’s online.',
  saveFailed: 'Could not save showcase listing.',
  removed: 'Removed from the showcase.',
  removeFailed: 'Could not remove from the showcase.',
  wrongType: 'Please choose a PNG, JPEG, GIF, or WebP image.',
  tooLarge: (size: string, limit: string) => `Image is ${size}; maximum allowed size is ${limit}.`,
  unreadable: 'Could not read that file.',
  hint:
    'The showcase highlights live apps shared by their creators, sorted by recent activity. Only someone with the editor key can list or remove an app, and it appears only while online.',
  open: 'Open showcase',
  switch: 'Feature this app in the showcase',
  listedNow: 'Live in the showcase. Anyone browsing can open your app.',
  notListed: 'Saved, but hidden while the app is offline. It will reappear automatically once online.',
  off: 'Hidden. Your app won’t appear in the showcase until you turn this on and save.',
  offline: 'Your app is currently offline, so the listing will appear once you put it online.',
  titleLabel: 'Title',
  titlePlaceholder: 'Pub quiz scoreboard',
  descriptionLabel: 'Description',
  descriptionPlaceholder:
    'Teams submit answers from their phones, the host scores each round, and the leaderboard updates live.',
  save: 'Save changes',
  add: 'Add to showcase',
  takeOff: 'Remove from showcase',
  needs: (missing: string[]) =>
    `Please add ${missing.length > 1 ? `${missing.slice(0, -1).join(', ')} and ${missing[missing.length - 1]}` : missing[0]}.`,
  tooLong: 'One or more fields exceed the length limit.',
  allSaved: 'All changes saved.',
  preview: 'Preview',
  card: (address: Node) => <>Preview of your showcase card. Clicking it opens {address}.</>,
  confirm: 'Remove from the showcase?',
  keep: 'Keep listed',
  confirmText: 'The showcase title, description, and image will be deleted. Your app itself won’t be affected.',
  pictureLabel: 'Image',
  formats: (limit: string) => `PNG, JPEG, GIF, or WebP, up to ${limit}`,
  notSaved: 'unsaved',
  replace: 'Drop a new image here to replace it.',
  drop: 'Drop an image here.',
  advice: 'A screenshot or short GIF works best at a 16:10 aspect ratio.',
  another: 'Choose another',
  choose: 'Choose file',
  keepSaved: 'Keep current image',
  clear: 'Clear',

  /**
   * The examples in the title and the description on an installation an
   * organization runs for its people (its operator chose "enterprise"): a
   * tool colleagues use rather than a pub quiz.
   */
  profiles: {
    enterprise: {
      titlePlaceholder: 'Meeting room booking',
      descriptionPlaceholder: 'Colleagues book meeting rooms by time slot and see at a glance what’s available today.',
    },
  },
};

// Every link on the /links page. Edit this list to add, remove or reorder rows.
// Public profile URLs only. No email or phone number belongs in this repo.
export type LinkRow = {label: string; href: string; isExternal?: boolean; isPrimary?: boolean};
export type LinkGroup = {title: string; rows: LinkRow[]};

export const NAME_LATIN = 'Souhayl Guenichi';
export const NAME_ARABIC = 'سهيل ڨنيشي';
export const TAGLINE = 'Creator and engineer. A new Day every day, plus what I build with Claude Code.';

export const groups: LinkGroup[] = [
  {
    title: 'Follow',
    rows: [
      {label: 'Instagram · @souubaaa', href: 'https://www.instagram.com/souubaaa/', isExternal: true, isPrimary: true},
      {label: 'Threads · @souubaaa', href: 'https://www.threads.com/@souubaaa', isExternal: true},
    ],
  },
  {
    title: 'Work',
    rows: [
      {label: 'Souba Builds · portfolio', href: '/'},
      {label: 'Instagram · @souba.builds', href: 'https://www.instagram.com/souba.builds/', isExternal: true},
      {label: 'Video editing and UGC', href: 'https://souedits.vercel.app', isExternal: true},
      {label: 'GitHub · public repo', href: 'https://github.com/souhayl1g/souba-builds', isExternal: true},
    ],
  },
];

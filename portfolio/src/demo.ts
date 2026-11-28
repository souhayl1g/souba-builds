// Browser copy of execution/comment-to-dm/preview.mjs. Same fixture, same rule, no network.
export type DemoComment = {id: string; reel: string; text: string};
export type DemoRow = DemoComment & {row: number; outcome: 'Draft' | 'Duplicate' | 'Skip keyword' | 'Skip reel'; detail: string};

export const ENABLED_REEL = 'demo-reel';
export const RESOURCE = 'resources/FLOW.md';

export const FIXTURE: DemoComment[] = [
  {id: 'example-01', reel: 'demo-reel', text: ' flow '},
  {id: 'example-01', reel: 'demo-reel', text: ' flow '},
  {id: 'example-02', reel: 'demo-reel', text: 'workflow'},
  {id: 'example-03', reel: 'another-reel', text: 'FLOW'},
];

export function runRule(keyword: string, comments: DemoComment[] = FIXTURE): DemoRow[] {
  const expected = keyword.trim().toUpperCase();
  const anyComment = expected === '*';
  const drafted = new Set<string>();
  return comments.map((c, i) => {
    const base = {...c, row: i + 1};
    if (c.reel !== ENABLED_REEL) return {...base, outcome: 'Skip reel', detail: 'This Reel is not enabled'};
    if (!anyComment && c.text.trim().toUpperCase() !== expected)
      return {...base, outcome: 'Skip keyword', detail: `Does not equal "${expected || '(empty)'}"`};
    if (drafted.has(c.id)) return {...base, outcome: 'Duplicate', detail: 'Draft already prepared'};
    drafted.add(c.id);
    return {...base, outcome: 'Draft', detail: `Here is your guide: ${RESOURCE}`};
  });
}

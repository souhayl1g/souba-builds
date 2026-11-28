# Souba Builds

Apps, automations and AI agents built with [Claude Code](https://claude.com/claude-code), taught in Tunisian Darija on Instagram [@souba.builds](https://www.instagram.com/souba.builds/).

| Folder | What's inside |
| --- | --- |
| `directives/` | Step-by-step procedures (what to do, which script, expected output) |
| `execution/` | Deterministic scripts with fictional fixtures; nothing is sent anywhere |
| `resources/` | Guides that go with the Reels |
| `portfolio/` | The portfolio site (React 19 + Meta Astryx), with a browser version of the demo |
| `CLAUDE.md` / `AGENTS.md` | Same instructions for any coding agent |

## Run the comment-to-DM demo (Node 20+)

```sh
node execution/comment-to-dm/preview.mjs
```

```
PREVIEW       example-01 | Here is your guide: resources/FLOW.md
DUPLICATE     example-01 | draft already prepared
SKIP KEYWORD  example-02 | workflow
SKIP REEL     example-03 | another-reel
Drafts prepared: 1. Messages sent: 0.
```

Set `"keyword": "*"` in `execution/comment-to-dm/fixture.json` to answer any comment on the enabled Reel (2 drafts). Details: [`directives/comment-to-dm.md`](directives/comment-to-dm.md), guide: [`resources/FLOW.md`](resources/FLOW.md).

## Run the portfolio

```sh
cd portfolio
npm install
npm run dev
```

The production Instagram bot this demo is based on is not in this repo: it holds account credentials. The case study on the portfolio describes how it works and what's verified (9/9 tests; Meta App Review pending).

**Video editing / UGC:** [souedits.vercel.app](https://souedits.vercel.app)

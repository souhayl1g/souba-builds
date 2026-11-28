# Directive · comment-to-DM rule (local demo)

**Goal.** Decide which Instagram comments should get a reply with a guide, without sending anything.

**Script.** `node execution/comment-to-dm/preview.mjs` (Node 20+, no install).

**Input.** `execution/comment-to-dm/fixture.json`:
- `rule.reel`: the one Reel that is switched on
- `rule.keyword`: a word such as `FLOW`, or `*` for any comment
- `rule.resource`: what the reply points to (`resources/FLOW.md`)
- `comments`: fictional `{id, reel, text}` events

**Expected output.**

| Keyword | Last line |
| --- | --- |
| `FLOW` | `Drafts prepared: 1. Messages sent: 0.` |
| `*` | `Drafts prepared: 2. Messages sent: 0.` |

**Edge cases the script handles.**
- Spaces and letter case are normalized (` flow ` matches `FLOW`).
- The same comment ID twice → `DUPLICATE` (events get retried).
- A near match (`workflow`) is skipped unless the rule is `*`.
- A comment on a Reel that isn't switched on is skipped.

**Going live (not in this repo).** A production version runs as a webhook on Meta's Instagram API: it verifies the signature, only acts on posts the owner allowlists, sends one private reply per comment, and needs Meta App Review before it hears from the public. Duplicate tracking must then be persistent, and failed deliveries must be visible.

**Learned.** Keep the allowlist as the main filter; the keyword is optional.

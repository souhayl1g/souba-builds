import { readFileSync } from "node:fs";

const fixtureFile = new URL("./fixture.json", import.meta.url);
const { rule, comments } = JSON.parse(readFileSync(fixtureFile, "utf8"));
const expectedKeyword = rule.keyword.trim().toUpperCase();
// "*" means any comment on the enabled Reel qualifies (how the live SOUEDITS bot is set up).
const anyComment = expectedKeyword === "*";
const draftedComments = new Set();

for (const comment of comments) {
  if (comment.reel !== rule.reel) {
    console.log(`SKIP REEL     ${comment.id} | ${comment.reel}`);
    continue;
  }
  if (!anyComment && comment.text.trim().toUpperCase() !== expectedKeyword) {
    console.log(`SKIP KEYWORD  ${comment.id} | ${comment.text}`);
    continue;
  }
  if (draftedComments.has(comment.id)) {
    console.log(`DUPLICATE     ${comment.id} | draft already prepared`);
    continue;
  }
  draftedComments.add(comment.id);
  console.log(`PREVIEW       ${comment.id} | Here is your guide: ${rule.resource}`);
}

console.log(`Drafts prepared: ${draftedComments.size}. Messages sent: 0.`);

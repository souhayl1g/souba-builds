# FLOW · From an Instagram comment to a guide

Someone comments a word because they want the resource in your Reel. A fixed rule can route that request. Claude Code helps you write, inspect and test the rule. The published automation, once configured, handles the event.

## Run the teaching example

Open the root of this repo. With Node.js installed, run this command in a terminal.

```sh
node execution/comment-to-dm/preview.mjs
```

The example uses fictional comments and prepares a draft on your computer. It runs offline. For these four inputs, the last line reads `Drafts prepared: 1. Messages sent: 0.`

| Input | Expected result | Reason |
| --- | --- | --- |
| ` flow ` on the enabled demo Reel | Prepare the guide reply | Spaces and letter case are normalized |
| Same comment ID arrives again | Skip the duplicate | An event can be retried |
| `workflow` on that Reel | Skip the keyword | Only the complete word `FLOW` matches this example |
| `FLOW` on another Reel | Skip the Reel | The rule belongs to one post |

## Any comment instead of one word

Set `"keyword": "*"` in `fixture.json` and run it again. Now any comment on the enabled Reel qualifies, so `workflow` also gets a draft. The last line reads `Drafts prepared: 2. Messages sent: 0.` The duplicate and the other Reel are still skipped. Many real accounts use this setup: the Reel you switch on is the filter, and the keyword is optional.

## Try it with Claude Code

> Open `execution/comment-to-dm/fixture.json` and predict the four output lines. Explain which fields decide who gets the guide. Let me make my prediction first. Then run the example. Help me change the keyword to `BRIEF` and update only the input that should qualify and its identical retry. Run it again and explain any difference.

For a solo creator, the guide might be a filming checklist. For an agency it might be a client brief. For a business it might be a product sizing guide. In all three, a production workflow needs a real, working resource URL and a way to see failed deliveries. This sample remembers duplicates for one run. A connected service needs persistent duplicate tracking and its own delivery verification.

**بالتونسي** كي واحد يكتب الكلمة اللي قلت عليها تحت الريل، السيستام يتثبّت من الريل ومن الكلمة. كان الزوز صحيحين، يحضّرلو الردّ. في التمرين هذا تشوف الردّ في الـterminal. الإرسال الحقيقي يصير كي تربط السيستام بالحساب.

For a live Instagram integration, check the current private-reply rules for the account and integration you use. [Meta’s documentation](https://developers.facebook.com/documentation/instagram-platform/private-replies)

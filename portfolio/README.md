# Souba Builds portfolio

React 19 + Vite + Meta Astryx (`@astryxdesign/core`, neutral theme). One page: hero, services, case study, interactive comment-to-DM demo (`src/demo.ts`, same logic as `execution/comment-to-dm/preview.mjs`), course and contact.

```sh
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck + production build in dist/
npx astryx doctor --built .
```

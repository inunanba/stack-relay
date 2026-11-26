# Hook definitions

These files are the project’s hook definitions. They are published as definition files only. This tree does not claim that they loaded or ran in a live Kiro IDE session.

Kiro IDE 1.x reads standalone `.kiro/hooks/*.json` (schema `version: "v1"`, PascalCase triggers; https://kiro.dev/docs/hooks/).

- `card-links.json`: `PostFileSave` on `src/stacks.js` -> `npm run links` (same job as `link-check.kiro.hook`). File triggers fire only for agent edits, not manual editor saves.
- `revision-lab.json`: `PostTaskExecution` -> `npm test && npm run live`. The legacy `revision-check.kiro.hook` is kept for the panel play button in IDE 1.x, which cannot create new Manual hooks.

The revision-target lab starts from a deliberately wrong live adapter: normal tests stay green, while the isolated live test fails (Card 4 vs Card 3). Follow L1 and L2 in the spec. Do not weaken the test or edit the production comparator to turn the lab green.

# Stack Relay

![Stack Relay — a lantern courier carrying linked record cards](assets/stack-relay-logo.svg)

**Keep the proof. Reopen the change.**

A shift handoff should not force the next person to repeat every check—or silently trust a decision made under old instructions. Stack Relay records the route and reasons through a linked-card workflow. When the instructions change, it:

1. carries forward checks that still apply;
2. reopens the first affected decision; and
3. preserves the previous route as immutable history.

The demo uses a fictional exhibit kit and runs entirely in the browser with no external requests.

Try it (no sign-up): <https://inunanba.github.io/stack-relay/>

Demo video: <https://youtu.be/5KXA34K4iiI>

This is the public tree for Kiroween 2026, category Resurrection. Created by inunanba. MIT License.

## See the core behavior in one minute

1. Start a handoff and enter inventory **E-104**.
2. In v1, choose **Blue dot**, confirm Card 4, and save.
3. Open the handoff and choose **Compare with v2**.
4. The inventory check is carried forward, the old sorting choice remains visible as previous history, and **Resume → Card 3** reopens only the revised decision.
5. Choose **Stripes**, confirm Card 5, and save. Open the first record again to verify that the v1 route was not rewritten.

| Evidence from the v1 record | Result under v2 |
|---|---|
| Card 2: inventory E-104 matched | Carried forward |
| Card 3: blue dot on sleeve | Previous record only; reopen Card 3 |
| Card 4: blue insert present | Previous record only |
| Original path 1 → 2 → 3 → 4 → 6 | Preserved as history |

An unclassified revision fails closed to Card 2 instead of guessing a safe reuse point.

## Run locally

Requires Python 3 and a modern browser. From the repository root:

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Open <http://127.0.0.1:8000>. Local storage keeps separate records for this browser and origin.

Run the dependency-free checks with Node.js:

```bash
npm test
npm run links
npm run live
```

- `npm test`: revision comparison and route-flow tests.
- `npm run links`: local file-reference check.
- `npm run live`: isolated live-adapter acceptance tests.

## How the implementation is separated

- `src/stacks.js` defines card editions and the fictional sample record.
- `src/diff.js` determines what can be carried forward and the earliest card to reopen.
- `src/app.js` presents the route, stores append-only browser records, and keeps previous decisions visible.
- `live/` isolates the revision-target adapter used for the Kiro red-to-green exercise.

This separation lets the tests catch a link that technically opens but resumes at the wrong card.

## How Kiro was used

The repository includes the project work at the root `.kiro/`:

- `.kiro/specs/`: requirements, design, and tasks for revision-aware resume behavior.
- `.kiro/steering/`: project constraints and implementation guidance.
- `.kiro/hooks/`: hook definition files for link and test checks (`PostFileSave` / `PostTaskExecution`). These files are published as definitions only. This repository does not claim that the hooks loaded or ran in a live Kiro IDE session.

Recorded in Kiro IDE 1.4.121 on 2026-11-10 at commit `ed20dd24`:

- **L1:** a deliberately wrong live adapter returned Card 4 instead of Card 3. The normal tests were green, while the isolated live test caught the wrong resume target. Kiro changed the adapter to use the comparator target; the expectation and main app stayed unchanged. The rerun passed 3/3 live tests and 8/8 app tests.
- **L2:** Kiro added acceptance coverage for an unknown revision falling back to Card 2 and identical editions reporting no change.

The same local checks can be run without the IDE: `npm test` (8/8), `npm run live` (3/3), and `npm run links`.

## Demo and submission material

- [Devpost draft](docs/DEVPOST_DRAFT.md)
- [112-second demo script](docs/DEMO_SCRIPT_v1.md)
- [Recording shot list](docs/SHOT_LIST.md)

# Stack Relay

- Category: Resurrection
- Try it: https://inunanba.github.io/stack-relay/
- Code: https://github.com/inunanba/stack-relay
- Demo video: https://youtu.be/5KXA34K4iiI

## Inspiration

A handoff often says “checked” without preserving which instructions made that check valid. When the next shift receives revised instructions, it has two bad choices: trust everything or repeat everything. HyperCard showed how a path through linked cards can make a decision legible. Stack Relay applies that idea to revision-aware handoffs.

## What it does

Stack Relay records a route through a fictional exhibit-kit workflow, including the reason saved at each decision.

When the sorting instruction changes from v1 to v2, Stack Relay compares the recorded route with the new card edition:

- the inventory match at Card 2 is carried forward;
- the affected sorting decision reopens at Card 3;
- the old Card 4 result remains visible as previous history; and
- the user follows the revised branch and saves a new record without rewriting v1.

An unclassified revision fails closed to Card 2 instead of guessing which checks are reusable. The app is a static, local browser demo with no external requests.

## How we built it

The project separates the workflow into four small parts:

- card editions and a fictional sample record;
- a revision comparator that returns carried checks and the earliest resume target;
- a browser UI that appends new records in local storage; and
- an isolated live adapter used for the Kiro red-to-green exercise.

This separation matters because a link can work and still open the wrong card. The test suite checks both graph validity and semantic resume behavior. The repository includes a root `.kiro/`, an MIT license, local run instructions, and dependency-free Node checks.

## How we used Kiro

We used Kiro IDE 1.4.121 with specs, steering, tasks, and hooks stored under `.kiro/`.

The key exercise began with an intentional defect: the live adapter returned Card 4 after a sorting-rule revision, even though Card 3 was the first affected decision. The normal app tests stayed green, while the isolated live test failed. Guided by the spec, Kiro changed only the adapter to use the comparator’s resume target. It did not weaken the expectation or rewrite the main app. The rerun passed 3/3 live tests and 8/8 app tests.

Kiro then added acceptance coverage from the task list for two boundaries: an unknown revision falls back to Card 2, and identical editions report no change.

The repository also contains v1 JSON hook definitions for post-save link checking and post-task tests. Those files are published as definitions only. This submission does not claim that the hooks loaded or ran in a live Kiro IDE session.

## Challenges and accomplishments

The central challenge was distinguishing “the link opens” from “the link opens the correct decision under the new instructions.” We made the resume target a testable output rather than a UI assumption.

We also kept the audit story honest: a new record is appended, valid earlier evidence is carried forward, and obsolete reasoning remains visible as history. The demo does not erase the uncomfortable part of the trail.

## What’s next

The revision comparator can be exercised against another fictional handoff to test whether a first-time visitor can identify the carried proof, the reopened decision, and the preserved history without coaching.

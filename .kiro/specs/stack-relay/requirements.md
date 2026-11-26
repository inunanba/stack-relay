# Requirements
1. WHEN a visitor starts a fictional exhibit handoff, THE SYSTEM SHALL present cards 1–6 and support 1→2→3→4 or 5→6, with a stop for an unmatched inventory ID.
2. WHEN a handoff is saved, THE SYSTEM SHALL retain its start version, stable card IDs, path and stated reasons without changing prior records.
3. WHEN a known revision changes a visited decision or check, THE SYSTEM SHALL return to the first affected card, keep earlier valid checks and mark later old checks as history.
4. WHEN an unvisited card changes or a visited change is explicitly visual only, THE SYSTEM SHALL keep unaffected checks.
5. IF a required ID, route or meaning is unknown, THEN THE SYSTEM SHALL preserve history and return to card 2 without keeping any old check as current.
6. WHILE showing a comparison, THE SYSTEM SHALL distinguish carried and historical items in words and offer a direct return link.

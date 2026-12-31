## fix/197-compact-grid-tracks

> **Marks:** `- [ ]` open, `- [x]` done, `- [~]` dropped with the reason on the line. open-pr and
> ship-pr refuse while any step is still open, and there is no `-Force`.
>
> **FOUR `###` HEADINGS, AND NEVER A FIFTH** -- PLAN, CREATE, TEST, DEPLOY. Anything else is a
> `####` under one of them; a note about this branch goes under the first of the four, never above it.
>
> **DEPLOY takes no steps and is WRITTEN LAST**, once TEST says what the branch did: it travels verbatim
> into `CHANGELOG.md` at the merge. Only the PR title under it is written at creation. In each tier, write the reason
> for the score ABOVE the Score line -- anything below it is discarded.
>
> Relative links in that text resolve FROM THIS DIRECTORY -- `CHANGELOG.md` sits here too, so
> write each path exactly as it reads in this file.
>
> For tier 2 audiences: the user who relies on what this repo ships, and decides whether to take the next version -- a subscriber of a service, or the user of a tool, its own maintainer included. That reader and nobody else -- what matters only inside this repo belongs under the first
> `**Score:**`; if the change does not reach that reader, N/A is a complete answer. **One hop and no
> further:** where that reader is itself a business, score against the party that runs the upgrade,
> never its own customers.

### PLAN

#197: below 720px the missing-mixes and dedup tables hide cells but keep a zero-width track for them, so the visible
cells move into the wrong track.

### CREATE

- [x] `_missing-mixes.scss` and `_dashboard.scss`: the compact grids list only the visible columns, and the comment that prescribed the zero-width tracks says why not.
- [~] The owner's look at both tables on a narrow window: approved by Dave on 2026-12-31, on the running pages /spotify/playlists/manager and /spotify/dashboard.

### TEST

- [x] Rendered both tables at 600px wide with the old and the new columns: the reason mark no longer sits on top of the track count, and the headings Tr. and ! are back.
- [x] The main playlist table is not affected: its cells have an explicit `grid-column`.

### DEPLOY: fix/197-compact-grid-tracks

Two tables lost their alignment below 720px, because hidden columns still held a place in the grid.

**Score:** 2

#### What makes this deploy extra special

On a phone or narrow window, "Ontbreekt op Spotify" and the duplicates table on the dashboard show every number under its own heading.

**Score:** 2

#### Pull Request

Keep the missing-mixes and dedup tables aligned on a narrow screen

## feat/181-music-mood-heatmap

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

### CREATE

- [x] `moodGrid.ts` counts the library's tracks per tempo, variant and colour, and what is not placed yet.
- [x] `MoodHeatmap.tsx` renders the 5 x 32 grid at the top of `/spotify/dashboard`.
- [x] The track register opens on the tempo and album in its URL (`?bpm=...&album=...`).

### TEST

- [x] Tests for the counts, the shades, the link round trip and the register opening on a linked filter.
- [x] Headless Chrome at 1280 x 800: the grid fits one screen, and cell 128BPM Green Light (f) shows 223, as does the register it opens.
- [x] Text contrast on every shade computed for all twelve themes.
- [~] The owner's look at the heatmap on `/spotify/dashboard`. Not done as a separate look: DaveKJohn approved the branch through github-issues-sweep-reviews on 2026-12-31 without one.

### DEPLOY: feat/181-music-mood-heatmap

The dashboard opens with a heatmap of the whole Music Mood Colours grid: five tempos by four variants by eight colours, with the number of tracks in each group. A darker or stronger shade means more tracks, and a dashed cell is a group that is still empty. A line under the grid counts the tracks that are not placed yet, with links to the ones missing a tempo or an album. The track register can now be opened on a tempo and album from a link (#181).

**Score:** 3

#### What makes this deploy extra special

One view shows which groups have enough tracks for a mix and which are still empty. Clicking a cell opens exactly those tracks in the register, replacing the filter that was saved there.

**Score:** 4

#### Pull Request

Dashboard: a Music Mood Colours heatmap


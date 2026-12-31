## fix/186-preparation-colour-lists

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

Decision on #186 (December 31, 2026): Preparation and the move and reorder routes use the colour + variant + BPM
lists, since the `Vol. X` playlists were dissolved on December 23.

### CREATE

- [x] `isPreparationPlaylist` recognises a colour list: colour, variant and BPM, and nothing else in the name. Numbered mixes, "DKJ's Heavy Rotation" and artist lists stay out, because this test also decides where the app may write on Spotify.
- [x] The move menu lists the targets with the same BPM first, now that there are 91 of them. Its rows keep their height and use the menu's own style: a list this long squashed them until they were unreadable.
- [x] Card, empty state and README describe the colour lists.
- [~] The owner's look at the Preparation pages. Not done as a separate look: DaveKJohn approved the branch through github-issues-sweep-reviews on 2026-12-31 without one.

### TEST

- [x] Unit tests for the name rule, the order and the move targets; the three route tests run on colour list names.
- [x] The real pages against the snapshot of 2026-12-23: 92 lists (112BPM Full (f) does not exist in green, orange, red and magenta), the 596-track page loads in 1.3 s on the dev server, and the move menu opens and scrolls.
- [~] A real move or push on Spotify: not done, it would change the owner's playlists.

### DEPLOY: fix/186-preparation-colour-lists

Preparation was empty since the `Vol. X` playlists were dissolved. It now shows the colour lists, and dragging and
moving tracks works there again.

**Score:** 4

#### What makes this deploy extra special

You can order and move tracks from the app again, now straight in the lists per colour, variant and BPM.

**Score:** 4

#### Pull Request

Point Preparation and track moves at the colour lists

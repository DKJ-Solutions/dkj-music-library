## fix/178-volume-spotify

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

- [x] `normalizeMix` reads `volume_spotify` as `volumeSpotify`; the template value `0` counts as absent.
- [x] `spotifyVolumeOf` in `matchMixes.ts` is the number a playlist is compared against, falling back to `volume`; the bridge row prints the same number.

### TEST

- [x] Tests pin mix 20240803 (site 10, Spotify 9) and the absent and `0` cases.
- [x] Typecheck, lint and the full suite pass.

### DEPLOY: fix/178-volume-spotify

The mix bridge compares a playlist's `Vol.` number with `volume_spotify` from the mix source instead of the website's `volume`. The two number series differ by design on 30 of the 77 mixes, and each linked one was reported as a deviation. Without `volume_spotify` the website number is still used (#178).

**Score:** 3

#### What makes this deploy extra special

The "Vol. wijkt af" count on the mix bridge now lists only playlists whose number is really wrong.

**Score:** 3

#### Pull Request

Compare the playlist Vol. number against volume_spotify


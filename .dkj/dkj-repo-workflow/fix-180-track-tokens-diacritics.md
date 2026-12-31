## fix/180-track-tokens-diacritics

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

- [x] `trackTokens` folds accents (NFD, combining marks removed) before it strips everything outside a-z and 0-9.

### TEST

- [x] A test shows René LaVice and Rene LaVice give the same tokens, in composed and decomposed form.
- [x] Measured on the current snapshot: all 78 mixes keep their link status.

### DEPLOY: fix/180-track-tokens-diacritics

The mix matcher treats a name with and without accents as the same word, so René LaVice in one source matches Rene LaVice in the other. Before, the accented word was cut in two and dropped, which lowered the match score of a mix (#180).

**Score:** 2

#### What makes this deploy extra special

The match percentage of mixes with accented artist names is right. On the current library no mix changes status.

**Score:** 1

#### Pull Request

Fold accents before matching mix tracks to playlists


## fix/193-unescape-descriptions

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

- [x] `ingest.ts` unescapes a playlist description when it maps Spotify's response, the one place a description enters the app.

### TEST

- [x] A test covers named, decimal and hexadecimal entities, single decoding, and an invalid code point.
- [x] Surveyed the snapshot: 19 `&amp;` and 1 `&#x27;` in descriptions, none in playlist names.

### DEPLOY: fix/193-unescape-descriptions

A playlist description from Spotify is stored as plain text. Spotify sends it HTML-escaped, so a description with an ampersand never counted as in sync with the mix, also right after it was written. The stored descriptions are corrected by the next Spotify sync (#193).

**Score:** 2

#### What makes this deploy extra special

After the next sync, the drum and bass playlists no longer show as outdated for their ampersand alone; that was the only reason for 7 of them.

**Score:** 3

#### Pull Request

Unescape playlist descriptions from Spotify


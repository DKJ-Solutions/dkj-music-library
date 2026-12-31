## fix/session-check-drift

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

- [x] Roster row and lens scaffold for specialist 04-34 (Iris); roster renamed to `dkj-specialists.md`, with its import, seam path and lens reference
- [x] `Get-TriageLabels` replaced with the blueprint's text; the label `awaiting-session-dev` created on the tracker
- [x] Four CI runners regenerated from the v8.23.0 templates; `verify-resolved.yml` and `repo-settings.yml` pinned to the same release
- [x] `GH_CONFIG_DIR` set for this checkout only, in the untracked `.claude/settings.local.json`

### TEST

- [x] `check-roster-sync`: 0 errors; `check-script-contract`: 0 errors; `check-git-identity`: OK
- [x] `npm run lint`: 0 errors; `npm run typecheck`: clean

### DEPLOY: fix/session-check-drift

The session start reports no errors any more. Specialist 04-34 (Iris) is in the roster and has a lens,
and the roster file is now `dkj-specialists.md`. The triage labels match the shared set, with
`awaiting-session-dev` added. All CI runners use the shared scripts of v8.23.0 instead of v7.0.0: the fold
retries when the trunk moves during a run, and merge-on-green records a refused pull request so that the
next one gets its turn.

**Score:** 2

#### What makes this deploy extra special

Nothing changes for somebody using the app; this is repo tooling only.

**Score:** N/A

#### Pull Request

Repair the session-check drift: roster, triage labels and CI runners


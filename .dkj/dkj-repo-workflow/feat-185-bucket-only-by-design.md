## feat/185-bucket-only-by-design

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

Decision on #185 (December 31, 2026): 28 older mixes stay in the colour buckets on purpose, 20260726 and
20230121 get their own playlist, and two stray playlist names lose their `Vol. 1`.

### CREATE

- [x] `src/lib/mixes/bucketOnlyByDesign.ts`: the 28 mix IDs. A list and not a rule on colour, so a new purple mix without a playlist still shows up as a gap.
- [x] The bridge shows them in their own group and counter; the playlist manager leaves them out of its gap list and of the total it compares against.
- [x] On Spotify, on the owner's yes (2026-12-31): the two stray playlists renamed without `Vol. 1`, `5Tqvfg7RqWvLqLMi4btny1` filled for 20230121 (21 tracks), and `5M5N4zJms1bMsLanqDWGOH` created for 20260726 (29 tracks, public like its siblings). Read back: names, counts and track order match.
- [x] On the owner's look (2026-12-31), Spotify and mp3 locations are told apart: every mix has a column "Op Spotify" and a column "Mp3 op pc" (`src/lib/mixes/mixFiles.ts`), and the groups say "Spotify-emmer".
- [x] `scanMusicFolder` skips the recycle bin and `System Volume Information`, so a whole drive can be the music folder.
- [x] The two compact grids of the bridge no longer reserve a track for a hidden column, which broke the page below 860px.
- [~] The owner's look at the bridge page with the two columns: approved by Dave on 2026-12-31, on the running page /compare/playlists-mixes.

#### Track IDs, in mix order

20230121, 21 tracks (the mix opens and closes with the same track, listed once):

`7CogUVpkzDtCXufCk81O6O 66JZ2jfZO4VK3XzYiMWdJL 5nwDVjkibVLoyLz3IO7Fcy 0S23RQP36MLHW84SEjL7Im 4r04smKt7Vr5G3a0LRujlB 4P52K6Qjb2wXejwYRY7384 2AGxx8wSEtueOtbjEEjFRv 2LqVNuX608yk4ENnYzdDQC 01YkV5O4QKBeMpHaCv1g1y 5qAAzGJZ4QRJFfF5PNiIgj 6v2AqUbz1cZRNRXogy9rPU 4K6lIHKh6xw38q5MRevq8K 6wsnAOPV0ZU94KbyPSKRLO 3jxjO4UDYlKLqJMr7kPnTz 4ZJ5r3625IvFUaCH91wE0c 56oNNK5s03rLUdD86g0dep 0y5oENxraGnbJWdlY7Brw5 05DRvFX83xJVUavIVaOxVC 6hVVL28igjw28VRFzB4HLK 3HVIVhLYRkfNmBb6gm1Kgn 0MR9AHLS331tQVsBAonjRX`

20260726, 29 tracks ("Black Hole" is on Spotify as the Extended Vocal Mix, not as the Original Vocal Mix):

`2RERxMOucMs0LS33YBGbTX 3HmE1wPQbqWrTt3KOvDhLu 7Hc9Orrm9Ka5WN2puNvM3R 078RYWTtCzEcNCjvdP4yHL 36o0TJgk0pikNQcrkQ3tKN 2NarMp2Dqh9MOCdUK2y7TI 1Jc6WMO5QCnP3kqKdbewxm 5hHPyvkS7RgkgmuCJaJZII 3KWx18uEqBDSYmDqXLIZiV 4ruM7ZgntoMNIj5pm0tARQ 7qZWLlWBO96sIntl8MCxSo 6E6s3RfMHPtsmmRIR0bn1P 52zDirt6CZrC6zCQnVgd6H 3boMHzOqOMFzpTLdeuZftF 1HMrOrLFxCqmvpOOmkgh5f 5MsqpBVGxX0sk0yjTs4cLq 2KAfxMQQD2Wglx51OxZxju 6jtw8sBH0NCmFw7x94s5DF 0TRyEt9LfVZTayk74ZA0gi 1GYW5YnYuoWiPw4ZB4V1lD 7IWfIbP5bZnWLMidzR0BSV 5iGJIAZtqC0LHY3DSU9ANX 4mIc4MPYoOLXwq9y75sQaY 21J81C8T2ZVf0oI6GZ3lQS 66JnS89vNs032KhOIzW1oO 54ZgHj4u65xdfC8XadAIrm 5fGzPMN2xj7vU01qcJOFRy 6eSIIPQmvWbnWjsHp0TvKJ 0cvrdMKVLysxftWLoHBhbd`

### TEST

- [x] `bucketOnlyByDesign.test.ts`: the size of the list, a mix that does get its own playlist, both counters.
- [x] The real pages against the snapshot of 2026-12-23: 1 bucket-only, 1 not found, 28 by design; the playlist manager compares 48 against 50 instead of 78.

- [x] `mixFiles.test.ts` and `scanMusicFolder.test.ts` cover the mp3 count and the skipped folders.
- [x] On the real page: 78 mixes with an mp3 count, 63 of them complete.

### DEPLOY: feat/185-bucket-only-by-design

The 28 older mixes that live in the colour buckets on purpose no longer count as a gap, so the bridge and the
playlist manager show only mixes that still need a playlist. The bridge also shows, per mix, where it is on
Spotify and how many of its tracks have a file in the local music folder.

**Score:** 3

#### What makes this deploy extra special

The comparison page shows which mixes still need their own playlist, without 28 rows nothing has to be done about, and tells per mix which tracks have no mp3 on the pc.

**Score:** 3

#### Pull Request

Record 28 older mixes as bucket-only by design

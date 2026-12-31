import { describe, expect, it } from "vitest";
import { CANDIDATES_FILTER, EMPTY_FILTER, type RegisterRow } from "./register";
import { buildMoodGrid, moodLevel, registerFilterFromQuery, registerHref } from "./moodGrid";

const track = (bpm: string | null, album: string | null, albumCandidates: string[] = []) =>
  ({ bpm, album, albumCandidates }) as RegisterRow;

describe("buildMoodGrid", () => {
  const grid = buildMoodGrid([
    track("128BPM", "Green Light (f)"),
    track("128BPM", "Green Light (f)"),
    track("176BPM", "Magenta Full (m)"),
    track(null, "Green Light (f)"),
    track("128BPM", null),
    track(null, null, ["Red Full (f)", "Red Full (m)"]),
  ]);
  const cell = (bpm: string, album: string) =>
    grid.rows.find((r) => r.bpm === bpm)?.cells.find((c) => c.album === album)?.count;

  it("heeft 5 tempo's x 32 albums, en telt elke track in zijn eigen groep", () => {
    expect(grid.rows.map((r) => r.cells.length)).toEqual([32, 32, 32, 32, 32]);
    expect(new Set(grid.rows[0].cells.map((c) => c.album)).size).toBe(32);
    expect(cell("128BPM", "Green Light (f)")).toBe(2);
    expect(cell("176BPM", "Magenta Full (m)")).toBe(1);
    expect(cell("96BPM", "Green Light (f)")).toBe(0);
    expect(grid.emptyCells).toBe(158);
  });

  it("houdt het totaal kloppend: geplaatst plus niet geplaatst is elke track", () => {
    expect(grid).toMatchObject({ placed: 3, unplaced: 3, withoutBpm: 2, withoutAlbum: 1, withCandidates: 1 });
  });
});

describe("moodLevel", () => {
  it("geeft een leeg vak 0 en loopt op per grens", () => {
    expect([0, 1, 9, 10, 49, 50, 99, 100, 199, 200, 513].map(moodLevel)).toEqual([0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5]);
  });
});

describe("registerHref en registerFilterFromQuery", () => {
  it("lezen elkaars filter terug", () => {
    for (const filter of [
      { bpm: "128BPM", album: "Green Light (f)" },
      { bpm: EMPTY_FILTER, album: undefined },
      { bpm: undefined, album: CANDIDATES_FILTER },
    ]) {
      const given = Object.fromEntries(Object.entries(filter).filter(([, v]) => v !== undefined));
      const url = new URL(registerHref(given), "http://127.0.0.1");
      expect(registerFilterFromQuery(Object.fromEntries(url.searchParams))).toEqual(filter);
    }
  });

  it("negeert een onbekende of dubbele waarde", () => {
    expect(registerFilterFromQuery({ bpm: "999BPM", album: ["Green Light (f)", "x"] })).toEqual({});
  });
});

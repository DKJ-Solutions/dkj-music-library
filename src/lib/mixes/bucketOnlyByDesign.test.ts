// De mixen die bewust alleen in een kleur-emmer staan (#185): geen gat, en ook geen vrijbrief voor de rest.
import { describe, expect, it } from "vitest";
import { BUCKET_ONLY_BY_DESIGN, isBewustAlleenInEmmer } from "./bucketOnlyByDesign";
import { summarizeLinks, type MixLink, type MixLinkStatus } from "./matchMixes";
import { buildPlaylistMixIndex } from "./playlistMixInfo";
import type { Mix } from "./types";

const link = (id: string, status: MixLinkStatus) =>
  ({
    mix: { id, title: id, tracks: [], genre: null, subgenre: null } as unknown as Mix,
    status,
    playlist: null,
    declaredIdConflict: null,
    matchedBy: null,
    trackCountDelta: 0,
  }) as unknown as MixLink;

const BEWUST = "20240408";
const NIEUW = "20270101";

describe("bucketOnlyByDesign", () => {
  it("bevat de 28 mixen van het besluit, zonder de twee die een playlist kregen", () => {
    expect(BUCKET_ONLY_BY_DESIGN.size).toBe(28);
    expect(BUCKET_ONLY_BY_DESIGN.has("20260726")).toBe(false);
    expect(BUCKET_ONLY_BY_DESIGN.has("20230121")).toBe(false);
  });

  it("geldt voor een emmer en voor een zwakke match, niet voor een mix met een eigen playlist", () => {
    expect(isBewustAlleenInEmmer(link(BEWUST, "bucket-only"))).toBe(true);
    expect(isBewustAlleenInEmmer(link(BEWUST, "unmatched"))).toBe(true);
    expect(isBewustAlleenInEmmer(link(BEWUST, "own-playlist"))).toBe(false);
    expect(isBewustAlleenInEmmer(link(NIEUW, "bucket-only"))).toBe(false);
  });

  it("houdt ze uit de gaten-tellers van de brug", () => {
    const summary = summarizeLinks([
      link(BEWUST, "bucket-only"),
      link("20230206", "unmatched"),
      link(NIEUW, "bucket-only"),
    ]);
    expect(summary).toMatchObject({ bucketOnly: 1, unmatched: 0, byDesign: 2 });
  });

  it("houdt ze uit de lijst en de noemer van de playlist-manager", () => {
    const index = buildPlaylistMixIndex([link(BEWUST, "bucket-only"), link(NIEUW, "bucket-only")]);
    expect(index.missingMixes.map((m) => m.mixId)).toEqual([NIEUW]);
    expect(index.mixesWithId).toBe(1);
  });
});

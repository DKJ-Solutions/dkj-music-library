// De mp3-kant van de brug (#185): welke tracks van een mix een bestand op de pc hebben.
import { describe, expect, it } from "vitest";
import { mixFileFinder } from "./mixFiles";

const file = (name: string) => ({ name, relativePath: `map/${name}.mp3` });

describe("mixFileFinder", () => {
  const find = mixFileFinder([
    file("Wilkinson - Machina"),
    file("Abel Ramos - Higher (David Penn Remix)"),
    file("Tevlo ft Veela - Circles"),
  ]);

  it("vindt een track op zijn naam, zonder op hoofdletters te letten", () => {
    expect(find({ tracks: ["WILKINSON - Machina"] })).toEqual({ total: 1, found: 1, similar: 0, missing: [] });
  });

  it("telt een gelijkende naam mee, en telt die ook apart", () => {
    expect(find({ tracks: ["Tevlo feat. Veela – Circles"] })).toEqual({ total: 1, found: 1, similar: 1, missing: [] });
  });

  it("noemt de tracks zonder bestand in mix-volgorde", () => {
    const result = find({ tracks: ["Danny Byrd - 4th Dimension", "Wilkinson - Machina", "Zsak - Once Again"] });
    expect(result).toEqual({
      total: 3,
      found: 1,
      similar: 0,
      missing: ["Danny Byrd - 4th Dimension", "Zsak - Once Again"],
    });
  });

  it("vindt niets in een lege map", () => {
    expect(mixFileFinder([])({ tracks: ["A - B"] })).toMatchObject({ found: 0, missing: ["A - B"] });
  });
});

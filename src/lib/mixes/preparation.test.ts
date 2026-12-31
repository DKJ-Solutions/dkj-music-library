import { describe, expect, it } from "vitest";
import type { Playlist } from "@/lib/spotify/types";
import {
  isPreparationPlaylist,
  preparationHref,
  preparationMoveTargets,
  preparationPlaylists,
  preparationTitlesOf,
} from "./preparation";

function playlist(id: string, name: string, trackCount = 0): Playlist {
  return {
    id,
    name,
    uri: `spotify:playlist:${id}`,
    collaborative: false,
    public: false,
    snapshotId: "s",
    owner: { id: "dave", displayName: null },
    images: [],
    description: null,
    trackCount,
    tracks: [],
  };
}

describe("isPreparationPlaylist", () => {
  it("herkent een kleurlijst, in elke schrijfwijze die op Spotify staat", () => {
    expect(isPreparationPlaylist("Green Light (f) 🟢 EDM 128BPM")).toBe(true);
    expect(isPreparationPlaylist("Red Full (m) 🔴 176BPM EDM")).toBe(true);
    expect(isPreparationPlaylist("Yellow  Full (f) 🟡 112BPM EDM")).toBe(true);
    expect(isPreparationPlaylist("Magenta Full (f) ♦️128BPM EDM")).toBe(true);
  });

  // De schrijfroutes hangen aan deze test: wat hier doorheen komt, kan de app op Spotify wijzigen.
  it.each([
    "EDM 128BPM 🟢 Green Light (f) 🟢 Vol. 3",
    "EDM 128BPM 🟢 Green Light (f) 🟢 DKJ's Heavy Rotation",
    "Maduk | Green Light (f) | 176BPM EDM",
    "Green Light (f) 🟢 Top 100",
    "Green Light (f) 🟢 ALT",
    "Green Light 🟢 EDM 128BPM",
    "House Mix 🟢 Green Light (f) 🟢 Vol. X",
  ])("laat %s liggen", (name) => {
    expect(isPreparationPlaylist(name)).toBe(false);
  });
});

describe("preparationPlaylists", () => {
  it("zet de werkbak met de meeste tracks vooraan", () => {
    const ids = preparationPlaylists([
      playlist("1", "Cyan Light (f) 🧊 EDM 128BPM", 3),
      playlist("2", "Magenta Full (m) ♦️ 176BPM EDM", 68),
      playlist("3", "Yellow Light (m) 🟡 128BPM EDM", 67),
    ]).map((p) => p.playlist.id);
    expect(ids).toEqual(["2", "3", "1"]);
  });

  it("zet bij een gelijk aantal de laagste BPM vooraan, en daarbinnen de kleuren in de volgorde van Planned", () => {
    const ids = preparationPlaylists([
      playlist("1", "Cyan Light (f) 🧊 176BPM EDM"),
      playlist("2", "Green Light (f) 🟢 EDM 128BPM"),
      playlist("3", "Cyan Light (m) 🧊 128BPM EDM"),
      playlist("4", "EDM 128BPM 🔴 Red Light (m) 🔴 Vol. 6"),
      playlist("5", "Cyan Light (f) 🧊 EDM 128BPM"),
    ]).map((p) => p.playlist.id);
    expect(ids).toEqual(["5", "3", "2", "1"]);
  });
});

describe("preparationMoveTargets", () => {
  it("geeft de andere werkbakken, die met dezelfde BPM eerst", () => {
    const van = playlist("1", "Green Light (f) 🟢 EDM 128BPM");
    const ids = preparationMoveTargets(
      [
        playlist("2", "Blue Light (f) 🔵 EDM 112BPM"),
        playlist("3", "Red Light (f) 🔴 EDM 128BPM"),
        van,
        playlist("4", "Blue Light (f) 🔵 EDM 128BPM"),
        playlist("5", "EDM 128BPM 🟢 Green Light (f) 🟢 Vol. 3"),
      ],
      van,
    ).map((p) => p.id);
    expect(ids).toEqual(["4", "3", "2"]);
  });
});

describe("preparationTitlesOf", () => {
  it("geeft elke werkbak-pagina de playlistnaam", () => {
    expect(preparationTitlesOf([playlist("abc", "Green Light (f) 🟢 EDM 128BPM")])).toEqual({
      [preparationHref("abc")]: "Green Light (f) 🟢 EDM 128BPM",
    });
  });
});

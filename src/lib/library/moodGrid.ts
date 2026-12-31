// HET MUSIC MOOD COLOURS-RASTER (#181): hoeveel tracks elk van de 5 x 4 x 8 groepen heeft, op tempo
// (dkj_bpm), variant (het deel van dkj_album na de kleur) en kleur. Voor de heatmap op /spotify/dashboard.
//
// Telt de tracks van de bibliotheek, elk één keer, niet de playlists: dezelfde velden als het
// Trackregister, dus een cel en het register met datzelfde filter geven altijd hetzelfde aantal.
//
// Pure module: geen fs, geen sqlite.
import { DKJ_ALBUM_COLOURS, DKJ_ALBUM_OPTIONS, DKJ_BPM_OPTIONS } from "./fields";
import { CANDIDATES_FILTER, EMPTY_FILTER, countBy, type RegisterRow } from "./register";

/** De varianten in de volgorde van de kolommen. */
export const MOOD_VARIANTS = ["Light (f)", "Light (m)", "Full (f)", "Full (m)"] as const;

/** De ondergrens van elke tint, licht naar donker: 1-9, 10-49, 50-99, 100-199, 200 en meer. Vaste
 *  grenzen, zodat een cel niet van tint wisselt doordat een andere groep groeit. */
export const MOOD_LEVELS = [1, 10, 50, 100, 200] as const;

/** De tint van een aantal: 0 voor een lege groep, anders 1 tot en met 5. */
export function moodLevel(count: number): number {
  return MOOD_LEVELS.filter((from) => count >= from).length;
}

export interface MoodCell {
  bpm: string;
  /** De waarde van dkj_album, bv. "Green Light (f)". */
  album: string;
  colour: string;
  variant: string;
  count: number;
}

export interface MoodGrid {
  /** Eén rij per tempo; de cellen lopen per variant de acht kleuren af. */
  rows: { bpm: string; cells: MoodCell[] }[];
  /** Tracks met een tempo én een album: de som van alle cellen. */
  placed: number;
  /** De overige tracks. De drie redenen hieronder overlappen: een track kan tempo en album missen. */
  unplaced: number;
  withoutBpm: number;
  withoutAlbum: number;
  /** Geen album, omdat de playlists er meer dan één noemen. */
  withCandidates: number;
  emptyCells: number;
}

type GridRow = Pick<RegisterRow, "bpm" | "album">;

export function buildMoodGrid(tracks: readonly RegisterRow[]): MoodGrid {
  const key = ({ bpm, album }: GridRow) => `${bpm}|${album}`;
  const counts = new Map<string, number>();
  for (const track of tracks) counts.set(key(track), (counts.get(key(track)) ?? 0) + 1);

  const rows = DKJ_BPM_OPTIONS.map((bpm) => ({
    bpm,
    cells: MOOD_VARIANTS.flatMap((variant) =>
      DKJ_ALBUM_COLOURS.map((colour) => {
        const album = `${colour} ${variant}`;
        return { bpm, album, colour, variant, count: counts.get(key({ bpm, album })) ?? 0 };
      })
    ),
  }));
  const cells = rows.flatMap((row) => row.cells);
  const placed = cells.reduce((sum, cell) => sum + cell.count, 0);
  const albums = countBy(tracks, "album");

  return {
    rows,
    placed,
    unplaced: tracks.length - placed,
    withoutBpm: countBy(tracks, "bpm").get(EMPTY_FILTER) ?? 0,
    withoutAlbum: albums.get(EMPTY_FILTER) ?? 0,
    withCandidates: albums.get(CANDIDATES_FILTER) ?? 0,
    emptyCells: cells.filter((cell) => cell.count === 0).length,
  };
}

/** Het Trackregister, gefilterd op een tempo en/of een album (ook EMPTY_FILTER of CANDIDATES_FILTER). */
export function registerHref(filter: { bpm?: string; album?: string }): string {
  return `/spotify/trackregister?${new URLSearchParams(filter)}`;
}

/** De filters uit de URL van het Trackregister. Een onbekende waarde telt als niet meegegeven. */
export function registerFilterFromQuery(query: Record<string, string | string[] | undefined>): {
  bpm?: string;
  album?: string;
} {
  const pick = (value: string | string[] | undefined, options: readonly string[]) =>
    typeof value === "string" && options.includes(value) ? value : undefined;
  return {
    bpm: pick(query.bpm, [...DKJ_BPM_OPTIONS, EMPTY_FILTER]),
    album: pick(query.album, [...DKJ_ALBUM_OPTIONS, ...DKJ_ALBUM_COLOURS, EMPTY_FILTER, CANDIDATES_FILTER]),
  };
}

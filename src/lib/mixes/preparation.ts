// Preparation op /mixen/preparation: de werkbakken, waar de tracks voor de volgende mixen verzameld staan. Dat
// zijn sinds 23 december 2026 de kleurlijsten: één playlist per kleur + variant + BPM ("Green Light (f) 🟢 EDM
// 128BPM"). De oude "Vol. X"-playlists zijn toen opgeheven en hun tracks daarheen verhuisd (#186, besluit Dave
// 31 december 2026). Elk krijgt een eigen pagina op /mixen/preparation/<playlist-id>.
//
// Pure module: de pagina's lezen de snapshot zelf en geven de playlists hier door; de kruimelnamen voor de
// layout komen via preparationPages.ts, dat ze bewaart.
import { parsePlaylistName, type ParsedPlaylistName } from "@/lib/spotify/parsePlaylistName";
import type { Playlist } from "@/lib/spotify/types";
import { PLANNED_COLOURS } from "./plannedColours";

function isPreparationName(parsed: ParsedPlaylistName): boolean {
  return (
    parsed.typeLabel === "EDM-emmer" &&
    parsed.color !== null &&
    parsed.density !== null &&
    parsed.gender !== null &&
    parsed.bpm !== null &&
    parsed.volume === null &&
    parsed.contextTag === null
  );
}

/** Is dit een kleurlijst: kleur, variant en BPM, en verder NIETS in de naam? Die laatste eis houdt de
 *  genummerde mixen ("... Vol. 3"), de "DKJ's Heavy Rotation"-lijsten en de artiestenlijsten ("Maduk | Green
 *  Light (f) | 176BPM EDM") buiten. Deze test beslist ook in welke playlists de app mag schrijven
 *  (api/spotify/playlist-move en playlist-order), dus hij hoort streng te zijn. */
export function isPreparationPlaylist(name: string): boolean {
  return isPreparationName(parsePlaylistName(name));
}

/** De route van de pagina van één werkbak. */
export function preparationHref(playlistId: string): string {
  return `/mixen/preparation/${encodeURIComponent(playlistId)}`;
}

export interface PreparationPlaylist {
  playlist: Playlist;
  parsed: ParsedPlaylistName;
}

// De volste werkbak eerst (Dave, 28 oktober 2026); bij een gelijk aantal de laagste BPM, dan de kleuren in de
// volgorde van Planned, dan Light vóór Full en (f) vóór (m).
function rank(values: readonly (string | null)[], value: string | null): number {
  const i = value === null ? -1 : values.indexOf(value);
  return i === -1 ? values.length : i;
}

/** De werkbakken uit de snapshot, gesorteerd zoals de cards ze tonen. */
export function preparationPlaylists(playlists: Playlist[]): PreparationPlaylist[] {
  return playlists
    .map((playlist) => ({ playlist, parsed: parsePlaylistName(playlist.name) }))
    .filter(({ parsed }) => isPreparationName(parsed))
    .sort(
      (a, b) =>
        b.playlist.trackCount - a.playlist.trackCount ||
        (a.parsed.bpm ?? 0) - (b.parsed.bpm ?? 0) ||
        rank(PLANNED_COLOURS, a.parsed.color) - rank(PLANNED_COLOURS, b.parsed.color) ||
        rank(["Light", "Full"], a.parsed.density) - rank(["Light", "Full"], b.parsed.density) ||
        rank(["f", "m"], a.parsed.gender) - rank(["f", "m"], b.parsed.gender) ||
        a.playlist.name.localeCompare(b.playlist.name),
    );
}

/** De werkbakken waarheen een track uit `from` kan verhuizen. Dat zijn er ruim 90, dus die met dezelfde BPM staan
 *  vooraan: een track verandert eerder van kleur of variant dan van tempo. Daarbinnen op naam. */
export function preparationMoveTargets(playlists: Playlist[], from: Playlist): { id: string; name: string }[] {
  const bpm = parsePlaylistName(from.name).bpm;
  return preparationPlaylists(playlists)
    .filter(({ playlist }) => playlist.id !== from.id)
    .sort(
      (a, b) =>
        Number(b.parsed.bpm === bpm) - Number(a.parsed.bpm === bpm) ||
        (a.parsed.bpm ?? 0) - (b.parsed.bpm ?? 0) ||
        a.playlist.name.localeCompare(b.playlist.name, "nl"),
    )
    .map(({ playlist }) => ({ id: playlist.id, name: playlist.name }));
}

/** De naam van elke werkbak-pagina, per route -- voor breadcrumbTrail (lib/pages.ts), zodat de laatste
 *  kruimel leest wat de h1 leest. */
export function preparationTitlesOf(playlists: Playlist[]): Record<string, string> {
  return Object.fromEntries(
    playlists.filter((p) => isPreparationPlaylist(p.name)).map((p) => [preparationHref(p.id), p.name]),
  );
}

// WELKE TRACKS VAN EEN MIX ALS BESTAND OP DE PC STAAN (Dave, 2026-12-31, #185).
//
// Een track heeft twee locaties die los van elkaar staan: Spotify (een eigen playlist of een kleur-emmer)
// en de muziekmap op de pc (het mp3-bestand). De brug toont ze daarom in aparte kolommen: een mix zonder
// eigen playlist kan prima compleet op de pc staan, en andersom.
//
// Gekoppeld op de tracklijst van de mix en niet via het register: het register kent alleen de tracks van een
// mix met een eigen playlist (djcylowMixes.ts), en juist de mixen in een emmer zijn hier de vraag. Eerst op
// de naam (matchKey), anders op de woorden, met dezelfde drempel als de voorstellen op PC <-> Spotify
// (compareLocal.ts). Zo'n gelijkende naam telt mee, maar wordt apart geteld zodat de pagina het kan zeggen.
//
// Pure module: geen fs, geen React.
import { FUZZY_THRESHOLD, fuzzyWords, matchKey, similarity } from "@/lib/local/compareLocal";
import type { LocalFile } from "@/lib/local/scanMusicFolder";
import type { Mix } from "./types";

export interface MixFiles {
  total: number;
  /** Tracks met een bestand, de gelijkende namen meegeteld. */
  found: number;
  /** Hoeveel daarvan alleen op een gelijkende naam gevonden zijn. */
  similar: number;
  /** De tracks zonder bestand, in mix-volgorde. */
  missing: string[];
}

/** Bereidt de bestanden één keer voor en geeft de telling per mix. */
export function mixFileFinder(files: readonly LocalFile[]): (mix: Pick<Mix, "tracks">) => MixFiles {
  const words = new Map<string, Set<string>>();
  for (const file of files) {
    const key = matchKey(file.name);
    if (!words.has(key)) words.set(key, fuzzyWords(file.name));
  }
  const fileWords = [...words.values()];

  return ({ tracks }) => {
    const missing: string[] = [];
    let similar = 0;
    for (const track of tracks) {
      if (words.has(matchKey(track))) continue;
      const wanted = fuzzyWords(track);
      if (fileWords.some((candidate) => similarity(wanted, candidate) >= FUZZY_THRESHOLD)) similar++;
      else missing.push(track);
    }
    return { total: tracks.length, found: tracks.length - missing.length, similar, missing };
  };
}

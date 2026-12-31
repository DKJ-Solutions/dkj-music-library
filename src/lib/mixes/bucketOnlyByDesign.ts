// DE MIXEN DIE BEWUST ALLEEN IN EEN KLEUR-EMMER STAAN (Dave, 2026-12-31, #185).
//
// De oudere generatie (blauw, paars, Red Full en Cyan Full) krijgt géén eigen genummerde playlist: hun
// tracks staan in de kleur-emmers en daar blijft het bij. Zonder deze lijst telt de brug ze als gat, en
// verdwijnt een mix die wél nog een playlist mist tussen 28 regels waar niets aan te doen is.
//
// EEN LIJST VAN ID'S EN GEEN REGEL OP KLEUR: een nieuwe paarse mix zonder playlist is wél een gat en hoort
// gemeld te worden. Krijgt een mix uit deze lijst toch een eigen playlist, dan wint die koppeling vanzelf
// (isBewustAlleenInEmmer kijkt eerst naar de status) en mag zijn ID hier weg.
//
// Pure module: geen fs, geen React.
import type { MixLink } from "./matchMixes";

export const BUCKET_ONLY_BY_DESIGN: ReadonlySet<string> = new Set([
  // full-blue.json
  "20240408",
  "20220406",
  // full-cyan.json
  "20240129",
  // full-purple.json
  "20240108",
  "20230506",
  "20221031",
  "20210412",
  // full-red.json
  "20240226",
  "20230502",
  "20230403",
  "20220711",
  // light-blue.json
  "20241003",
  "20231016",
  "20230206",
  "20221212",
  "20210930",
  "20210723",
  // light-purple.json
  "20240803",
  "20230515",
  "20230417",
  "20230320",
  "20220425",
  "20211115",
  "20210831",
  "20210809",
  "20210614",
  "20210517",
  "20210329",
]);

/** Is het ontbreken van een eigen playlist bij deze mix een keuze in plaats van een gat?
 *
 *  `unmatched` telt mee: 20230206 haalt de drempel van zijn emmer niet, maar valt onder hetzelfde besluit. */
export function isBewustAlleenInEmmer(link: Pick<MixLink, "mix" | "status">): boolean {
  if (link.status !== "bucket-only" && link.status !== "unmatched") return false;
  return BUCKET_ONLY_BY_DESIGN.has(link.mix.id);
}

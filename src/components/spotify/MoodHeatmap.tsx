// De heatmap van het Music Mood Colours-raster op /spotify/dashboard (#181): tempo x variant x kleur, met
// per groep het aantal tracks. Eén tint die donkerder wordt met het aantal; de albumkleur zelf staat alleen
// als stip in de kop, zodat kleur in het raster maar één ding betekent. Elk vak opent het Trackregister met
// dat filter. Een lege groep is een gat om te vullen, geen fout: gestippeld, zonder statuskleur.
//
// Server Component, puur presentationeel: de cijfers komen uit moodGrid.ts.
import { Fragment } from "react";
import Link from "next/link";
import { DKJ_ALBUM_COLOURS } from "@/lib/library/fields";
import { CANDIDATES_FILTER, EMPTY_FILTER } from "@/lib/library/register";
import { MOOD_LEVELS, MOOD_VARIANTS, moodLevel, registerHref, type MoodGrid } from "@/lib/library/moodGrid";

const nf = new Intl.NumberFormat("nl-NL");
const tracks = (n: number) => `${nf.format(n)} ${n === 1 ? "track" : "tracks"}`;

export function MoodHeatmap({ grid }: { grid: MoodGrid }) {
  const reasons = [
    { label: "zonder tempo", count: grid.withoutBpm, href: registerHref({ bpm: EMPTY_FILTER }) },
    { label: "zonder album", count: grid.withoutAlbum, href: registerHref({ album: EMPTY_FILTER }) },
    { label: "met meerdere kandidaten", count: grid.withCandidates, href: registerHref({ album: CANDIDATES_FILTER }) },
  ].filter((reason) => reason.count > 0);

  return (
    <section className="layer">
      <div className="band">
        <h2>Music Mood Colours</h2>
      </div>

      <div className="mood-scroll">
        <table className="mood-grid">
          <caption className="mood-caption">Aantal tracks per tempo, variant en kleur</caption>
          <colgroup>
            <col className="mood-bpm-col" />
          </colgroup>
          {MOOD_VARIANTS.map((variant) => (
            <colgroup key={variant} span={DKJ_ALBUM_COLOURS.length} />
          ))}
          <thead>
            <tr>
              <td />
              {MOOD_VARIANTS.map((variant) => (
                <th key={variant} scope="colgroup" colSpan={DKJ_ALBUM_COLOURS.length} className="mood-variant">
                  {variant}
                </th>
              ))}
            </tr>
            <tr>
              <td />
              {MOOD_VARIANTS.map((variant) => (
                <Fragment key={variant}>
                  {DKJ_ALBUM_COLOURS.map((colour) => (
                    <th key={colour} scope="col" className="mood-colour">
                      <span className="mood-colour-name">{colour}</span>
                      <span
                        className="mood-dot"
                        style={{ background: `var(--emotion-${colour.toLowerCase()})` }}
                        aria-hidden="true"
                      />
                    </th>
                  ))}
                </Fragment>
              ))}
            </tr>
          </thead>
          <tbody>
            {grid.rows.map((row) => (
              <tr key={row.bpm}>
                <th scope="row" className="mood-bpm">
                  {row.bpm}
                </th>
                {row.cells.map((cell) => {
                  const label = `${cell.bpm}, ${cell.album}: ${cell.count === 0 ? "nog geen tracks" : tracks(cell.count)}`;
                  return (
                    <td key={cell.album}>
                      <Link
                        href={registerHref({ bpm: cell.bpm, album: cell.album })}
                        prefetch={false}
                        className="mood-cell"
                        data-level={moodLevel(cell.count)}
                        title={label}
                        aria-label={label}
                      >
                        {cell.count}
                      </Link>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mood-foot">
        <p>
          <strong>{tracks(grid.placed)}</strong> geplaatst, {grid.emptyCells} groepen nog leeg.{" "}
          <strong>{tracks(grid.unplaced)}</strong> nog niet geplaatst
          {reasons.length > 0 && ": "}
          {reasons.map((reason, i) => (
            <Fragment key={reason.label}>
              {i > 0 && ", "}
              <Link href={reason.href} prefetch={false} className="accent-text">
                {nf.format(reason.count)} {reason.label}
              </Link>
            </Fragment>
          ))}
          .
        </p>
        <ul className="mood-legend" aria-label="Aantal tracks per tint">
          <li>
            <span className="mood-swatch" data-level={0} />0
          </li>
          {MOOD_LEVELS.map((from, i) => (
            <li key={from}>
              <span className="mood-swatch" data-level={i + 1} />
              {i < MOOD_LEVELS.length - 1 ? `${from}–${MOOD_LEVELS[i + 1] - 1}` : `${from}+`}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

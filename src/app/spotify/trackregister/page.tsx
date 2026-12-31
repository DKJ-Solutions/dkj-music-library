// /spotify/trackregister -- het Trackregister: elke track met zijn eigen velden (fields.ts), te
// doorzoeken en te filteren op dkj_bpm en dkj_album. Leest de bibliotheek, niet de Spotify-snapshot:
// die bouwt zich op een verse kloon zelf op uit de export in OneDrive (libraryFile.ts), dus deze pagina
// werkt op elke machine met de repo, ook zonder Spotify-login of sync. Dun schilletje, zelfde recept
// als de andere spotify-routes: de rijen komen uit readRegister.ts, de weergave uit TrackRegister.tsx.
import Link from "next/link";
import { readRegister } from "@/lib/library/readRegister";
import { registerFilterFromQuery } from "@/lib/library/moodGrid";
import { TrackRegister } from "@/components/spotify/TrackRegister";
import { pageTitle } from "@/lib/pages";

// De bibliotheek kan buiten de build wijzigen (een sync, een import), dus geen static prerender.
export const dynamic = "force-dynamic";

export default async function TrackRegisterPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const register = readRegister();
  // Een vak van de heatmap op /spotify/dashboard linkt hierheen met ?bpm=...&album=... (#181).
  const { bpm, album } = registerFilterFromQuery(await searchParams);

  return (
    <main className="page-column wrap--full">
      <header className="masthead">
        <p className="kicker">dkj-music-library · Bibliotheek</p>
        <h1>{pageTitle("/spotify/trackregister")}</h1>
      </header>

      {"error" in register ? (
        <section className="layer">
          <p className="empty-note">
            De bibliotheek kon niet worden gelezen: {register.error}. Draai <code>npm run library:sync</code> en
            kijk in de serverconsole.
          </p>
        </section>
      ) : register.rows.length === 0 ? (
        <section className="layer">
          <p className="empty-note">
            Nog geen tracks in de bibliotheek -- start een sync op{" "}
            <Link href="/spotify" className="accent-text">
              /spotify
            </Link>
            .
          </p>
        </section>
      ) : (
        <TrackRegister rows={register.rows} artistCount={register.artistCount} linkBpm={bpm} linkAlbum={album} />
      )}
    </main>
  );
}

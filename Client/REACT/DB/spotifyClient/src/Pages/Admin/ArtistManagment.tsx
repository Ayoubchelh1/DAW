import { useEffect, useState } from "react";
import type { GETArtist } from "../../APIManagement/Artists/Interfaces/Artists";
import { ENV } from "../../Config/env";

const ArtistManagment = () => {
    const [artists, setArtists] = useState<GETArtist[]>([]);
    const [, setCountries] = useState<{ id: string; name: string }[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const apiBaseUrl = ENV.API_BASE_URL.replace(/\/+$/, "");

    useEffect(() => {
        async function carregarArtistes() {
            try {
                const [artistsResponse, countriesResponse] = await Promise.all([
                    fetch(`${apiBaseUrl}/artists`),
                    fetch(`${apiBaseUrl}/countries`)
                ]);
                if (!artistsResponse.ok) {
                    throw new Error(`Error carregant els artistes (${artistsResponse.status}).`);
                }
                if (!countriesResponse.ok) {
                    throw new Error(`Error carregant els països (${countriesResponse.status}).`);
                }

                setArtists(await artistsResponse.json() as GETArtist[]);
                setCountries(await countriesResponse.json() as { id: string; name: string }[]);
            } catch (error) {
                setError(
                    error instanceof Error ? error.message : "No s'han pogut carregar les dades."
                );
            } finally {
                setLoading(false);
            }
        }

        void carregarArtistes();
    }, [apiBaseUrl]);

    return (
        <main>
            <h1>Gestió d'artistes</h1>
            {loading ? (
                <p>Carregant artistes...</p>
            ) : error ? (
                <p role="alert">{error}</p>
            ) : artists.length > 0 ? (
                <ul>
                    {artists.map((artist) => (
                        <li key={artist.id}>
                            {artist.name}
                        </li>
                    ))}
                </ul>
            ) : (
                <p>No hi ha artistes.</p>
            )}
        </main>
    );
};

export default ArtistManagment;

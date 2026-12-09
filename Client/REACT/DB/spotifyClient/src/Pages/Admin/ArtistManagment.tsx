import { useEffect, useState } from "react";
import type { GETArtist } from "../../APIManagement/Artists/Interfaces/Artists";
import { ENV } from "../../Config/env";

const ArtistManagment = () => {
    const [artists, setArtists] = useState<GETArtist[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const apiBaseUrl = ENV.API_BASE_URL.replace(/\/+$/, "");

    useEffect(() => {
        async function carregarArtistes() {
            try {
                const response = await fetch(`${apiBaseUrl}/artists`);
                if (!response.ok) {
                    throw new Error(`Error carregant els artistes (${response.status}).`);
                }

                const dades: GETArtist[] = await response.json() as GETArtist[];
                setArtists(dades);
            } catch (error) {
                setError(
                    error instanceof Error ? error.message : "No s'han pogut carregar els artistes."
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

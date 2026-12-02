import { useEffect, useState } from "react";
import type { GETPlaylist } from "../../APIManagement/Playlists/Interfaces/Playlist";
import { ENV } from "../../Config/env";
import { getUser } from "../../Data/user";

const Playlists = () => {
    const [playlists, setPlaylists] = useState<GETPlaylist[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const apiBaseUrl = ENV.API_BASE_URL.replace(/\/+$/, "");

    useEffect(() => {
        let actiu = true;

        async function carregarLlistes() {
            try {
                const userId = await getUser();
                const response = await fetch(`${apiBaseUrl}/playlists`);
                if (!response.ok) {
                    throw new Error(`Error carregant les llistes (${response.status}).`);
                }

                const dades: GETPlaylist[] = await response.json() as GETPlaylist[];
                if (actiu) {
                    setPlaylists(dades.filter((llista) => llista.userId === userId));
                }
            } catch (error) {
                if (actiu) {
                    setError(error instanceof Error ? error.message : "No s'han pogut carregar les llistes.");
                }
            } finally {
                if (actiu) {
                    setLoading(false);
                }
            }
        }

        void carregarLlistes();
        return () => {
            actiu = false;
        };
    }, [apiBaseUrl]);

    return (
        <main>
            <h1>Llistes de reproducció</h1>
            {loading && <p>Carregant les llistes...</p>}
            {error && <p role="alert">{error}</p>}
            {!error && !loading && playlists.length === 0 && <p>No tens cap llista de reproducció.</p>}
            <ul>
                {playlists.map((playlist) => <li key={playlist.id}>{playlist.title}</li>)}
            </ul>
        </main>
    );
};

export default Playlists;

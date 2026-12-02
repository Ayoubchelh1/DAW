import { useEffect, useState, type SubmitEvent } from "react";
import type { GETPlaylist } from "../../APIManagement/Playlists/Interfaces/Playlist";
import { PostPlaylist } from "../../APIManagement/Playlists/PostPlaylist";
import PlaylistList from "../../components/Playlists/PlaylistList";
import { ENV } from "../../Config/env";
import { getUser } from "../../Data/user";

const Playlists = () => {
    const [playlists, setPlaylists] = useState<GETPlaylist[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [selectedPlaylistId, setSelectedPlaylistId] = useState<string | null>(null);
    const [playlistTitle, setPlaylistTitle] = useState("");
    const [creatingPlaylist, setCreatingPlaylist] = useState(false);
    const [refreshKey, setRefreshKey] = useState(0);
    const apiBaseUrl = ENV.API_BASE_URL.replace(/\/+$/, "");

    async function crearPlaylist(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        setCreatingPlaylist(true);

        try {
            const userId = await getUser();
            await PostPlaylist({ title: playlistTitle.trim(), userId });
            setPlaylistTitle("");
            setRefreshKey((key) => key + 1);
        } catch (error) {
            console.error("No s'ha pogut crear la playlist.", error);
        } finally {
            setCreatingPlaylist(false);
        }
    }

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
    }, [apiBaseUrl, refreshKey]);

    return (
        <main>
            <h1>Llistes de reproducció</h1>
            {loading && <p>Carregant les llistes...</p>}
            <form onSubmit={crearPlaylist}>
                <input
                    type="text"
                    value={playlistTitle}
                    onChange={(event) => setPlaylistTitle(event.target.value)}
                    placeholder="Nom de la playlist"
                    required
                />
                <button type="submit" disabled={!playlistTitle.trim() || creatingPlaylist}>
                    Crear
                </button>
            </form>
            <PlaylistList
                playlists={playlists}
                error={error}
                selectedPlaylistId={selectedPlaylistId}
                onSelectPlaylist={setSelectedPlaylistId}
            />
        </main>
    );
};

export default Playlists;

import { useEffect, useState } from "react";
import type { GETPlaylist } from "../../APIManagement/Playlists/Interfaces/Playlist";
import { DeletePlaylist } from "../../APIManagement/Playlists/DeletePlaylist";
import { ENV } from "../../Config/env";

const PlaylistManagment = () => {
    const [playlists, setPlaylists] = useState<GETPlaylist[]>([]);
    const [deleteError, setDeleteError] = useState<string | null>(null);
    const apiBaseUrl = ENV.API_BASE_URL.replace(/\/+$/, "");

    async function eliminarPlaylist(playlistId: string) {
        setDeleteError(null);

        try {
            await DeletePlaylist(playlistId);
            setPlaylists((llistes) => llistes.filter((llista) => llista.id !== playlistId));
        } catch (error) {
            setDeleteError(
                error instanceof Error ? error.message : "No s'ha pogut eliminar la llista."
            );
        }
    }

    useEffect(() => {
        async function carregarPlaylists() {
            try {
                const response = await fetch(`${apiBaseUrl}/playlists`);
                if (!response.ok) {
                    throw new Error(`Error carregant les llistes (${response.status}).`);
                }

                const dades: GETPlaylist[] = await response.json() as GETPlaylist[];
                setPlaylists(dades);
            } catch (error) {
                console.error("No s'han pogut carregar les llistes.", error);
            }
        }

        void carregarPlaylists();
    }, [apiBaseUrl]);

    return (
        <main>
            <h1>Gestió de llistes de reproducció</h1>
            {deleteError && <p role="alert">{deleteError}</p>}
            <ul>
                {playlists.map((playlist) => (
                    <li key={playlist.id}>
                        {playlist.title} - {playlist.userEmail}{" "}
                        <button type="button" onClick={() => void eliminarPlaylist(playlist.id)}>
                            Eliminar
                        </button>
                    </li>
                ))}
            </ul>
        </main>
    );
};

export default PlaylistManagment;

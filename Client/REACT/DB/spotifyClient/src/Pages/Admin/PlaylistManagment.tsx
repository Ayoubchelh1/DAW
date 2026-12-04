import { useEffect, useState } from "react";
import type { GETPlaylist } from "../../APIManagement/Playlists/Interfaces/Playlist";
import { ENV } from "../../Config/env";

const PlaylistManagment = () => {
    const [playlists, setPlaylists] = useState<GETPlaylist[]>([]);
    const apiBaseUrl = ENV.API_BASE_URL.replace(/\/+$/, "");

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
            <ul>
                {playlists.map((playlist) => (
                    <li key={playlist.id}>
                        {playlist.title} - {playlist.userId}
                    </li>
                ))}
            </ul>
        </main>
    );
};

export default PlaylistManagment;

import { useCallback, useEffect, useState } from "react";
import type { GETPlaylist } from "../../APIManagement/Playlists/Interfaces/Playlist";
import { DeletePlaylistTrack } from "../../APIManagement/Playlists/DeletePlaylistTrack";
import type { GETTrack } from "../../APIManagement/Tracks/Interfaces/Track";
import { ENV } from "../../Config/env";
import PlaylistTracks from "./PlaylistTracks";

interface PlaylistListProps {
    playlists: GETPlaylist[];
    error: string | null;
    selectedPlaylistId: string | null;
    onSelectPlaylist: (playlistId: string | null) => void;
    onDeletePlaylist?: (playlistId: string) => void;
    deletingPlaylistId?: string | null;
    refreshKey?: number;
}

function PlaylistList({
    playlists,
    error,
    selectedPlaylistId,
    onSelectPlaylist,
    onDeletePlaylist,
    deletingPlaylistId = null,
    refreshKey = 0
}: PlaylistListProps) {
    const [selectedTracks, setSelectedTracks] = useState<GETTrack[]>([]);
    const [tracksError, setTracksError] = useState<string | null>(null);
    const [loadingTracks, setLoadingTracks] = useState(false);

    const carregarCancons = useCallback(async (playlistId: string) => {
        setSelectedTracks([]);
        setTracksError(null);
        setLoadingTracks(true);

        try {
            const response = await fetch(`${ENV.API_BASE_URL}/playlisttracks/playlist/${playlistId}`);
            if (!response.ok) {
                throw new Error(`Error carregant les cançons (${response.status}).`);
            }

            const data: GETTrack[] = await response.json() as GETTrack[];
            setSelectedTracks(data);
        } catch (error) {
            setTracksError(
                error instanceof Error ? error.message : "No s'han pogut carregar les cançons d'aquesta llista."
            );
        } finally {
            setLoadingTracks(false);
        }
    }, []);

    useEffect(() => {
        if (!selectedPlaylistId) {
            setSelectedTracks([]);
            setTracksError(null);
            setLoadingTracks(false);
            return;
        }

        void carregarCancons(selectedPlaylistId);
    }, [selectedPlaylistId, carregarCancons, refreshKey]);

    function selectPlaylist(playlistId: string) {
        if (selectedPlaylistId === playlistId) {
            onSelectPlaylist(null);
            return;
        }

        onSelectPlaylist(playlistId);
    }

    async function removeTrack(trackId: string) {
        if (!selectedPlaylistId) {
            return;
        }

        try {
            await DeletePlaylistTrack(selectedPlaylistId, trackId);
            setSelectedTracks((tracks) => tracks.filter((track) => track.id !== trackId));
        } catch (error) {
            console.error("No s'ha pogut treure la cançó de la playlist.", error);
        }
    }

    return (
        <>
            <section className="playlist-list" aria-labelledby="playlist-list-title">
                <h2 id="playlist-list-title">Llistes de reproducció</h2>
                {error ? (
                    <p role="alert">{error}</p>
                ) : playlists.length > 0 ? (
                    <ul>
                        {playlists.map((playlist) => {
                            const isSelected = selectedPlaylistId === playlist.id;

                            return (
                                <li key={playlist.id}>
                                    {playlist.title}{" "}
                                    <button
                                        type="button"
                                        aria-pressed={isSelected}
                                        aria-expanded={isSelected}
                                        aria-controls={`playlist-tracks-${playlist.id}`}
                                        onClick={() => selectPlaylist(playlist.id)}
                                    >
                                        {isSelected ? "Seleccionada" : "Selecciona"}
                                    </button>
                                    {onDeletePlaylist && (
                                        <>
                                            {" "}
                                            <button
                                                type="button"
                                                aria-label={`Eliminar ${playlist.title}`}
                                                disabled={deletingPlaylistId !== null}
                                                onClick={() => onDeletePlaylist(playlist.id)}
                                            >
                                                {deletingPlaylistId === playlist.id ? "Eliminant..." : "Eliminar"}
                                            </button>
                                        </>
                                    )}
                                </li>
                            );
                        })}
                    </ul>
                ) : (
                    <p>No hi ha llistes de reproducció desades.</p>
                )}
            </section>
            {selectedPlaylistId && (
                <PlaylistTracks
                    playlistId={selectedPlaylistId}
                    playlistTitle={playlists.find((playlist) => playlist.id === selectedPlaylistId)?.title ?? ""}
                    tracks={selectedTracks}
                    error={tracksError}
                    loading={loadingTracks}
                    onRemoveTrack={(trackId) => void removeTrack(trackId)}
                />
            )}
        </>
    );
}

export default PlaylistList;

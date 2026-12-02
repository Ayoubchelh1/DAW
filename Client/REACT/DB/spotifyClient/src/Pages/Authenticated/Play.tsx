import { useState, useEffect } from "react";
import type { AddHistory } from "../../APIManagement/History/Interfaces/HistoryCreate";
import type { GETPlaylist } from "../../APIManagement/Playlists/Interfaces/Playlist";
import type { GETTrack } from "../../APIManagement/Tracks/Interfaces/Track";
import PlaylistList from "../../components/Playlists/PlaylistList";
import Reproduint from "../../components/Reproduint/Reproduint";
import ListSongs from "../../components/Songs/ListSongs";
import SongCard from "../../components/Songs/SongCard";
import type { TrackView } from "../../components/Songs/Types/TrackView";
import { ENV } from "../../Config/env";
import { getUser } from "../../Data/user";

interface LikeSummary {
    totalLikes: number;
    userLike: number | null;
}

const Play = () => {
    const [userId, setUserId] = useState<string | null>(null);
    const [userError, setUserError] = useState<string | null>(null);
    const [tracks, setTracks] = useState<GETTrack[]>([]);
    const [tracksError, setTracksError] = useState<string | null>(null);
    const [playlists, setPlaylists] = useState<GETPlaylist[]>([]);
    const [playlistsError, setPlaylistsError] = useState<string | null>(null);
    const [selectedPlaylistId, setSelectedPlaylistId] = useState<string | null>(null);
    const [playlistRefreshKey, setPlaylistRefreshKey] = useState(0);
    const [track, setTrack] = useState<TrackView>({
        id: "",
        title: "",
        artist: "",
        duration: 0,
        reproduccions: 0,
        likes: { like: false, totalLikes: 0 }
    });
    const [likesError, setLikesError] = useState<string | null>(null);
    const [likesSaving, setLikesSaving] = useState(false);
    const [playlistAddError, setPlaylistAddError] = useState<string | null>(null);
    const [playlistAddMessage, setPlaylistAddMessage] = useState<string | null>(null);
    const [playlistAddSaving, setPlaylistAddSaving] = useState(false);
    const [volum, setVolum] = useState(10);
    const [playingSongTitle, setPlayingSongTitle] = useState<string | null>(null);
    const apiBaseUrl = ENV.API_BASE_URL.replace(/\/+$/, "");
    const likesApiUrl = `${apiBaseUrl}/likes`;


    async function carregarDadesTrack() {
        try {
            const resposta: Response = await fetch(`${apiBaseUrl}/tracks`);
            if (!resposta.ok) {
                throw new Error(`Error carregant les cançons (${resposta.status}).`);
            }

            const listTrack: GETTrack[] = await resposta.json() as GETTrack[];
            setTracks(listTrack);
            if (listTrack.length > 0) {
                setTrack((currentTrack) => currentTrack.id ? currentTrack : getRandomTrack(listTrack));
            }
        } catch (error) {
            setTracksError(
                error instanceof Error ? error.message : "No s'han pogut carregar les cançons."
            );
        }
    }

    async function carregarPlaylists() {
        try {
            const resposta: Response = await fetch(`${apiBaseUrl}/playlists`);
            if (!resposta.ok) {
                throw new Error(`Error carregant les llistes (${resposta.status}).`);
            }

            const dades: GETPlaylist[] = await resposta.json() as GETPlaylist[];
            setPlaylists(dades);
        } catch (error) {
            setPlaylistsError(
                error instanceof Error
                    ? error.message
                    : "No s'han pogut carregar les llistes de reproducció."
            );
        }
    }

    async function addTrackToPlaylist(selectedTrack: GETTrack) {
        if (!selectedPlaylistId) {
            setPlaylistAddError("Primer selecciona una llista de reproducció.");
            return;
        }

        setPlaylistAddError(null);
        setPlaylistAddMessage(null);
        setPlaylistAddSaving(true);

        try {
            const response = await fetch(`${apiBaseUrl}/playlisttracks`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    playlistId: selectedPlaylistId,
                    trackId: selectedTrack.id
                })
            });

            if (response.status === 409) {
                throw new Error("Aquesta cançó ja és dins la llista.");
            }
            if (!response.ok) {
                throw new Error(`No s'ha pogut afegir la cançó (${response.status}).`);
            }

            setPlaylistAddMessage(`S'ha afegit "${selectedTrack.title}" a la llista.`);
            setPlaylistRefreshKey(playlistRefreshKey + 1);
        } catch (error) {
            setPlaylistAddError(
                error instanceof Error ? error.message : "No s'ha pogut afegir la cançó a la llista."
            );
        } finally {
            setPlaylistAddSaving(false);
        }
    }

    useEffect(
        () => {
            carregarDadesTrack();
            carregarPlaylists();
        }, []);

    useEffect(() => {
        let active = true;

        async function carregarUsuari() {
            try {
                const id = await getUser();
                if (active) {
                    setUserId(id);
                }
            } catch (error) {
                if (active) {
                    setUserError(error instanceof Error ? error.message : "No s'ha pogut carregar l'usuari.");
                }
            }
        }

        void carregarUsuari();
        return () => {
            active = false;
        };
    }, []);

    useEffect(() => {
        if (!track.id || !userId) {
            return;
        }

        let active = true;
        const trackId = track.id;
        const currentUserId = userId;
        setLikesError(null);

        async function carregarLikes() {
            try {
                const resposta = await fetch(
                    `${likesApiUrl}/track/${trackId}?user_id=${encodeURIComponent(currentUserId)}`
                );
                if (!resposta.ok) {
                    throw new Error(`Error carregant els likes (${resposta.status}).`);
                }

                const summary: LikeSummary = await resposta.json() as LikeSummary;
                if (active) {
                    setTrack((currentTrack) => currentTrack.id === trackId
                        ? {
                            ...currentTrack,
                            likes: { like: summary.userLike === 1, totalLikes: summary.totalLikes }
                        }
                        : currentTrack);
                }
            } catch (error) {
                if (active) {
                    setLikesError(error instanceof Error ? error.message : "No s'han pogut carregar els likes.");
                }
            }
        }

        carregarLikes();
        return () => {
            active = false;
        };
    }, [track.id, userId]);


    function pujarVolum() {
        setVolum((volumActual) => Math.min(volumActual + 1, 100));
    }

    function baixarVolum() {
        setVolum((volumActual) => Math.max(volumActual - 1, 0));
    }

    async function incrementarReproduccions(trackId: string = track.id) {
        if (!userId) {
            console.error("No s'ha pogut desar la cançó a l'historial: no s'ha carregat l'usuari.");
            return false;
        }

        const newHistory: AddHistory = {
            user: userId,
            track: trackId
        }

        try {
            const response = await fetch(`${apiBaseUrl}/tracks/user/history`, {
                method: "POST",
                headers: {
                    "Content-type": "application/json"
                },
                body: JSON.stringify(newHistory)
            });
            if (!response.ok) {
                throw new Error(`Error afegint la cançó a l'historial (${response.status}).`);
            }

            setTrack((currentTrack) => currentTrack.id === trackId
                ? { ...currentTrack, reproduccions: currentTrack.reproduccions + 1 }
                : currentTrack);
            return true;
        } catch (error) {
            console.error("No s'ha pogut desar la cançó a l'historial.", error);
            return false;
        }
    }


    function togglePlaying() {
        if (!track.id) {
            return;
        }

        if (playingSongTitle === track.title) {
            setPlayingSongTitle(null);
            return;
        }

        setPlayingSongTitle(track.title);
        incrementarReproduccions();
    }

    function playTrack(selectedTrack: GETTrack) {
        setTrack((previousTrack) => {
            const isSameTrackId = previousTrack.id === selectedTrack.id;

            return {
                ...selectedTrack,
                reproduccions: isSameTrackId ? previousTrack.reproduccions : 0,
                likes: isSameTrackId
                    ? previousTrack.likes
                    : { like: false, totalLikes: selectedTrack.totalLikes }
            };
        });
        setPlayingSongTitle(selectedTrack.title);
        void incrementarReproduccions(selectedTrack.id);
    }

    function stopPlaying() {
        setPlayingSongTitle(null);
    }

    function reset() {
        setTrack((prev) => ({
            ...prev,
            reproduccions: 0
        }));
    }

    function getRandomTrack(trackList: GETTrack[] = tracks): TrackView {
        const randomIndex: number = Math.floor(Math.random() * trackList.length);
        const randomTrack = trackList[randomIndex];
        if (!randomTrack) {
            return {
                id: "",
                title: "",
                artist: "",
                duration: 0,
                reproduccions: 0,
                likes: { like: false, totalLikes: 0 }
            };
        }

        return {
            ...randomTrack,
            reproduccions: Math.floor(Math.random() * 10205),
            likes: {
                like: false,
                totalLikes: randomTrack.totalLikes
            }
        };
    }


    async function gestionarLikes() {
        if (!track.id || !userId || likesSaving) {
            return;
        }

        const trackId = track.id;
        const likeTrack = track.likes.like ? -1 : 1;
        setLikesSaving(true);
        setLikesError(null);

        try {
            const response = await fetch(likesApiUrl, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ user: userId, track: trackId, likeTrack })
            });
            if (!response.ok) {
                throw new Error(`Error desant el like (${response.status}).`);
            }

            const summaryResponse = await fetch(
                `${likesApiUrl}/track/${trackId}?user_id=${encodeURIComponent(userId)}`
            );
            if (!summaryResponse.ok) {
                throw new Error(`Error carregant els likes (${summaryResponse.status}).`);
            }

            const summary: LikeSummary = await summaryResponse.json() as LikeSummary;
            setTrack((currentTrack) => currentTrack.id === trackId
                ? {
                    ...currentTrack,
                    likes: { like: summary.userLike === 1, totalLikes: summary.totalLikes }
                }
                : currentTrack);
        } catch (error) {
            setLikesError(error instanceof Error ? error.message : "No s'ha pogut desar el like.");
        } finally {
            setLikesSaving(false);
        }
    }

    function handleClickRandom() {
        if (tracks.length === 0) {
            return;
        }

        const randomTrack = getRandomTrack();
        setTrack((previousTrack) => previousTrack.id === randomTrack.id
            ? { ...randomTrack, likes: previousTrack.likes }
            : randomTrack);
        setPlayingSongTitle(null);
    }




    return (
        <>

            <main>
                <div className="library-panels">
                    <div className="song-list">
                        {
                            tracks.length ?
                                <table>
                                    <thead>
                                        <title>ListSongs</title>
                                    </thead>
                                    <tbody>
                                        <ListSongs
                                            tracks={tracks}
                                            playTrack={playTrack}
                                            addToPlaylist={selectedPlaylistId ? addTrackToPlaylist : undefined}
                                            addDisabled={playlistAddSaving}
                                        />
                                    </tbody>
                                </table>
                                : <p>No tracks avaiable</p>
                        }
                    </div>
                    <PlaylistList
                        playlists={playlists}
                        error={playlistsError}
                        selectedPlaylistId={selectedPlaylistId}
                        onSelectPlaylist={setSelectedPlaylistId}
                        refreshKey={playlistRefreshKey}
                    />
                </div>
                {playlistAddError && <p role="alert">{playlistAddError}</p>}
                {playlistAddMessage && <p role="status">{playlistAddMessage}</p>}
                {track.id
                    ? <SongCard trackInfo={track} play={togglePlaying} reset={() => reset()} like={() => gestionarLikes()} likeDisabled={likesSaving} />
                    : <p role={tracksError ? "alert" : undefined}>
                        {tracksError ?? "Esperant les cançons del servidor..."}
                    </p>}
                {likesError && <p role="alert">{likesError}</p>}
                {userError && <p role="alert">{userError}</p>}
                <hr></hr>
                <Reproduint
                    volum={volum}
                    pujarVolum={pujarVolum}
                    baixarVolum={baixarVolum}
                    playingSongTitle={playingSongTitle}
                    stopPlaying={stopPlaying}
                />
                <p><button onClick={handleClickRandom}>Random</button></p>
            </main>
        </>
    )
}

export default Play;
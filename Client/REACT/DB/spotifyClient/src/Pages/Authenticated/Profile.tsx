import { useEffect, useState } from "react";
import type { GETHistory } from "../../APIManagement/History/Interfaces/HistoryCreate";
import type { GETPlaylist } from "../../APIManagement/Playlists/Interfaces/Playlist";
import type { GETTrack } from "../../APIManagement/Tracks/Interfaces/Track";
import { ENV } from "../../Config/env";
import { getUser } from "../../Data/user";

const Profile = () => {
    const [historial, setHistorial] = useState<GETHistory[]>([]);
    const [cancons, setCancons] = useState<GETTrack[]>([]);
    const [llistes, setLlistes] = useState<GETPlaylist[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [carregant, setCarregant] = useState(true);
    const apiBaseUrl = ENV.API_BASE_URL.replace(/\/+$/, "");

    useEffect(() => {
        let actiu = true;

        async function carregarDades() {
            try {
                const userId = await getUser();

                const respostaHistorial = await fetch(
                    `${apiBaseUrl}/history/user/${encodeURIComponent(userId)}`
                );
                if (!respostaHistorial.ok) {
                    throw new Error(`Error carregant l'historial (${respostaHistorial.status}).`);
                }
                const dadesHistorial: GETHistory[] = await respostaHistorial.json() as GETHistory[];

                const respostaCancons = await fetch(`${apiBaseUrl}/tracks`);
                if (!respostaCancons.ok) {
                    throw new Error(`Error carregant les cançons (${respostaCancons.status}).`);
                }
                const dadesCancons: GETTrack[] = await respostaCancons.json() as GETTrack[];

                const respostaLlistes = await fetch(`${apiBaseUrl}/playlists`);
                if (!respostaLlistes.ok) {
                    throw new Error(`Error carregant les llistes (${respostaLlistes.status}).`);
                }
                const dadesLlistes: GETPlaylist[] = await respostaLlistes.json() as GETPlaylist[];

                if (actiu) {
                    setHistorial(dadesHistorial);
                    setCancons(dadesCancons);
                    setLlistes(dadesLlistes.filter((llista) => llista.userId === userId));
                }
            } catch (error) {
                if (actiu) {
                    setError(error instanceof Error ? error.message : "No s'han pogut carregar les dades.");
                }
            } finally {
                if (actiu) {
                    setCarregant(false);
                }
            }
        }

        void carregarDades();
        return () => {
            actiu = false;
        };
    }, [apiBaseUrl]);

    return (
        <main>
            <h1>Perfil d'usuari</h1>
            {error && <p role="alert">{error}</p>}
            {carregant && <p>Carregant el perfil...</p>}

            <section>
                <h2>Historial</h2>
                {historial.length > 0 ? (
                    <ul>
                        {historial.map((registre) => {
                            const canco = cancons.find((item) => item.id === registre.track);
                            return (
                                <li key={registre.id}>
                                    {canco ? `${canco.title} - ${canco.artist}` : "Cançó no trobada"}
                                </li>
                            );
                        })}
                    </ul>
                ) : (
                    !error && !carregant && <p>Encara no has escoltat cap cançó.</p>
                )}
            </section>

            <section>
                <h2>Llistes de reproducció</h2>
                {llistes.length > 0 ? (
                    <ul>
                        {llistes.map((llista) => <li key={llista.id}>{llista.title}</li>)}
                    </ul>
                ) : (
                    !error && !carregant && <p>No tens cap llista de reproducció.</p>
                )}
            </section>
        </main>
    );
};

export default Profile;

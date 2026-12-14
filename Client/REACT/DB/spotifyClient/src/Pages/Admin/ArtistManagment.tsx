import { useEffect, useState } from "react";
import type { GETArtist } from "../../APIManagement/Artists/Interfaces/Artists";
import type { ArtistCreate } from "../../APIManagement/Artists/Interfaces/ArtistCreate";
import { PostArtist } from "../../APIManagement/Artists/PostArtist";
import AddArtistForm from "../../components/Artists/AddArtistForm";
import EditArtistForm from "../../components/Artists/EditArtistForm";
import { PutArtist } from "../../APIManagement/Artists/PutArtist";
import { ENV } from "../../Config/env";

const ArtistManagment = () => {
    const [artists, setArtists] = useState<GETArtist[]>([]);
    const [countries, setCountries] = useState<{ id: string; name: string }[]>([]);
    const [artistToEdit, setArtistToEdit] = useState<GETArtist | null>(null);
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

    async function afegirArtista(artist: ArtistCreate): Promise<void> {
        setError(null);

        try {
            const response = await PostArtist(artist);
            if (!response.ok) {
                const resultat: { message?: string } = await response.json() as { message?: string };
                throw new Error(resultat.message ?? `Error afegint l'artista (${response.status}).`);
            }

            const artistsResponse = await fetch(`${apiBaseUrl}/artists`);
            if (!artistsResponse.ok) {
                throw new Error(`L'artista s'ha desat, però no s'ha pogut actualitzar el llistat (${artistsResponse.status}).`);
            }

            setArtists(await artistsResponse.json() as GETArtist[]);
        } catch (error) {
            setError(error instanceof Error ? error.message : "No s'ha pogut afegir l'artista.");
        }
    }

    async function editarArtista(artist: ArtistCreate): Promise<void> {
        if (!artistToEdit) {
            return;
        }

        setError(null);
        try {
            const response = await PutArtist(artistToEdit.id, artist);
            if (!response.ok) {
                const resultat: { message?: string } = await response.json() as { message?: string };
                throw new Error(resultat.message ?? `Error editant l'artista (${response.status}).`);
            }

            const artistsResponse = await fetch(`${apiBaseUrl}/artists`);
            if (!artistsResponse.ok) {
                throw new Error(`L'artista s'ha desat, però no s'ha pogut actualitzar el llistat (${artistsResponse.status}).`);
            }

            setArtists(await artistsResponse.json() as GETArtist[]);
            setArtistToEdit(null);
        } catch (error) {
            setError(error instanceof Error ? error.message : "No s'ha pogut editar l'artista.");
        }
    }

    return (
        <main>
            <h1>Gestió d'artistes</h1>
            <AddArtistForm countries={countries} submit={afegirArtista} />
            {artistToEdit && (
                <EditArtistForm
                    key={artistToEdit.id}
                    artist={artistToEdit}
                    countries={countries}
                    submit={editarArtista}
                    cancel={() => setArtistToEdit(null)}
                />
            )}
            {loading ? (
                <p>Carregant artistes...</p>
            ) : error ? (
                <p role="alert">{error}</p>
            ) : artists.length > 0 ? (
                <ul>
                    {artists.map((artist) => (
                        <li key={artist.id}>
                            {artist.name}
                            <button type="button" onClick={() => setArtistToEdit(artist)}>
                                Edita
                            </button>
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

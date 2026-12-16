import { useEffect, useState } from "react";
import type { GETHistory } from "../../APIManagement/History/Interfaces/HistoryCreate";
import { GetHistory } from "../../APIManagement/History/GetHistory";
import type { GETTrack } from "../../APIManagement/Tracks/Interfaces/Track";
import type { GETUser } from "../../APIManagement/Users/Interfaces/Users";
import { GetUsers } from "../../APIManagement/Users/GetUsers";
import { ENV } from "../../Config/env";

const HistoryManagment = () => {
    const [history, setHistory] = useState<GETHistory[]>([]);
    const [users, setUsers] = useState<GETUser[]>([]);
    const [tracks, setTracks] = useState<GETTrack[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const apiBaseUrl = ENV.API_BASE_URL.replace(/\/+$/, "");

    useEffect(() => {
        async function carregarHistorial() {
            try {
                const [historyRecords, userRecords, tracksResponse] = await Promise.all([
                    GetHistory(),
                    GetUsers(),
                    fetch(`${apiBaseUrl}/tracks`)
                ]);
                if (!tracksResponse.ok) {
                    throw new Error(`Error carregant les cançons (${tracksResponse.status}).`);
                }

                setHistory(historyRecords);
                setUsers(userRecords);
                setTracks(await tracksResponse.json() as GETTrack[]);
            } catch (error) {
                setError(error instanceof Error ? error.message : "No s'ha pogut carregar l'historial.");
            } finally {
                setLoading(false);
            }
        }

        void carregarHistorial();
    }, [apiBaseUrl]);

    return (
        <main>
            <h1>Historial global</h1>
            {error && <p role="alert">{error}</p>}
            {loading ? (
                <p>Carregant l'historial...</p>
            ) : history.length > 0 ? (
                <table>
                    <thead>
                        <tr>
                            <th>Data</th>
                            <th>Usuari</th>
                            <th>Cançó</th>
                            <th>Artista</th>
                        </tr>
                    </thead>
                    <tbody>
                        {history.map((record) => {
                            const user = users.find((item) => item.id === record.user);
                            const track = tracks.find((item) => item.id === record.track);

                            return (
                                <tr key={record.id}>
                                    <td>{new Date(record.date).toLocaleString()}</td>
                                    <td>{user?.email ?? record.user}</td>
                                    <td>{track?.title ?? record.track}</td>
                                    <td>{track?.artist ?? "—"}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            ) : (
                <p>No hi ha reproduccions a l'historial.</p>
            )}
        </main>
    );
};

export default HistoryManagment;

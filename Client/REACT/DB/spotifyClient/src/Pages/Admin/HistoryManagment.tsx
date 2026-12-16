import { useEffect, useState } from "react";
import type { GETHistory } from "../../APIManagement/History/Interfaces/HistoryCreate";
import { GetHistory } from "../../APIManagement/History/GetHistory";
import type { GETUser } from "../../APIManagement/Users/Interfaces/Users";
import { GetUsers } from "../../APIManagement/Users/GetUsers";

const HistoryManagment = () => {
    const [history, setHistory] = useState<GETHistory[]>([]);
    const [users, setUsers] = useState<GETUser[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function carregarHistorial() {
            try {
                const [historyRecords, userRecords] = await Promise.all([GetHistory(), GetUsers()]);
                setHistory(historyRecords);
                setUsers(userRecords);
            } catch (error) {
                setError(error instanceof Error ? error.message : "No s'ha pogut carregar l'historial.");
            } finally {
                setLoading(false);
            }
        }

        void carregarHistorial();
    }, []);

    return (
        <main>
            <h1>Historial global</h1>
            {error && <p role="alert">{error}</p>}
            {loading ? (
                <p>Carregant l'historial...</p>
            ) : history.length > 0 ? (
                <ul>
                    {history.map((record) => (
                        <li key={record.id}>
                            {new Date(record.date).toLocaleString()} — {users.find((user) => user.id === record.user)?.email ?? record.user} — {record.track}
                        </li>
                    ))}
                </ul>
            ) : (
                <p>No hi ha reproduccions a l'historial.</p>
            )}
        </main>
    );
};

export default HistoryManagment;

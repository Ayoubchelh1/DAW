import { useEffect, useState } from "react";
import type { GETUser } from "../../APIManagement/Users/Interfaces/Users";
import { GetUsers } from "../../APIManagement/Users/GetUsers";

const UserManagment = () => {
    const [users, setUsers] = useState<GETUser[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function carregarUsuaris() {
            try {
                setUsers(await GetUsers());
            } catch (error) {
                setError(error instanceof Error ? error.message : "No s'han pogut carregar els usuaris.");
            } finally {
                setLoading(false);
            }
        }

        void carregarUsuaris();
    }, []);

    return (
        <main>
            <h1>Gestió d'usuaris</h1>
            {error && <p role="alert">{error}</p>}
            {loading ? (
                <p>Carregant usuaris...</p>
            ) : users.length > 0 ? (
                <ul>
                    {users.map((user) => (
                        <li key={user.id}>{user.email}</li>
                    ))}
                </ul>
            ) : (
                <p>No hi ha usuaris.</p>
            )}
        </main>
    );
};

export default UserManagment;

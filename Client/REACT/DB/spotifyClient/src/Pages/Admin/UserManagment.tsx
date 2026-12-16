import { useEffect, useState } from "react";
import type { GETUser } from "../../APIManagement/Users/Interfaces/Users";
import { DeleteUser } from "../../APIManagement/Users/DeleteUser";
import { GetUsers } from "../../APIManagement/Users/GetUsers";

const UserManagment = () => {
    const [users, setUsers] = useState<GETUser[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    async function eliminarUsuari(userId: string): Promise<void> {
        setError(null);

        try {
            await DeleteUser(userId);
            setUsers((usuaris) => usuaris.filter((usuari) => usuari.id !== userId));
        } catch (error) {
            setError(error instanceof Error ? error.message : "No s'ha pogut eliminar l'usuari.");
        }
    }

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
                        <li key={user.id}>
                            {user.email}{" "}
                            <button type="button" onClick={() => void eliminarUsuari(user.id)}>
                                Eliminar
                            </button>
                        </li>
                    ))}
                </ul>
            ) : (
                <p>No hi ha usuaris.</p>
            )}
        </main>
    );
};

export default UserManagment;

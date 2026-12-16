import { ENV } from "../../Config/env";

export async function DeleteUser(id: string): Promise<void> {
    const apiBaseUrl = ENV.API_BASE_URL.replace(/\/+$/, "");
    const response = await fetch(`${apiBaseUrl}/users/${id}`, {
        method: "DELETE"
    });

    if (!response.ok) {
        throw new Error(`Error eliminant l'usuari (${response.status}).`);
    }
}

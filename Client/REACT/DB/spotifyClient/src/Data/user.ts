import { ENV } from "../Config/env";

export async function getUser(): Promise<string> {
    const apiBaseUrl = ENV.API_BASE_URL.replace(/\/+$/, "");
    const response = await fetch(`${apiBaseUrl}/users`);
    if (!response.ok) {
        throw new Error(`Error carregant l'usuari (${response.status}).`);
    }

    const users: { id: string }[] = await response.json() as { id: string }[];
    if (users.length !== 1) {
        throw new Error("La base de dades ha de tenir exactament un usuari.");
    }

    return users[0].id;
}

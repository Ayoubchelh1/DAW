import { ENV } from "../Config/env";

const userIdProves = "1C1DA739-8ABA-461B-B38B-701C25A3AB59";

export async function getUser(): Promise<string> {
    const apiBaseUrl = ENV.API_BASE_URL.replace(/\/+$/, "");
    const response = await fetch(`${apiBaseUrl}/users`);
    if (!response.ok) {
        throw new Error(`Error carregant l'usuari (${response.status}).`);
    }

    const users: { id: string }[] = await response.json() as { id: string }[];
    const user = users.find((item) => item.id === userIdProves);
    if (!user) {
        throw new Error(`No s'ha trobat l'usuari de proves ${userIdProves}.`);
    }

    return user.id;
}

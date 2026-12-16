import type { GETUser } from "./Interfaces/Users";
import { ENV } from "../../Config/env";

export async function GetUsers(): Promise<GETUser[]> {
    const apiBaseUrl = ENV.API_BASE_URL.replace(/\/+$/, "");
    const response = await fetch(`${apiBaseUrl}/users`);

    if (!response.ok) {
        throw new Error(`Error carregant els usuaris (${response.status}).`);
    }

    return await response.json() as GETUser[];
}

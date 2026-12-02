import { ENV } from "../../Config/env";

export async function DeletePlaylist(id: string): Promise<void> {
    const apiBaseUrl = ENV.API_BASE_URL.replace(/\/+$/, "");
    const response = await fetch(`${apiBaseUrl}/playlists/${id}`, {
        method: "DELETE"
    });

    if (!response.ok) {
        throw new Error(`Error eliminant la playlist (${response.status}).`);
    }
}

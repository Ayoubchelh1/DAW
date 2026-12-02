import { ENV } from "../../Config/env";
import type { PlaylistCreate } from "./Interfaces/PlaylistCreate";

export async function PostPlaylist(playlist: PlaylistCreate): Promise<void> {
    const apiBaseUrl = ENV.API_BASE_URL.replace(/\/+$/, "");
    const response = await fetch(`${apiBaseUrl}/playlists`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(playlist)
    });

    if (!response.ok) {
        throw new Error(`Error creant la playlist (${response.status}).`);
    }
}

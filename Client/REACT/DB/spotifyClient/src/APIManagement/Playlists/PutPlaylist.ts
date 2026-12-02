import { ENV } from "../../Config/env";
import type { PlaylistCreate } from "./Interfaces/PlaylistCreate";

export async function PutPlaylist(playlist: PlaylistCreate, id: string): Promise<void> {
    const apiBaseUrl = ENV.API_BASE_URL.replace(/\/+$/, "");
    const response = await fetch(`${apiBaseUrl}/playlists/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(playlist)
    });

    if (!response.ok) {
        throw new Error(`Error editant la playlist (${response.status}).`);
    }
}

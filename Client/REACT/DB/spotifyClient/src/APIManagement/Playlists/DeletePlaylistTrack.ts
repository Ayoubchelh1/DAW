import { ENV } from "../../Config/env";

export async function DeletePlaylistTrack(playlistId: string, trackId: string): Promise<void> {
    const apiBaseUrl = ENV.API_BASE_URL.replace(/\/+$/, "");
    const response = await fetch(
        `${apiBaseUrl}/playlisttracks/playlist/${playlistId}/track/${trackId}`,
        {
            method: "DELETE"
        }
    );

    if (!response.ok) {
        throw new Error(`Error traient la cançó de la playlist (${response.status}).`);
    }
}

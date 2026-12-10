import type { ArtistCreate } from "./Interfaces/ArtistCreate";
import { ENV } from "../../Config/env";

export async function PostArtist(artist: ArtistCreate): Promise<Response> {
    const apiBaseUrl = ENV.API_BASE_URL.replace(/\/+$/, "");
    return fetch(`${apiBaseUrl}/artists`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(artist)
    });
}

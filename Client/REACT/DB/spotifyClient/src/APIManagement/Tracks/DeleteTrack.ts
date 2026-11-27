import { ENV } from "../../Config/env";

export async function DeleteTrack(id: string): Promise<void> {
    const apiBaseUrl = ENV.API_BASE_URL.replace(/\/+$/, "");
    const response = await fetch(`${apiBaseUrl}/tracks/${id}`, {
        method: "DELETE"
    });

    if (!response.ok) {
        throw new Error(`Error eliminant la cançó (${response.status}).`);
    }
}

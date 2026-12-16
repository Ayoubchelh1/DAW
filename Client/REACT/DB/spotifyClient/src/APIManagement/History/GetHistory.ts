import type { GETHistory } from "./Interfaces/HistoryCreate";
import { ENV } from "../../Config/env";

export async function GetHistory(): Promise<GETHistory[]> {
    const apiBaseUrl = ENV.API_BASE_URL.replace(/\/+$/, "");
    const response = await fetch(`${apiBaseUrl}/history`);

    if (!response.ok) {
        throw new Error(`Error carregant l'historial (${response.status}).`);
    }

    return await response.json() as GETHistory[];
}

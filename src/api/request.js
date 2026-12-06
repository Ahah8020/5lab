import { BASE_URL } from "./config";

export async function getJSON(path, signal) {
    const response = await fetch(BASE_URL + path, { signal });
    if (!response.ok) {
    const error = new Error("HTTP " + response.status);
    error.status = response.status;
    throw error;
    }

    return response.json();
}
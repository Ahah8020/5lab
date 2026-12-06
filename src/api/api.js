import { getJSON } from "./request";
function toBook(raw) {
    const info = raw.volumeInfo;
    return {
    id: raw.id,
    title: info.title,
    author: info.authors?.join(", ") ?? "Автор неизвестен",
    description: info.description ?? "Описание отсутствует",
    };
}
export async function getBooks(page = 1, signal) {
    const payload = await getJSON(
    "/public/books?page=" + page + "&limit=3", 
    signal
    );
    return payload.data.data.map(toBook);
}
export async function getBook(id, signal) {
    const payload = await getJSON("/public/books/" + id, signal);
    return toBook(payload.data);
}
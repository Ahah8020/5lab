import { getBook } from "./api";

export async function getFavorites(ids, signal) {
    const books = [];
    for (const id of ids) {
    const book = await getBook(id, signal);
    books.push(book);
    }
    return books;
}
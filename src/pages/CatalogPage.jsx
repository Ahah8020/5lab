import { getBooks } from "../api/api";
import { useLoad } from "../hooks/useLoad";
import { useFavorites } from "../context/FavoritesContext";
import BookCard from "../components/BookCard";
import RequestError from "../components/RequestError";

export default function CatalogPage() {
    const { favoritesIds, addFavorite } = useFavorites();
    const { data: books, loading, error, retry } = useLoad(getBooks, 1);

    if (loading) return <p>Загрузка...</p>;
    if (error) return <RequestError error={error} onRetry={retry} />;
    if (!books || books.length === 0) return <p>Книг пока нет</p>;

    return (
    <section style={{ padding: "20px" }}>
        <h1>Каталог книг</h1>
        <div style={{ display: "flex", gap: "10px" }}>
        {books.map((book) => (
            <BookCard
            key={book.id}
            book={book}
            isFavorite={favoritesIds.includes(book.id)}
            onAdd={addFavorite}
            />
        ))}
        </div>
    </section>
    );
}
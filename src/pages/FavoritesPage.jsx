import { getFavorites } from "../api/favoritesApi";
import { useLoad } from "../hooks/useLoad";
import { useFavorites } from "../context/FavoritesContext";
import RequestError from "../components/RequestError";

export default function FavoritesPage() {
    const { favoritesIds, removeFavorite } = useFavorites();
    const { data: books, loading, error, retry } = useLoad(getFavorites, favoritesIds);

    if (loading) return <p>Загрузка...</p>;
    if (error) return <RequestError error={error} onRetry={retry} />;
    if (!books || books.length === 0) return <p>Избранное пусто</p>;

    return (
    <section style={{ padding: "20px" }}>
        <h1>Избранное</h1>
        {books.map((book) => (
        <article key={book.id} style={{ marginBottom: "10px" }}>
            <h2>{book.title}</h2>
            <button onClick={() => removeFavorite(book.id)}>Удалить</button>
        </article>
        ))}
    </section>
    );
}
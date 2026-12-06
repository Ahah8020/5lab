import { Link, useParams } from "react-router-dom";
import { getBook } from "../api/api";
import { useLoad } from "../hooks/useLoad";
import { useFavorites } from "../context/FavoritesContext";
import BookCard from "../components/BookCard";
import RequestError from "../components/RequestError";

export default function BookPage() {
    const { id } = useParams();
    const { favoritesIds, addFavorite } = useFavorites();

    const { data: book, loading, error, retry } = useLoad(getBook, id);

    if (loading) return <p>Загрузка...</p>;
    if (error) return <RequestError error={error} onRetry={retry} />;

    return (
    <section style={{ padding: "20px" }}>
        <Link to="/">← Назад в каталог</Link>
        <div style={{ marginTop: "20px" }}>
        <BookCard
            book={book}
            isFavorite={favoritesIds.includes(book.id)}
            onAdd={addFavorite}
        />
        <p style={{ maxWidth: "500px", marginTop: "10px" }}>{book.description}</p>
        </div>
    </section>
    );
}
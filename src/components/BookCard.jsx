import { Link } from "react-router";

export default function BookCard({ book, isFavorite, onAdd }) {
    if (!book) return null;

    return (
    <div style={{ border: "1px solid #ccc", padding: "10px", margin: "10px" }}>
        <Link to={`/books/${book.id}`}>
        <h3>{book.title}</h3>
        </Link>
        <p>{book.author}</p>
        <button onClick={() => onAdd(book.id)} disabled={isFavorite}>
        {isFavorite ? "В избранном" : "В избранное"}
        </button>
    </div>
    );
}
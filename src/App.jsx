import { BrowserRouter, Routes, Route, Link } from "react-router";
import { FavoritesProvider, useFavorites } from "./context/FavoritesContext";
import CatalogPage from "./pages/CatalogPage";
import BookPage from "./pages/BookPage";
import FavoritesPage from "./pages/FavoritesPage";
import "./App.css";

function Menu() {
  const { favoritesIds } = useFavorites();
  return (
    <nav style={{ padding: "20px", background: "#eee", display: "flex", gap: "20px" }}>
      <Link to="/">Каталог</Link>
      <Link to="/favorites">Избранное ({favoritesIds.length})</Link>
    </nav>
  );
}

export default function App() {
  return (
    <FavoritesProvider>
      <BrowserRouter>
        <Menu />
        <Routes>
          <Route path="/" element={<CatalogPage />} />
          <Route path="/books/:id" element={<BookPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
        </Routes>
      </BrowserRouter>
    </FavoritesProvider>
  );
}
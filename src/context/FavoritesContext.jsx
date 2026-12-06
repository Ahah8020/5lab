import { createContext, useContext, useState } from "react";

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
    const [favoritesIds, setFavoritesIds] = useState([]);

    const addFavorite = (id) => {
    setFavoritesIds((prev) => 
        prev.includes(id) ? prev : [...prev, id]
    );
    };

    const removeFavorite = (id) => {
    setFavoritesIds((prev) => prev.filter((item) => item !== id));
    };

    return (
    <FavoritesContext.Provider value={{ favoritesIds, addFavorite, removeFavorite }}>
        {children}
    </FavoritesContext.Provider>
    );
}

export function useFavorites() {
    return useContext(FavoritesContext);
}
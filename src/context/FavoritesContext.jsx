import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {

  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('cinema_favorites');
      if (saved && !localStorage.getItem('cinema_favorites_thematic_v1')) {
        const clean = JSON.parse(saved).filter(id => !String(id).startsWith('api-'));
        localStorage.setItem('cinema_favorites', JSON.stringify(clean));
        localStorage.setItem('cinema_favorites_thematic_v1', '1');
        return clean;
      }
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });


  useEffect(() => {
    localStorage.setItem('cinema_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = useCallback((id) =>
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    ), []);

  const isFavorite = (id) => favorites.includes(id);

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        favoritesCount: favorites.length,
        toggleFavorite,
        isFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export const useFavorites = () => useContext(FavoritesContext);
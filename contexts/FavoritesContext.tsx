import React, { createContext, useState, useContext, useEffect } from 'react';

interface FavoritesContextType {
  favoriteTeamId: number | null;
  setFavoriteTeam: (teamId: number) => void;
  removeFavoriteTeam: () => void;
  isFavorite: (teamId: number) => boolean;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export const FavoritesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [favoriteTeamId, setFavoriteTeamId] = useState<number | null>(() => {
    try {
      const item = window.localStorage.getItem('favoriteTeamId');
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error("Failed to parse favoriteTeamId from localStorage", error);
      return null;
    }
  });

  useEffect(() => {
    try {
      if (favoriteTeamId === null) {
        window.localStorage.removeItem('favoriteTeamId');
      } else {
        window.localStorage.setItem('favoriteTeamId', JSON.stringify(favoriteTeamId));
      }
    } catch (error) {
      console.error("Failed to set favoriteTeamId in localStorage", error);
    }
  }, [favoriteTeamId]);

  const setFavoriteTeam = (teamId: number) => {
    setFavoriteTeamId(teamId);
  };

  const removeFavoriteTeam = () => {
    setFavoriteTeamId(null);
  };

  const isFavorite = (teamId: number) => {
    return favoriteTeamId === teamId;
  };

  return (
    <FavoritesContext.Provider value={{ favoriteTeamId, setFavoriteTeam, removeFavoriteTeam, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (context === undefined) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};

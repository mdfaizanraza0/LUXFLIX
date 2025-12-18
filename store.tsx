
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Movie, User, UserRequest, Category } from './types';
import { INITIAL_MOVIES } from './mockData';

interface AppContextType {
  movies: Movie[];
  setMovies: React.Dispatch<React.SetStateAction<Movie[]>>;
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  isAdmin: boolean;
  setIsAdmin: (isAdmin: boolean) => void;
  requests: UserRequest[];
  setRequests: React.Dispatch<React.SetStateAction<UserRequest[]>>;
  telegramUrl: string;
  setTelegramUrl: (url: string) => void;
  addRequest: (title: string, language: string, platform: string) => void;
  toggleWatchlist: (movieId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [movies, setMovies] = useState<Movie[]>(() => {
    const saved = localStorage.getItem('luxflix_movies');
    return saved ? JSON.parse(saved) : INITIAL_MOVIES;
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('luxflix_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [isAdmin, setIsAdmin] = useState(() => {
    return localStorage.getItem('luxflix_admin_session') === 'true';
  });

  const [requests, setRequests] = useState<UserRequest[]>(() => {
    const saved = localStorage.getItem('luxflix_requests');
    return saved ? JSON.parse(saved) : [];
  });

  const [telegramUrl, setTelegramUrl] = useState(() => {
    return localStorage.getItem('luxflix_telegram_url') || 'https://t.me/luxflix_official';
  });

  useEffect(() => {
    localStorage.setItem('luxflix_movies', JSON.stringify(movies));
  }, [movies]);

  useEffect(() => {
    localStorage.setItem('luxflix_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('luxflix_requests', JSON.stringify(requests));
  }, [requests]);

  useEffect(() => {
    localStorage.setItem('luxflix_telegram_url', telegramUrl);
  }, [telegramUrl]);

  const addRequest = (title: string, language: string, platform: string) => {
    const newRequest: UserRequest = {
      id: Date.now().toString(),
      title,
      language,
      platform,
      status: 'pending',
      timestamp: Date.now()
    };
    setRequests(prev => [newRequest, ...prev]);
  };

  const toggleWatchlist = (movieId: string) => {
    if (!currentUser) return;
    const isWatched = currentUser.watchlist.includes(movieId);
    const newWatchlist = isWatched 
      ? currentUser.watchlist.filter(id => id !== movieId)
      : [...currentUser.watchlist, movieId];
    
    setCurrentUser({ ...currentUser, watchlist: newWatchlist });
  };

  return (
    <AppContext.Provider value={{
      movies, setMovies,
      currentUser, setCurrentUser,
      isAdmin, setIsAdmin,
      requests, setRequests,
      telegramUrl, setTelegramUrl,
      addRequest,
      toggleWatchlist
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};

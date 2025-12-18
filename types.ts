
export type Category = 'Movies' | 'Web Series' | 'Cartoons' | 'Anime' | 'Asian Dramas' | 'Platform';

export interface Movie {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  heroBanner?: string;
  category: Category;
  genre: string[];
  language: string;
  releaseYear: number;
  duration: string;
  rating: number;
  platform: string;
  streamingLink: string;
  downloadLink?: string;
  episodeLinks?: EpisodeLink[];
  combinedLink?: string;
  quality: string;
  trending?: boolean;
  rank?: number;
}

export interface EpisodeLink {
  id: string;
  title: string;
  link: string;
}

export interface UserRequest {
  id: string;
  title: string;
  language: string;
  platform: string;
  status: 'pending' | 'completed';
  timestamp: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  watchlist: string[];
  history: string[];
}

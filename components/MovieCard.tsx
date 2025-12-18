
import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Plus, Info } from 'lucide-react';
import { Movie } from '../types';
import { useApp } from '../store';

interface MovieCardProps {
  movie: Movie;
  rank?: number;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie, rank }) => {
  const { toggleWatchlist, currentUser } = useApp();
  const isInWatchlist = currentUser?.watchlist.includes(movie.id);

  return (
    <div className="group relative min-w-[140px] md:min-w-[200px] transition-transform duration-300 hover:scale-105 z-10 hover:z-20">
      <Link to={`/movie/${movie.id}`}>
        <div className="relative aspect-[2/3] overflow-hidden rounded-md shadow-lg border border-white/5">
          <img 
            src={movie.thumbnail} 
            alt={movie.title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
          {rank !== undefined && (
            <div className="absolute -bottom-2 -left-3 flex items-end">
              <span className="text-8xl font-netflix text-transparent stroke-white stroke-2" style={{ WebkitTextStroke: '2px white' }}>
                {rank}
              </span>
            </div>
          )}
        </div>
      </Link>

      {/* Hover Info Panel (Visible on Desktop) */}
      <div className="absolute top-0 left-0 w-full h-full hidden group-hover:flex flex-col justify-end p-2 md:p-4 bg-gradient-to-t from-black via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none md:pointer-events-auto">
        <h3 className="text-sm md:text-lg font-bold truncate mb-1">{movie.title}</h3>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[10px] md:text-xs text-green-500 font-bold">{movie.rating} IMDb</span>
          <span className="text-[10px] md:text-xs border border-gray-500 px-1">{movie.quality}</span>
        </div>
        <div className="flex items-center gap-2">
          <Link to={`/watch/${movie.id}`} className="bg-white text-black p-1.5 md:p-2 rounded-full hover:bg-white/80 transition-colors">
            <Play size={14} fill="black" />
          </Link>
          <button 
            onClick={() => toggleWatchlist(movie.id)}
            className={`border border-white/40 p-1.5 md:p-2 rounded-full hover:border-white transition-colors ${isInWatchlist ? 'bg-white/20' : ''}`}
          >
            <Plus size={14} />
          </button>
          <Link to={`/movie/${movie.id}`} className="border border-white/40 p-1.5 md:p-2 rounded-full hover:border-white transition-colors ml-auto">
            <Info size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;

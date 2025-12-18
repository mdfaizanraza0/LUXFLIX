
import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Info } from 'lucide-react';
import { Movie } from '../types';

interface HeroBannerProps {
  movie: Movie;
}

const HeroBanner: React.FC<HeroBannerProps> = ({ movie }) => {
  return (
    <div className="relative h-[70vh] md:h-[90vh] w-full">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src={movie.heroBanner || movie.thumbnail} 
          alt={movie.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30" />
      </div>

      {/* Content */}
      <div className="absolute bottom-[10%] md:bottom-[20%] left-4 md:left-12 max-w-2xl px-2">
        <h1 className="text-4xl md:text-7xl font-netflix mb-4">{movie.title}</h1>
        <p className="text-sm md:text-lg text-gray-200 line-clamp-3 mb-6 font-medium leading-relaxed">
          {movie.description}
        </p>
        
        <div className="flex items-center gap-3">
          <Link 
            to={`/watch/${movie.id}`}
            className="flex items-center gap-2 bg-white text-black px-6 md:px-10 py-2.5 md:py-3 rounded-md font-bold hover:bg-white/90 transition-all text-lg"
          >
            <Play fill="black" size={24} /> Play
          </Link>
          <Link 
            to={`/movie/${movie.id}`}
            className="flex items-center gap-2 bg-gray-500/50 text-white px-6 md:px-10 py-2.5 md:py-3 rounded-md font-bold hover:bg-gray-500/70 transition-all text-lg backdrop-blur-md"
          >
            <Info size={24} /> More Info
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;
